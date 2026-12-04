import { createHash, randomBytes, timingSafeEqual } from "crypto"

/** Apex origin. Minted production links always use this host, never www. */
export const PRODUCTION_ORIGIN = "https://justprotected.com"

/** 32 random bytes, base64url, no padding. 256 bits, not a sequential id. */
export const TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/

export const TRACKING_PIXEL = Uint8Array.from([
  0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00, 0x01, 0x00, 0x80, 0x00, 0x00, 0x00, 0x00, 0x00, 0xff, 0xff,
  0xff, 0x21, 0xf9, 0x04, 0x01, 0x00, 0x00, 0x00, 0x00, 0x2c, 0x00, 0x00, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00,
  0x00, 0x02, 0x02, 0x44, 0x01, 0x00, 0x3b,
])

export const NO_STORE_HEADERS: Record<string, string> = {
  "Cache-Control": "private, no-store, no-cache, max-age=0, must-revalidate",
  Pragma: "no-cache",
  Expires: "0",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "Surrogate-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
}

const PROXY_UA =
  /googleimageproxy|ggpht\.com|yahoomailproxy|barracuda|proofpoint|mimecast|ppmailproxy|emailsecurity|fireeye|trendmicro|messagelabs/i

const SENSITIVE_QUERY = /email|e-mail|phone|mobile|token|secret|password|passwd|name/i

export type OutreachEventType = "open" | "click"

export type EventMeta = {
  user_agent: string | null
  destination: string | null
  country: string | null
  referrer: string | null
  accept_language: string | null
  suspected_prefetch: boolean
  client_key: string | null
}

type HeaderBag = { get(name: string): string | null }

export function mintToken(): string {
  return randomBytes(32).toString("base64url")
}

export function normalizeToken(raw: string | null | undefined): string | null {
  if (!raw) return null
  let value = raw.trim()
  if (value.toLowerCase().endsWith(".gif")) value = value.slice(0, -4)
  if (!TOKEN_PATTERN.test(value)) return null
  return value
}

/**
 * Bearer check that does not leak the secret through an early length return.
 * Callers must reject a missing or too-short secret before this runs.
 */
export function secretsMatch(provided: string, secret: string): boolean {
  const a = createHash("sha256").update(provided).digest()
  const b = createHash("sha256").update(secret).digest()
  return timingSafeEqual(a, b)
}

export function bearerToken(header: string | null): string {
  if (!header) return ""
  const match = /^Bearer[ \t]+(\S+)\s*$/i.exec(header)
  return match ? match[1] : ""
}

export function trackingSecretStatus(secret: string | null | undefined): string | null {
  const value = secret?.trim() ?? ""
  if (!value) return "OUTREACH_TRACKING_SECRET is not set"
  if (value.length < 32) return "OUTREACH_TRACKING_SECRET must be at least 32 characters"
  return null
}

type HostKind = "production" | "local" | "preview"

export function allowedHostname(hostname: string): HostKind | null {
  const host = hostname.toLowerCase()
  if (host === "justprotected.com" || host === "www.justprotected.com") return "production"
  if (host === "localhost" || host === "127.0.0.1") return "local"
  if (/^[a-z0-9.-]+\.vercel\.app$/.test(host) && !host.startsWith(".") && !host.includes("..")) return "preview"
  return null
}

/** Public origin for minted links. Unknown hosts fall back to production. */
export function trackingOrigin(hostHeader: string | null, requestUrl?: string): string {
  return originFromHost(hostHeader) || originFromUrl(requestUrl) || PRODUCTION_ORIGIN
}

/**
 * Prefer the Host the client actually connected to. A caller-supplied
 * x-forwarded-host is used only when Host itself is not one of our hosts,
 * so a preview or production click cannot be redirected off-site.
 */
export function preferredHost(headers: HeaderBag): string | null {
  const host = headers.get("host")
  if (originFromHost(host)) return host!.split(",")[0]!.trim()
  const forwarded = headers.get("x-forwarded-host")
  if (originFromHost(forwarded)) return forwarded!.split(",")[0]!.trim()
  return null
}

function originFromUrl(requestUrl?: string): string | null {
  if (!requestUrl) return null
  try {
    return originFromHost(new URL(requestUrl).host)
  } catch {
    return null
  }
}

