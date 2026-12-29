import { NextResponse } from "next/server"
import { MARKDOWN_CONTENT_TYPE, VARY_ACCEPT } from "@/lib/accept-markdown"
import { markdownForPath } from "@/lib/markdown-pages"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function originalPath(request: Request): string {
  const headerPath = request.headers.get("x-original-path")
  if (headerPath) return headerPath
  const url = new URL(request.url)
  return url.searchParams.get("path") || "/"
}

function markdownResponse(request: Request) {
  const { status, body } = markdownForPath(originalPath(request))
  return new NextResponse(body, {
    status,
    headers: {
      "Content-Type": MARKDOWN_CONTENT_TYPE,
      Vary: VARY_ACCEPT,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  })
}

export function GET(request: Request) {
  return markdownResponse(request)
}

export function HEAD(request: Request) {
  const response = markdownResponse(request)
  return new NextResponse(null, { status: response.status, headers: response.headers })
}
