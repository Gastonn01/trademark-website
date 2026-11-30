import { NextResponse } from "next/server"
import {
  acceptedDestination,
  cleanCount,
  cleanLabel,
  mintToken,
  NO_STORE_HEADERS,
  parseLimit,
  preferredHost,
} from "@/lib/outreach-tracking-core"
import { listRecipients, originFromRequest, registerRecipients } from "@/lib/outreach-tracking"
import { authorize } from "@/lib/outreach-auth"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const revalidate = 0

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS })
}

export async function POST(request: Request) {
  const auth = authorize(request)
  if (auth) return auth

  let body: unknown
  try {
    const text = await request.text()
    body = text.trim() ? JSON.parse(text) : {}
  } catch {
    return json({ error: "Request body must be JSON" }, 400)
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Request body must be a JSON object" }, 400)
  }

  const record = body as Record<string, unknown>
  if (Object.keys(record).some((key) => /email|e-mail|phone|mobile/i.test(key))) {
    return json(
      { error: "Do not send an email address or phone number. Keep it in the sheet and pass an optional label such as a row id." },
      400,
    )
  }

  const label = cleanLabel(record.label)
  if (!label.ok) return json({ error: label.error }, 400)
  const count = cleanCount(record.count)
  if (!count.ok) return json({ error: count.error }, 400)

  const host = preferredHost(request.headers)
  const origin = originFromRequest(request.url, host)
  const requestedTo = record.to
  if (requestedTo != null && typeof requestedTo !== "string") {
    return json({ error: "to must be a same-site path such as / or /pricing" }, 400)
  }
  const accepted = acceptedDestination(typeof requestedTo === "string" ? requestedTo : null, origin)
  if (!accepted.ok) {
    return json({ error: "to must be a same-site path such as / or /pricing. Other destinations are rejected." }, 400)
  }

  const tokens = Array.from({ length: count.count }, () => mintToken())
  const result = await registerRecipients({
    label: label.label,
    origin,
    destination: accepted.path,
    tokens,
  })
  if (!result.ok) return json({ error: result.error }, result.status)
  return json({ recipients: result.recipients })
}

export async function GET(request: Request) {
  const auth = authorize(request)
  if (auth) return auth

  const url = new URL(request.url)
  const limit = parseLimit(url.searchParams.get("limit"))
  if (limit == null) return json({ error: "limit must be an integer from 1 to 200" }, 400)

  const host = preferredHost(request.headers)
  const result = await listRecipients(limit, originFromRequest(request.url, host))
  if (!result.ok) return json({ error: result.error }, result.status)
  return json({ recipients: result.recipients, summary_capped: result.summary_capped })
}