function originFromHost(hostHeader: string | null): string | null {
  if (!hostHeader) return null
  const host = hostHeader.split(",")[0]?.trim().toLowerCase() ?? ""
  if (!/^[a-z0-9.-]+(?::\d{1,5})?$/.test(host)) return null
  const hostname = host.split(":")[0]
  const kind = allowedHostname(hostname)
  if (!kind) return null
  if (kind === "production") return PRODUCTION_ORIGIN
  if (kind === "local") return `http://${host}`
  return `https://${hostname}`
}

/**
 * Same-site path only. Absolute URLs are accepted when the host is ours,
 * then reduced to a path so the redirect cannot leave the site.
 * Query values that look like contact details are dropped before storage.
 */
/**
 * Minting rejects a destination that is not on this site.
 * A live click still falls back to the homepage so an old email never 404s.
 */
export function acceptedDestination(
  raw: string | null | undefined,
  requestOrigin: string,
): { ok: true; path: string } | { ok: false } {
  if (raw == null || raw.trim() === "") return { ok: true, path: "/" }
  const path = safeDestination(raw, requestOrigin)
  if (path !== "/") return { ok: true, path }

  let parsed: URL
  try {
    const trimmed = raw.trim()
    if (!trimmed.startsWith("/") && !/^https?:\/\//i.test(trimmed)) return { ok: false }
    if (/[\u0000-\u001F\u007F\\]/.test(trimmed) || trimmed.startsWith("//")) return { ok: false }
    parsed = new URL(trimmed, requestOrigin)
  } catch {
    return { ok: false }
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return { ok: false }
  if (!allowedHostname(parsed.hostname) || parsed.pathname !== "/") return { ok: false }
  return { ok: true, path: "/" }
}

export function safeDestination(raw: string | null | undefined, requestOrigin: string): string {
  const fallback = "/"
  if (raw == null) return fallback
  const trimmed = raw.trim()
  if (!trimmed) return fallback
  if (trimmed.length > 500) return fallback
  if (/[\u0000-\u001F\u007F\\]/.test(trimmed)) return fallback
  if (trimmed.startsWith("//") || trimmed.startsWith("/\\")) return fallback

  const isPath = trimmed.startsWith("/")
  const isHttp = /^https?:\/\//i.test(trimmed)
  if (!isPath && !isHttp) return fallback

  let parsed: URL
  let base: URL
  try {
    base = new URL(requestOrigin)
    parsed = new URL(trimmed, requestOrigin)
  } catch {
    return fallback
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return fallback
  if (parsed.username || parsed.password) return fallback
  if (!allowedHostname(parsed.hostname)) return fallback
  if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
    if (parsed.host !== base.host) return fallback
  }

  for (const key of [...parsed.searchParams.keys()]) {
    const value = parsed.searchParams.get(key) ?? ""
    if (SENSITIVE_QUERY.test(key) || value.includes("@")) parsed.searchParams.delete(key)
  }

  const path = `${parsed.pathname}${parsed.search}${parsed.hash}`
  if (!path.startsWith("/") || path.startsWith("//") || path.length > 500) return fallback
  if (/[\u0000-\u001F\u007F\\]/.test(path)) return fallback
  if (/%2f%2f|%5c|%00|%0a|%0d/i.test(path)) return fallback
  return path
}

/** Absolute Location on an allowlisted host, otherwise a relative path. */
export function redirectLocation(path: string, hostHeader: string | null, requestUrl?: string): string {
  const safe = path.startsWith("/") && !path.startsWith("//") ? path : "/"
  const origin = originFromHost(hostHeader) || originFromUrl(requestUrl)
  if (!origin) return safe
  return new URL(safe, origin).toString()
}

export function clickQuery(path: string): string {
  if (path === "/") return ""
  return `?to=${encodeURIComponent(path)}`
}

export function trackingUrls(origin: string, token: string, destination = "/"): { open_url: string; click_url: string } {
  return {
    open_url: `${origin}/o/${token}.gif`,
    click_url: `${origin}/c/${token}${clickQuery(destination)}`,
  }
}

export function cleanLabel(value: unknown): { ok: true; label: string | null } | { ok: false; error: string } {
  if (value == null || value === "") return { ok: true, label: null }
  if (typeof value !== "string") return { ok: false, error: "label must be a string" }
  const label = value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim()
  if (!label) return { ok: true, label: null }
  if (label.length > 200) return { ok: false, error: "label must be 200 characters or fewer" }
  return { ok: true, label }
}

export function cleanCount(value: unknown): { ok: true; count: number } | { ok: false; error: string } {
  if (value == null) return { ok: true, count: 1 }
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 20) {
    return { ok: false, error: "count must be an integer from 1 to 20" }
  }
  return { ok: true, count: value }
}

export function parseLimit(raw: string | null, fallback = 50, max = 200): number | null {
  if (raw == null || raw === "") return fallback
  if (!/^\d+$/.test(raw)) return null
  const value = Number(raw)
  if (value < 1 || value > max) return null
  return value
}

export function parseEventType(raw: string | null): OutreachEventType | "all" | null {
  if (raw == null || raw === "" || raw === "all") return "all"
  if (raw === "open" || raw === "click") return raw
  return null
}

export function isSuspectedPrefetch(userAgent: string, headers: HeaderBag): boolean {
  const purpose = [headers.get("purpose"), headers.get("sec-purpose"), headers.get("sec-fetch-purpose"), headers.get("x-purpose"), headers.get("x-moz")]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
  if (/\bprefetch\b|\bpreview\b/.test(purpose)) return true
  if (PROXY_UA.test(userAgent)) return true
  const via = headers.get("via") || ""
  return /ggpht\.com|googleimageproxy|yahoomailproxy/i.test(via)
}

export function requestMeta(headers: HeaderBag, token: string, destination: string | null): EventMeta {
  const userAgent = cleanHeaderText(headers.get("user-agent"), 300)
  const ip = clientIp(headers)
  return {
    user_agent: userAgent,
    destination,
    country: countryCode(headers.get("x-vercel-ip-country")),
    referrer: referrerOrigin(headers.get("referer")),
    accept_language: primaryLanguage(headers.get("accept-language")),
    suspected_prefetch: isSuspectedPrefetch(userAgent || "", headers),
    client_key: ip ? clientKey(token, ip, userAgent || "") : null,
  }
}

export function summarize(
  events: Array<{ event_type: OutreachEventType; created_at: string; suspected_prefetch: boolean }>,
) {
  const opens = events.filter((event) => event.event_type === "open")
  const clicks = events.filter((event) => event.event_type === "click")
  const span = (rows: Array<{ created_at: string }>) => {
    if (!rows.length) return { first: null as string | null, last: null as string | null }
    const sorted = rows.map((row) => row.created_at).sort()
    return { first: sorted[0], last: sorted[sorted.length - 1] }
  }
  const openSpan = span(opens)
  const clickSpan = span(clicks)
  return {
    opens: opens.length,
    clicks: clicks.length,
    suspected_prefetch_opens: opens.filter((event) => event.suspected_prefetch).length,
    first_open_at: openSpan.first,
    last_open_at: openSpan.last,
    first_click_at: clickSpan.first,
    last_click_at: clickSpan.last,
  }
}

function cleanHeaderText(value: string | null, max: number): string | null {
  if (!value) return null
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, "").trim()
  if (!cleaned) return null
  return cleaned.slice(0, max)
}

function clientIp(headers: HeaderBag): string | null {
  const forwarded = headers.get("x-forwarded-for")
  const first = forwarded?.split(",")[0]?.trim() || headers.get("x-real-ip")?.trim() || ""
  if (!first || first.length > 64 || /[\s/]/.test(first)) return null
  return first
}

/** One-way fingerprint so repeat hits can be grouped. The IP is not stored. */
export function clientKey(token: string, ip: string, userAgent: string): string {
  return createHash("sha256").update(`${token}\n${ip}\n${userAgent}`).digest("hex").slice(0, 16)
}

function countryCode(value: string | null): string | null {
  if (!value) return null
  const code = value.trim().toUpperCase()
  return /^[A-Z]{2}$/.test(code) ? code : null
}

function referrerOrigin(value: string | null): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol !== "http:" && url.protocol !== "https:") return null
    return url.origin.slice(0, 200)
  } catch {
    return null
  }
}

function primaryLanguage(value: string | null): string | null {
  if (!value) return null
  const tag = value.split(",")[0]?.split(";")[0]?.trim() || ""
  if (!/^[A-Za-z]{1,8}(-[A-Za-z0-9]{1,8}){0,3}$/.test(tag)) return null
  return tag.slice(0, 32)
}
