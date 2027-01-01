"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useCurrency } from "@/hooks/use-currency"
import { getCurrencySymbol } from "@/lib/currency-converter"
import { countryPricingData } from "@/lib/pricing-data"
import { countrySlug, getAllCountryNames } from "@/lib/country-pages"
import { FEATURED_COUNTRIES } from "@/lib/featured-pricing"

export function DetailedPricelistContent() {
  const { currency } = useCurrency()
  const currencySymbol = getCurrencySymbol(currency)
  const [query, setQuery] = useState("")

  const allCountries = useMemo(() => getAllCountryNames().slice().sort((a, b) => a.localeCompare(b)), [])
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return allCountries
    return allCountries.filter((name) => name.toLowerCase().includes(needle))
  }, [allCountries, query])

  function priceFor(name: string) {
    const data = countryPricingData[name]
    return data?.prices?.[currency] ?? 0
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="font-serif text-4xl md:text-5xl text-primary tracking-tight mb-4">Trademark filing prices</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          All-inclusive prices for one class. Government fees are included.
        </p>
        <p className="mt-4 text-sm text-gray-600 max-w-3xl mx-auto">
          Government fees included. LegalZoom lists $899 plus the $350 USPTO fee per class for a US filing.
        </p>
        <div className="mt-6">
          <Link
            href="/free-search"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-primary hover:brightness-105"
          >
            Start with a free name check
          </Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-primary/10 bg-white mb-10">
        <table className="w-full text-left">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-4 py-3 text-sm font-medium">Main countries</th>
              <th className="px-4 py-3 text-sm font-medium">One class</th>
              <th className="hidden sm:table-cell px-4 py-3 text-sm font-medium">Each extra class</th>
            </tr>
          </thead>
          <tbody>
            {FEATURED_COUNTRIES.map((name) => {
              const data = countryPricingData[name]
              return (
                <tr key={name} className="border-t border-gray-100">
                  <td className="px-4 py-3">
                    <Link href={`/trademark-registration/${countrySlug(name)}`} className="font-medium text-primary hover:underline">
                      {name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-primary">
                    {currencySymbol}
                    {Math.floor(priceFor(name)).toLocaleString()} {currency}
                  </td>
                  <td className="hidden sm:table-cell px-4 py-3 text-gray-600">
                    ${data.additionalClassPrice.toLocaleString()} USD
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mb-8 text-center">
        <Link
          href="/free-search"
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90"
        >
          Start with a free name check
        </Link>
      </div>

      <details className="rounded-lg border border-primary/10 bg-white p-5">
        <summary className="cursor-pointer font-serif text-2xl text-primary">All filing prices by country</summary>
        <p className="mt-3 text-sm text-gray-600">
          Search the full list. Each price is the current one-class amount in the site pricing data.
        </p>
        <label className="mt-4 block text-sm font-medium text-primary" htmlFor="country-price-search">
          Search countries
          <input
            id="country-price-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a country name"
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          />
        </label>
        <ul className="mt-4 divide-y divide-gray-100">
          {filtered.map((name) => (
            <li key={name} className="flex items-center justify-between gap-4 py-3 text-sm">
              <Link href={`/trademark-registration/${countrySlug(name)}`} className="text-primary hover:underline">
                {name}
              </Link>
              <span className="text-primary whitespace-nowrap">
                {currencySymbol}
                {Math.floor(priceFor(name)).toLocaleString()} {currency}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}
