import { countryPricingData } from "@/lib/pricing-data"
import { FEATURED_COUNTRIES } from "@/lib/featured-pricing"
import { countrySlug, getAllCountryNames, getCountryBySlug, timelineForCountry } from "@/lib/country-pages"
import { SITE_NAME, SITE_URL } from "@/lib/seo"
import { BLOG_ARTICLE_SLUGS } from "@/lib/blog-article-slugs.generated"
import { isPrivatePath, STATIC_PAGE_ROUTES } from "@/lib/site-routes"

function normalizePath(pathname: string): string {
  if (!pathname) return "/"
  const trimmed = pathname.split("?")[0].split("#")[0]
  if (trimmed !== "/" && trimmed.endsWith("/")) return trimmed.slice(0, -1)
  return trimmed || "/"
}

function pageExists(route: string): boolean {
  if (isPrivatePath(route)) return false
  if (route.startsWith("/trademark-registration/")) {
    const slug = route.slice("/trademark-registration/".length)
    return Boolean(getCountryBySlug(slug))
  }
  if (route.startsWith("/blog/")) {
    const slug = route.slice("/blog/".length)
    return Boolean(slug) && !slug.includes("/") && BLOG_ARTICLE_SLUGS.has(slug)
  }
  return STATIC_PAGE_ROUTES.has(route)
}

function footerLinks(): string {
  return [
    "",
    "## More",
    `- [Homepage](${SITE_URL}/)`,
    `- [Free trademark search](${SITE_URL}/free-search)`,
    `- [Brand Clone Scan](${SITE_URL}/scan)`,
    `- [Pricing by country](${SITE_URL}/detailed-pricelist)`,
    `- [Book a call](${SITE_URL}/book-a-call)`,
    `- [llms.txt](${SITE_URL}/llms.txt)`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
  ].join("\n")
}

function homepageMarkdown(): string {
  return `# Is your name protected?

${SITE_NAME} helps athletes, creators, musicians, and businesses protect a name as a brand. Start with a free name check. Licensed attorneys usually file a trademark within 24 hours. Registration still takes months. A trademark is not ownership of a face or voice.

Licensed attorneys with 15+ years of experience.

## What you can do here
- Check whether a name or brand is available: ${SITE_URL}/free-search
- Scan for clones, fake stores, and impersonation: ${SITE_URL}/scan
- See filing prices by country: ${SITE_URL}/detailed-pricelist
- Book a consultation: ${SITE_URL}/book-a-call

## How it works
1. **Check your name.** Verify a name or brand is available in the jurisdictions that matter to you.
2. **Attorneys file it.** Licensed trademark attorneys prepare and file the application, usually within 24 hours.
3. **We monitor.** Track the application while watching for conflicts and for use of the name as a brand.
4. **Filing date secured.** Registration typically takes months — about 8–12 months in the United States. Rights date from the filing date.

## Where is your name exposed?
A trademark protects a name as a brand. It is not ownership of a face or voice.

- Someone sells merch with my name: trademark registration, trademark watch, AI identity monitoring, takedown support
- AI clones my voice or face in ads: AI identity monitoring, takedown support
- Fake accounts impersonate me: trademark registration, AI identity monitoring, takedown support
- I'm signing brand or NIL deals: name check, trademark registration
- Someone filed or may file my name as a trademark: name check, trademark registration, trademark watch
- I'm launching my own brand or product line: name check, trademark registration, trademark watch

## Questions
**Can I trademark my name as an influencer or athlete?**
Yes, if the name functions as a brand for goods or services. A trademark protects that name as a brand used in commerce. It is not ownership of a face or voice.

**What can I do if AI is using my voice or face without permission?**
A trademark helps when someone uses a name as a brand. A cloned voice or generated face is not automatically trademark infringement. Those claims sit in publicity and likeness law.

**What is NIL and why do athletes need trademark protection?**
NIL is Name, Image and Likeness. A trademark is a brand right in a name used with specific goods or services. They are not the same.

**How does trademark registration protect me from AI deepfakes?**
A registration helps when a deepfake or fake endorsement uses a name or logo as a brand. It is one tool platforms and courts can act on.

Contact: trademarks@justprotected.com
${footerLinks()}
`
}

function scanMarkdown(): string {
  return `# Free Brand Clone Scan

Fake shops, cloned accounts, and AI-generated ads impersonating a brand — ${SITE_NAME} scans major platforms and sends a lawyer-reviewed report.

## FAQ
**Why is it free?**
It's how we earn your trust. Some brands will want help acting on the report — monitoring, takedowns, or trademark registration. Many won't, and that's fine. The report is yours either way, no strings.

**What do you need from me?**
Five minutes: brand name, website, official social handles, and main products.

**Is this automated?**
The searching uses tools; the analysis doesn't. Every report is reviewed by an IP attorney before it reaches you.

**What if you find nothing?**
Then you get documented peace of mind, plus a trademark exposure check.

**My brand is small. Is this for me?**
Small brands are exactly who cloners target. If you sell online under a brand name, this is for you.

Start a scan: ${SITE_URL}/scan
${footerLinks()}
`
}

