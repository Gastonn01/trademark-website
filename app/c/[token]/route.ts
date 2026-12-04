import { NextResponse } from "next/server"
import { NO_STORE_HEADERS, preferredHost, redirectLocation } from "@/lib/outreach-tracking-core"
import { destinationFromRequest, metaFromRequest, originFromRequest, recordOutreachEvent, tokenFromParam } from "@/lib/outreach-tracking"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const revalidate = 0

type Context = { params: Promise<{ token: string }> }

/**
 * Click tracker. Logs the hit, then 302s to a same-site path.
 * `to` defaults to the homepage. Other hosts are ignored so this cannot
 * be used as an open redirect. The token is not copied onto the destination.
 */
async function click(request: Request, context: Context, head: boolean) {
  const { token: raw } = await context.params
  const token = tokenFromParam(raw)
  const url = new URL(request.url)
  const host = preferredHost(request.headers)
  const origin = originFromRequest(request.url, host)
  const destination = destinationFromRequest(url.searchParams.get("to"), origin)

  if (token) {
    const meta = metaFromRequest(request.headers, token, destination)
    if (head) meta.suspected_prefetch = true
    await recordOutreachEvent(token, "click", meta)
  }

  return new NextResponse(null, {
    status: 302,
    headers: {
      ...NO_STORE_HEADERS,
      Location: redirectLocation(destination, host, request.url),
    },
  })
}

export function GET(request: Request, context: Context) {
  return click(request, context, false)
}

export function HEAD(request: Request, context: Context) {
  return click(request, context, true)
}
