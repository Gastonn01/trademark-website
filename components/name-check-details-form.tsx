"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SpamGuardFields } from "@/components/spam-guard-fields"
import { FUNNEL_PATH, isAudience, trackFunnel } from "@/lib/funnel"
import { FEATURED_COUNTRIES } from "@/lib/featured-pricing"
import { leadForName, nameCheckEmailHref } from "@/lib/name-check-lead"

export function NameCheckDetailsForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const name = (searchParams.get("q") || "").slice(0, 80)
  const audienceParam = searchParams.get("audience")
  const audience = isAudience(audienceParam) ? audienceParam : ""
  const from = searchParams.get("from")
  const lang = searchParams.get("lang") === "es" ? "es" : "en"
  const startedAtRef = useRef(Date.now())
  const hpRef = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  const [country, setCountry] = useState("")
  const [use, setUse] = useState("")
  const [notes, setNotes] = useState("")
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const lead = name ? leadForName(name) : null
    if (!lead) {
      router.replace(nameCheckEmailHref({ q: name, audience, from, lang }))
      return
    }
    trackFunnel("name_check_details_opened")
    setReady(true)
  }, [audience, from, lang, name, router])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const lead = name ? leadForName(name) : null
    if (!lead) {
      router.replace(nameCheckEmailHref({ q: name, audience, from, lang }))
      return
    }
    setSending(true)
    setError("")
    const elapsed = Date.now() - startedAtRef.current
    if (elapsed < 3000) {
      await new Promise((resolve) => setTimeout(resolve, 3000 - elapsed))
    }
    const body = new FormData()
    body.append("formType", "free-search")
    body.append("intent", "name-check-details")
    body.append("trademarkName", lead.name)
    body.append("email", lead.email)
    if (audience) body.append("audience", audience)
    if (country) {
      body.append("country", country)
      body.append("countries", JSON.stringify([country]))
    }
    if (use.trim()) body.append("goodsAndServices", use.trim().slice(0, 500))
    if (notes.trim()) body.append("notes", notes.trim().slice(0, 1000))
    body.append("landingPage", "/free-search/details")
    body.append("submittedAt", new Date().toISOString())
    body.append("hp", hpRef.current?.value || "")
    body.append("startedAt", String(startedAtRef.current))
    body.append("searchId", crypto.randomUUID())
    try {
      const response = await fetch("/api/submit-free-search", { method: "POST", body })
      const payload = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setError(payload?.error || "We couldn't save those details. Please try again.")
        setSending(false)
        return
      }
    } catch {
      setError("We couldn't save those details. Please try again.")
      setSending(false)
      return
    }
    trackFunnel("name_check_details_submitted")
    router.push(FUNNEL_PATH.nameCheckSubmitted)
  }

  if (!ready) {
    return (
      <section className="container mx-auto px-4 py-10 max-w-xl">
        <h1 className="font-serif text-4xl text-primary">Optional details</h1>
      </section>
    )
  }

  return (
    <section className="container mx-auto px-4 py-8 md:py-16 max-w-xl">
      <p className="label-caps text-accent mb-3">Free name check</p>
      <h1 className="font-serif text-4xl text-primary tracking-tight mb-3">Optional details</h1>
      <p className="text-gray-600 leading-relaxed mb-6">
        These fields are optional. Your name check is already in. Add a country or what the name is used for if you want
        the follow-up to be more specific.
      </p>
      <form onSubmit={submit} className="relative space-y-4">
        <SpamGuardFields startedAt={startedAtRef.current} hpRef={hpRef} />
        <label className="block text-sm font-medium text-primary" htmlFor="details-country">
          Country
          <select
            id="details-country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          >
            <option value="">No preference</option>
            {FEATURED_COUNTRIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-primary" htmlFor="details-use">
          What the name is used for
          <input
            id="details-use"
            value={use}
            onChange={(event) => setUse(event.target.value.slice(0, 500))}
            maxLength={500}
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          />
        </label>
        <label className="block text-sm font-medium text-primary" htmlFor="details-notes">
          Anything else we should know
          <textarea
            id="details-notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value.slice(0, 1000))}
            rows={4}
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          />
        </label>
        {error ? (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-sm font-semibold text-primary hover:brightness-105 disabled:opacity-60"
          >
            {sending ? "Saving…" : "Save details"}
          </button>
          <button
            type="button"
            onClick={() => router.push(FUNNEL_PATH.nameCheckSubmitted)}
            className="inline-flex items-center justify-center rounded-md border border-primary/20 px-6 py-3 text-sm font-semibold text-primary"
          >
            Skip
          </button>
        </div>
      </form>
    </section>
  )
}