const FEATURED_MARKDOWN = FEATURED_COUNTRIES.map((name) => {
  const data = countryPricingData[name]
  return `- ${name}: $${data.prices.USD} USD one class; additional class $${data.additionalClassPrice} USD — ${SITE_URL}/trademark-registration/${countrySlug(name)}`
}).join("\n")

function pricelistMarkdown(): string {
  const rows = getAllCountryNames()
    .slice()
    .sort((a, b) => a.localeCompare(b))
    .map((name) => {
      const data = countryPricingData[name]
      return `- ${name}: $${data.prices.USD} USD one class; additional class $${data.additionalClassPrice} USD — ${SITE_URL}/trademark-registration/${countrySlug(name)}`
    })
    .join("\n")

  return `# Detailed trademark pricing

All-inclusive filing prices from ${SITE_NAME}. From $${countryPricingData["Argentina"].prices.USD} (Argentina), all-in. Each listed price is the current amount in the site pricing data for one class. Every price includes official government filing fees, preparation and filing of the application by the attorneys, and basic handling of office actions. LegalZoom: $1,249 for a US filing ($899 + $350 USPTO fee per class). Just Protected: $${countryPricingData["United States"].prices.USD}, government fee included. A registration lasts 10 years once granted, and can be renewed. For the US, that's about $8 a month. Maintenance and renewal fees apply later. LegalZoom price from its trademark page, Dec 2026.

Start with a free name check: ${SITE_URL}/free-search

## Main countries
${FEATURED_MARKDOWN}

## Prices
${rows}

## FAQ
**How are the prices for each country determined?**
Prices are based on the complexity of the registration process, official fees, and the level of legal work required in each jurisdiction. Factors such as the number of trademark classes and potential office actions are also considered.

**Can I register my trademark in multiple countries at once?**
Yes, you can select multiple countries for trademark registration. This is often recommended for businesses operating or planning to expand internationally. We offer package deals for multi-country registrations.

**How long does the registration process take in different countries?**
The duration varies by country, typically ranging from 6 months to 2 years. Factors such as the complexity of the application and potential oppositions can affect the timeline. We provide estimated timeframes for each country during the registration process.

**What's included in the price for each country?**
The price includes the official filing fees, our legal services for preparing and submitting the application, and basic handling of office actions. Additional services such as extensive office action responses or oppositions may incur extra fees.
${footerLinks()}
`
}

function aboutMarkdown(): string {
  return `# About ${SITE_NAME}

${SITE_NAME}'s licensed attorneys bring 15+ years of experience to trademark registration. The team combines legal expertise with technology to streamline trademark protection.

## Our mission
Make trademark protection more accessible, efficient, and affordable.

## Who we are
With 15+ years of experience, the firm works with businesses of every size and helps them navigate trademark law and registration.
${footerLinks()}
`
}

function countryMarkdown(slug: string): string | null {
  const name = getCountryBySlug(slug)
  if (!name) return null
  const data = countryPricingData[name]
  const timeline = timelineForCountry(name)
  return `# Trademark Registration in ${name}

Protect a brand in ${name} from $${data.prices.USD} USD all-inclusive for one class. Additional classes cost $${data.additionalClassPrice} USD each. Licensed attorneys usually file within 24 hours. Registration typically takes ${timeline}.

- EUR: €${data.prices.EUR}
- GBP: £${data.prices.GBP}

Start with a free search: ${SITE_URL}/free-search
Full price list: ${SITE_URL}/detailed-pricelist
${footerLinks()}
`
}

function genericMarkdown(route: string): string {
  const title =
    route
      .split("/")
      .filter(Boolean)
      .map((part) => part.replace(/-/g, " "))
      .join(" / ") || SITE_NAME
  const url = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`

  return `# ${title}

Canonical page: ${url}

This Markdown version is a concise summary for AI agents. The full page is available as HTML at the URL above.
${footerLinks()}
`
}

function notFoundMarkdown(route: string): string {
  return `# Page not found

The requested path \`${route}\` does not exist on ${SITE_NAME}.

Try one of these:
- [Homepage](${SITE_URL}/)
- [llms.txt](${SITE_URL}/llms.txt)
- [Sitemap](${SITE_URL}/sitemap.xml)
- [Free trademark search](${SITE_URL}/free-search)
`
}

export function markdownForPath(pathname: string): { status: number; body: string } {
  const route = normalizePath(pathname)

  if (!pageExists(route)) {
    return { status: 404, body: notFoundMarkdown(route) }
  }

  if (route === "/") return { status: 200, body: homepageMarkdown() }
  if (route === "/scan" || route === "/escaneo") return { status: 200, body: scanMarkdown() }
  if (route === "/detailed-pricelist") return { status: 200, body: pricelistMarkdown() }
  if (route === "/about") return { status: 200, body: aboutMarkdown() }
  if (route.startsWith("/trademark-registration/")) {
    const body = countryMarkdown(route.slice("/trademark-registration/".length))
    if (!body) return { status: 404, body: notFoundMarkdown(route) }
    return { status: 200, body }
  }

  return { status: 200, body: genericMarkdown(route) }
}
