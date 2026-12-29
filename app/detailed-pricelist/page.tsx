import { NavBar } from "@/components/nav-bar"
import { DetailedPricelistHero } from "@/components/detailed-pricelist-hero"
import { DetailedPricelistContent } from "@/components/detailed-pricelist-content"
import { DetailedPricelistFAQ } from "@/components/detailed-pricelist-faq"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"
import { countryPricingData } from "@/lib/pricing-data"
import { countrySlug, getAllCountryNames } from "@/lib/country-pages"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  openGraph: {
    title: "Detailed Trademark Pricing | Just Protected",
    description: "Explore our detailed trademark pricing list. Select countries and view total price, including a free lawyer's check.",
    url: "/detailed-pricelist",
    siteName: "Just Protected",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Detailed Trademark Pricing | Just Protected",
    description: "Explore our detailed trademark pricing list. Select countries and view total price, including a free lawyer's check.",
  },
  alternates: { canonical: "/detailed-pricelist" },
  title: "Detailed Trademark Pricing | Just Protected",
  description:
    "Explore our detailed trademark pricing list. Select countries and view total price, including a free lawyer's check.",
}

export default function DetailedPricelistPage() {
  const offerCatalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Trademark registration prices by country",
    url: `${SITE_URL}/detailed-pricelist`,
    itemListElement: getAllCountryNames().map((name) => {
      const data = countryPricingData[name]
      const url = `${SITE_URL}/trademark-registration/${countrySlug(name)}`
      return {
        "@type": "Offer",
        name: `Trademark registration in ${name}`,
        price: data.prices.USD,
        priceCurrency: "USD",
        url,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      }
    }),
  }

  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalog) }}
      />
      <div id="top"></div>
      <NavBar />
      <DetailedPricelistHero />
      <div className="bg-gradient-to-b from-white to-accent/5">
        <DetailedPricelistContent />
        <DetailedPricelistFAQ />
      </div>
      <Footer />
    </main>
  )
}
