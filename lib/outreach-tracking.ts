import { createHash } from "crypto"
import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import {
  normalizeToken,
  requestMeta,
  safeDestination,
  summarize,
  trackingOrigin,
  trackingUrls,
  type EventMeta,
  type OutreachEventType,
} from "@/lib/outreach-tracking-core"

const TOKEN_EVENT_CAP = 1000
const RECENT_EVENT_CAP = 5000

export type RecipientRow = {
  token: string
  label: string | null
  created_at: string
}

export type StoredEvent = EventMeta & {
  id: string
  token: string
  event_type: OutreachEventType
  created_at: string
}

type Failure = { ok: false; status: number; error: string }

let cached: SupabaseClient | null = null
let cachedStamp = ""

function adminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  const stamp = createHash("sha256").update(url).update("\0").update(key).digest("hex")
  if (!cached || cachedStamp !== stamp) {
    cached = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    cachedStamp = stamp
  }
  return cached
}

function missingSupabase(): Failure {
  return {
    ok: false,
    status: 503,
    error:
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL (or SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY.",
  }
}

function missingTable(): Failure {
  return {
    ok: false,
    status: 503,
    error: "Outreach tables are missing. Run the outreach section of supabase-setup.sql in the Supabase SQL editor.",
  }
}

function isMissingTable(error: { code?: string; message?: string }): boolean {
  const code = error.code || ""
  const message = (error.message || "").toLowerCase()
  return code === "42P01" || code === "PGRST205" || message.includes("schema cache") || message.includes("does not exist")
}

const EVENT_COLUMNS =
  "id, token, event_type, created_at, user_agent, destination, country, referrer, accept_language, suspected_prefetch, client_key"

/**
 * Persist one open or click. Failures stay on the server: the pixel and the
 * redirect still succeed, and an unregistered token is ignored (foreign key).
 * The error text is not logged because Postgres repeats the token value.
 */
export async function recordOutreachEvent(token: string, eventType: OutreachEventType, meta: EventMeta): Promise<void> {
  const supabase = adminClient()
  if (!supabase) {
    console.error("[outreach] event not stored: Supabase service role is not configured")
    return
  }

  const { error } = await supabase.from("outreach_events").insert({
    token,
    event_type: eventType,
    user_agent: meta.user_agent,
    destination: meta.destination,
    country: meta.country,
    referrer: meta.referrer,
    accept_language: meta.accept_language,
    suspected_prefetch: meta.suspected_prefetch,
    client_key: meta.client_key,
  })

  if (!error || error.code === "23503") return
  console.error("[outreach] event not stored", error.code || (isMissingTable(error) ? "missing_table" : "insert_failed"))
}

export async function registerRecipients(input: {
  label: string | null
  origin: string
  destination: string
  tokens: string[]
}): Promise<{ ok: true; recipients: Array<RecipientRow & { open_url: string; click_url: string }> } | Failure> {
  const supabase = adminClient()
  if (!supabase) return missingSupabase()

  const rows = input.tokens.map((token) => ({ token, label: input.label }))
  const { data, error } = await supabase.from("outreach_recipients").insert(rows).select("token, label, created_at")
  if (error) {
    console.error("[outreach] token insert failed", error.code || (isMissingTable(error) ? "missing_table" : "insert_failed"))
    if (isMissingTable(error)) return missingTable()
    return { ok: false, status: 500, error: "Could not register a tracking token" }
  }

  const recipients = (data || []).map((row) => {
    const urls = trackingUrls(input.origin, row.token, input.destination)
    return {
      token: row.token,
      label: row.label,
      created_at: row.created_at,
      open_url: urls.open_url,
      click_url: urls.click_url,
    }
  })
  return { ok: true, recipients }
}

export async function getRecipientEvents(token: string, limit: number, eventType: OutreachEventType | "all") {
  const supabase = adminClient()
  if (!supabase) return missingSupabase()

  const { data: recipient, error: recipientError } = await supabase
    .from("outreach_recipients")
    .select("token, label, created_at")
    .eq("token", token)
    .maybeSingle()

  if (recipientError) {
    console.error("[outreach] recipient lookup failed", recipientError.code || "lookup_failed")
    if (isMissingTable(recipientError)) return missingTable()
    return { ok: false as const, status: 500, error: "Could not load tracking events" }
  }
  if (!recipient) return { ok: false as const, status: 404, error: "Unknown token" }

  const { data, error } = await supabase
    .from("outreach_events")
    .select(EVENT_COLUMNS)
    .eq("token", token)
    .order("created_at", { ascending: false })
    .limit(TOKEN_EVENT_CAP)

  if (error) {
    console.error("[outreach] event lookup failed", error.code || "lookup_failed")
    if (isMissingTable(error)) return missingTable()
    return { ok: false as const, status: 500, error: "Could not load tracking events" }
  }

  const loaded = (data || []) as StoredEvent[]
  const visible = eventType === "all" ? loaded : loaded.filter((event) => event.event_type === eventType)
  return {
    ok: true as const,
    recipient,
    summary: summarize(loaded),
    events: visible.slice(0, limit),
    summary_capped: loaded.length >= TOKEN_EVENT_CAP,
  }
}

export async function listRecentEvents(limit: number, eventType: OutreachEventType | "all") {
  const supabase = adminClient()
  if (!supabase) return missingSupabase()

  let query = supabase
    .from("outreach_events")
    .select(`${EVENT_COLUMNS}, outreach_recipients(label)`)
    .order("created_at", { ascending: false })
    .limit(Math.min(limit, RECENT_EVENT_CAP))
  if (eventType !== "all") query = query.eq("event_type", eventType)

  const { data, error } = await query
  if (error) {
    console.error("[outreach] recent events failed", error.code || "lookup_failed")
    if (isMissingTable(error)) return missingTable()
    return { ok: false as const, status: 500, error: "Could not load tracking events" }
  }

  const events = (data || []).map((row) => {
    const { outreach_recipients: related, ...event } = row as StoredEvent & {
      outreach_recipients: { label: string | null } | { label: string | null }[] | null
    }
    return { ...event, label: labelFrom(related) }
  })
  return { ok: true as const, events }
}

export async function listRecipients(limit: number, origin: string) {
  const supabase = adminClient()
  if (!supabase) return missingSupabase()

  const { data: recipients, error } = await supabase
    .from("outreach_recipients")
    .select("token, label, created_at")
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("[outreach] recipient list failed", error.code || "lookup_failed")
    if (isMissingTable(error)) return missingTable()
    return { ok: false as const, status: 500, error: "Could not load tracking tokens" }
  }

  const rows = (recipients || []) as RecipientRow[]
  const tokens = rows.map((row) => row.token)
  let events: Array<Pick<StoredEvent, "token" | "event_type" | "created_at" | "suspected_prefetch">> = []
  let summaryCapped = false

  if (tokens.length) {
    const { data, error: eventError } = await supabase
      .from("outreach_events")
      .select("token, event_type, created_at, suspected_prefetch")
      .in("token", tokens)
      .order("created_at", { ascending: false })
      .limit(RECENT_EVENT_CAP)
    if (eventError) {
      console.error("[outreach] recipient summary failed", eventError.code || "lookup_failed")
      if (isMissingTable(eventError)) return missingTable()
      return { ok: false as const, status: 500, error: "Could not load tracking tokens" }
    }
    events = data || []
    summaryCapped = events.length >= RECENT_EVENT_CAP
  }

  return {
    ok: true as const,
    summary_capped: summaryCapped,
    recipients: rows.map((row) => {
      const urls = trackingUrls(origin, row.token)
      return {
        ...row,
        open_url: urls.open_url,
        click_url: urls.click_url,
        summary: summarize(events.filter((event) => event.token === row.token)),
      }
    }),
  }
}

function labelFrom(value: { label: string | null } | { label: string | null }[] | null): string | null {
  if (!value) return null
  if (Array.isArray(value)) return value[0]?.label ?? null
  return value.label ?? null
}

export function originFromRequest(url: string, host: string | null): string {
  return trackingOrigin(host, url)
}

export function metaFromRequest(headers: Headers, token: string, destination: string | null): EventMeta {
  return requestMeta(headers, token, destination)
}

export function destinationFromRequest(raw: string | null, origin: string): string {
  return safeDestination(raw, origin)
}

export function tokenFromParam(raw: string): string | null {
  return normalizeToken(raw)
}
