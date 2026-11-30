import { NextResponse } from "next/server"
import { bearerToken, NO_STORE_HEADERS, secretsMatch, trackingSecretStatus } from "@/lib/outreach-tracking-core"

/** Private lookup and token minting. The secret is a header, never a query param. */
export function authorize(request: Request): NextResponse | null {
  const secret = process.env.OUTREACH_TRACKING_SECRET?.trim() ?? ""
  const problem = trackingSecretStatus(secret)
  if (problem || !secret) {
    return NextResponse.json({ error: problem || "OUTREACH_TRACKING_SECRET is not set" }, { status: 503, headers: NO_STORE_HEADERS })
  }
  const provided = bearerToken(request.headers.get("authorization"))
  if (!provided || !secretsMatch(provided, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS })
  }
  return null
}
