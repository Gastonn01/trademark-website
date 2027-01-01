import { countryPricingData } from "@/lib/pricing-data"

export const FEATURED_COUNTRIES = [
  "United States",
  "United Kingdom",
  "European Union",
  "Spain",
  "Argentina",
  "Mexico",
  "Canada",
] as const

export type FeaturedCountry = (typeof FEATURED_COUNTRIES)[number]

export function featuredCountryPrices() {
  return FEATURED_COUNTRIES.map((name) => {
    const data = countryPricingData[name]
    return {
      name,
      flag: data.flag,
      usd: data.prices.USD,
      gbp: data.prices.GBP,
      eur: data.prices.EUR,
      additionalClassUsd: data.additionalClassPrice,
    }
  })
}

export function lowestFeaturedPrice() {
  return featuredCountryPrices().reduce((lowest, row) => (row.usd < lowest.usd ? row : lowest))
}

export const PRICE_INCLUDES = [
  "Official government filing fees",
  "Preparation and filing of the application by the attorneys",
  "Basic handling of office actions",
] as const
