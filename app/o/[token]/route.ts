import { NextResponse } from "next/server"
import { NO_STORE_HEADERS, TRACKING_PIXEL } from "@/lib/outreach-tracking-core"
import { metaFromRequest, recordOutreachEvent, tokenFromParam } from "@/lib/outreach-tracking"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const revalidate = 0

type Context = { params: Promise<{ token: string }> }

/**
 * Open pixel. Always returns the same 1x1 GIF so a missing token, a missed
 * insert, or a mail-client prefetch cannot change what the client displays.
 * Cache headers are set so Vercel's CDN and the mail client ask again.
 */
async function pixel(request: Request, context: Context, head: boolean) {
  const { token: raw } = await context.params
  const token = tokenFromParam(raw)
  if (token) {
    const meta = metaFromRequest(request.headers, token, null)
    if (head) meta.suspected_prefetch = true
    await recordOutreachEvent(token, "open", meta)
  }

  const headers: Record<string, string> = {
    ...NO_STORE_HEADERS,
    "Content-Type": "image/gif",
  }
  // HEAD describes the GIF but must not declare a body length, or clients wait
  // for bytes that a HEAD response is not allowed to send.
  if (!head) headers["Content-Length"] = String(TRACKING_PIXEL.byteLength)

  return new NextResponse(head ? null : TRACKING_PIXEL, {
    status: 200,
    headers,
  })
}

export function GET(request: Request, context: Context) {
  return pixel(request, context, false)
}

export function HEAD(request: Request, context: Context) {
  return pixel(request, context, true)
}
