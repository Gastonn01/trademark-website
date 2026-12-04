import { NextResponse } from "next/server"
import { NO_STORE_HEADERS, normalizeToken, parseEventType, parseLimit } from "@/lib/outreach-tracking-core"
import { getRecipientEvents, listRecentEvents } from "@/lib/outreach-tracking"
import { authorize } from "@/lib/outreach-auth"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const revalidate = 0

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS })
}

export async function GET(request: Request) {
  const auth = authorize(request)
  if (auth) return auth

  const url = new URL(request.url)
  const limit = parseLimit(url.searchParams.get("limit"))
  if (limit == null) return json({ error: "limit must be an integer from 1 to 200" }, 400)

  const eventType = parseEventType(url.searchParams.get("type"))
  if (!eventType) return json({ error: "type must be open, click, or all" }, 400)

  const rawToken = url.searchParams.get("token")
  if (rawToken) {
    const token = normalizeToken(rawToken)
    if (!token) return json({ error: "token is not a valid tracking token" }, 400)
    const result = await getRecipientEvents(token, limit, eventType)
    if (!result.ok) return json({ error: result.error }, result.status)
    return json({
      recipient: result.recipient,
      summary: result.summary,
      events: result.events,
      summary_capped: result.summary_capped,
    })
  }

  const result = await listRecentEvents(limit, eventType)
  if (!result.ok) return json({ error: result.error }, result.status)
  return json({ events: result.events })
}
