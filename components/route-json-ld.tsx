"use client"

import { usePathname } from "next/navigation"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

const SERVICE_PATHS = new Set([
  "/",
  "/services",
  "/scan",
  "/escaneo",
  "/free-search",
  "/for-creators",
  "/for-athletes",
  "/for-musicians",
  "/for-businesses",
  "/for-amazon-sellers",
  "/ai-brand-protection",
  "/legal-services",
  "/trademark-monitoring",
  "/verification",
])

function humanize(pathname: string) {
  const slug = pathname.split("/").filter(Boolean).pop() || "Just Protected"
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export function RouteJsonLd() {
  const pathname = usePathname() || "/"
  const url = pathname === "/" ? `${SITE_URL}/` : `${SITE_URL}${pathname}`
  const isArticle = pathname.startsWith("/blog/") && pathname !== "/blog"
  const pageType = isArticle ? "BlogPosting" : pathname === "/blog" ? "Blog" : "WebPage"

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: "trademarks@justprotected.com",
      description:
        "Trademark filing for athletes, creators, and musicians. A trademark protects a name as a brand used in commerce. Licensed attorneys with 15+ years of experience.",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "trademarks@justprotected.com",
        url: `${SITE_URL}/contact`,
      },
      sameAs: [
        "https://www.instagram.com/just_protected/",
        "https://www.tiktok.com/@just_protected",
        "https://www.youtube.com/@justprotected",
        "https://www.youtube.com/channel/UCo_xahVYfYMg87AEK_t3X2Q",
      ],
    },
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": pageType,
      url,
      headline: isArticle ? humanize(pathname) : undefined,
      name: isArticle ? humanize(pathname) : SITE_NAME,
      isPartOf: SITE_URL,
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
  ]

  if (SERVICE_PATHS.has(pathname) || pathname.startsWith("/trademark-registration/")) {
    graph.push({
      "@type": "Service",
      name: "Trademark registration",
      url,
      provider: { "@type": "LegalService", name: SITE_NAME, url: SITE_URL },
    })
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph })

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
