/** Non-blog App Router paths that have a page.tsx. Blog articles are discovered separately. */
export const STATIC_PAGE_ROUTES = new Set<string>([
  "/",
  "/about",
  "/affiliates",
  "/ai-brand-protection",
  "/blog",
  "/book-a-call",
  "/contact",
  "/cookies",
  "/detailed-pricelist",
  "/escaneo",
  "/for-amazon-sellers",
  "/for-athletes",
  "/for-businesses",
  "/for-creators",
  "/for-musicians",
  "/forms",
  "/free-search",
  "/free-search/details",
  "/free-search/email",
  "/free-search/started",
  "/get-help",
  "/how-it-works",
  "/legal-services",
  "/payment-confirmation",
  "/pricing",
  "/privacy",
  "/scan",
  "/services",
  "/terms",
  "/thank-you",
  "/thank-you-verification",
  "/thank-you/affiliate",
  "/thank-you/amazon-review",
  "/thank-you/book-a-call",
  "/thank-you/clone-scan",
  "/thank-you/contact",
  "/thank-you/name-check",
  "/thank-you/payment",
  "/thank-you/registration",
  "/trademark-monitoring",
  "/trademark-process",
  "/verification",
])

/** Paths that must keep their normal HTML/API response and never enter Markdown negotiation. */
export function isPrivatePath(pathname: string): boolean {
  return (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname === "/webhook-status" ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/o/") ||
    pathname.startsWith("/c/") ||
    pathname.startsWith("/_next/")
  )
}
