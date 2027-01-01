import { PRICE_INCLUDES, lowestFeaturedPrice } from "@/lib/featured-pricing"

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

      <div className={compact ? "text-left" : "text-center"}>
        <p className="text-sm text-primary leading-relaxed">
          A trademark lasts 10 years. That&apos;s about $8 a month to own your name.
        </p>
        <p className="mt-2 text-xs text-gray-500">Based on a US filing. Renewal and maintenance fees apply later.</p>
      </div>
    </div>
  )
}
