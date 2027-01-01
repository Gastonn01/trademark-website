"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { featuredCountryPrices } from "@/lib/featured-pricing"
import { PriceValueNotes } from "@/components/price-value-notes"
import { nameCheckDetailsHref, readNameCheckResult, type NameCheckResult } from "@/lib/name-check-lead"

export function NameCheckResultView() {
  const [result, setResult] = useState<NameCheckResult | null>(null)
  const [ready, setReady] = useState(false)
  const prices = featuredCountryPrices()

  useEffect(() => {
    setResult(readNameCheckResult())
    setReady(true)
  }, [])

  const lookupAvailable = Boolean(result?.lookupAvailable)
  const hits = result?.hits ?? []

  return (
    <main className="bg-[#F7F5F1] min-h-screen">
      <NavBar />
      <section className="container mx-auto px-4 py-12 md:py-16 max-w-2xl">
        <p className="label-caps text-accent mb-3">Free name check</p>
        {!ready ? (
          <h1 className="font-serif text-4xl text-primary tracking-tight">Preparing your result</h1>
        ) : (
          <>
            <h1 className="font-serif text-4xl md:text-5xl text-primary tracking-tight mb-4">
              {result ? `We have “${result.name}”.` : "We have your name."}
            </h1>

            {lookupAvailable ? (
              <div className="mb-8 rounded-lg border border-primary/10 bg-white p-5">
                <h2 className="font-serif text-2xl text-primary mb-2">First look at the register</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  This is a short live search of {result?.registers.join(" and ") || "the available trademark registers"}.
                  It is not a clearance opinion. The full report follows by email.
                </p>
                {hits.length > 0 ? (
                  <ul className="space-y-2">
                    {hits.map((hit) => (
                      <li key={`${hit.office}-${hit.name}`} className="border-b border-gray-100 pb-2 text-sm text-primary">
                        <span className="font-semibold">{hit.name}</span>
                        <span className="text-gray-500">
                          {" "}
                          · {hit.office}
                          {hit.status ? ` · ${hit.status}` : ""}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-700">
                    The registers searched did not return a matching mark for this name. A full attorney search still
                    checks similar names, classes, and other countries.
                  </p>
                )}
              </div>
            ) : (
              <div className="mb-8 rounded-lg border border-primary/10 bg-white p-5">
                <h2 className="font-serif text-2xl text-primary mb-2">What happens next</h2>
                <p className="text-gray-600 leading-relaxed">
                  We review whether this name is already claimed and email the result
                  {result?.email ? ` to ${result.email}` : ""}. Follow-up is usually within 24 hours. This is a starting
                  point, not a clearance opinion.
                </p>
              </div>
            )}

            {lookupAvailable ? (
              <p className="text-gray-600 leading-relaxed mb-8">
                The full report is sent by email
                {result?.email ? ` to ${result.email}` : ""}. Follow-up is usually within 24 hours.
              </p>
            ) : (
              <div className="mb-8">
                <h2 className="font-serif text-2xl text-primary mb-3">Filing prices if you decide to register</h2>
                <div className="mb-4">
                  <PriceValueNotes compact />
                </div>
                <div className="overflow-hidden rounded-lg border border-primary/10 bg-white">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th className="px-4 py-3 font-medium">Country</th>
                        <th className="px-4 py-3 font-medium">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {prices.map((row) => (
                        <tr key={row.name} className="border-t border-gray-100">
                          <td className="px-4 py-3 text-primary">{row.name}</td>
                          <td className="px-4 py-3 text-primary">${row.usd.toLocaleString()} USD</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-sm">
                  <Link href="/detailed-pricelist" className="underline text-primary">
                    See prices for other countries
                  </Link>
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              {result ? (
                <Link
                  href={nameCheckDetailsHref({ q: result.name })}
                  className="inline-flex items-center justify-center rounded-md border border-primary/20 px-6 py-3 text-sm font-semibold text-primary hover:border-primary"
                >
                  Add optional details
                </Link>
              ) : null}
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-primary hover:brightness-105"
              >
                Back to Just Protected
              </Link>
            </div>
          </>
        )}
      </section>
      <Footer />
    </main>
  )
}
