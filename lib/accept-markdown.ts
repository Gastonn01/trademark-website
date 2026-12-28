/** True when the client explicitly prefers Markdown over HTML. */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false

  const entries = acceptHeader.split(",").map((part) => {
    const [rawType, ...params] = part.trim().split(";")
    const type = rawType.trim().toLowerCase()
    let q = 1
    for (const param of params) {
      const [key, value] = param.trim().split("=")
      if (key === "q") {
        const parsed = Number(value)
        if (!Number.isNaN(parsed)) q = parsed
      }
    }
    return { type, q }
  })

  const markdown = entries.find((entry) => entry.type === "text/markdown")
  if (!markdown || markdown.q <= 0) return false

  const html = entries.find((entry) => entry.type === "text/html")
  const wildcard = entries.find((entry) => entry.type === "*/*")
  const htmlQ = html?.q ?? wildcard?.q ?? 0

  // Serve Markdown when it is requested and ranked at least as high as HTML.
  return markdown.q >= htmlQ
}

export const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8"

export const VARY_ACCEPT =
  "Accept, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch"
