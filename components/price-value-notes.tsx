import { PRICE_INCLUDES, US_FILING_USD, lowestFeaturedPrice } from "@/lib/featured-pricing"

export function PriceValueNotes({ compact = false }: { compact?: boolean }) {
  const lowest = lowestFeaturedPrice()

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      <p className={compact ? "text-sm text-gray-600" : "text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"}>
        From ${lowest.usd.toLocaleString()} ({lowest.name}), all-in. Government fees are included.
      </p>

      <div className={`rounded-lg border border-primary/10 bg-white text-left ${compact ? "p-4" : "p-5"}`}>
        <h2 className="font-serif text-xl text-primary mb-3">What every price includes</h2>
        <ul className="space-y-2 text-sm text-gray-700">
          {PRICE_INCLUDES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className={`rounded-lg border border-primary/10 bg-white text-left ${compact ? "p-4" : "p-5"}`}>
        <h2 className="font-serif text-xl text-primary mb-3">US filing, cost and comparison</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-gray-200 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">LegalZoom</p>
            <p className="text-sm text-primary leading-relaxed">
              $1,249 for a US filing ($899 + $350 USPTO fee per class).
            </p>
          </div>
          <div className="rounded-md border border-gray-200 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Just Protected</p>
            <p className="text-sm text-primary leading-relaxed">
              ${US_FILING_USD.toLocaleString()}, government fee included.
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-primary leading-relaxed">
          A trademark lasts 10 years. That&apos;s about $8 a month to own your name.
        </p>
        <p className="mt-2 text-xs text-gray-500">Based on a US filing. Renewal and maintenance fees apply later.</p>
        <p className="mt-1 text-xs text-gray-500">LegalZoom price from its trademark page, Dec 2026.</p>
      </div>
    </div>
  )
}
