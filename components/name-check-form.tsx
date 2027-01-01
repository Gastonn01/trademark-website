"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SpamGuardFields } from "@/components/spam-guard-fields"
import { FUNNEL_PATH, isAudience, trackFunnel } from "@/lib/funnel"
import { FEATURED_COUNTRIES } from "@/lib/featured-pricing"
import {
  NAME_CHECK_EMAIL_INTENT,
  isValidEmail,
  nameCheckSearch,
  writeNameCheckLead,
  writeNameCheckResult,
  type NameCheckLookupHit,
} from "@/lib/name-check-lead"

export function NameCheckForm({
  trackStarted = false,
}: {
  trackStarted?: boolean
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialName = (searchParams.get("q") || "").slice(0, 80)
  const audienceParam = searchParams.get("audience")
  const audience = isAudience(audienceParam) ? audienceParam : ""
  const from = searchParams.get("from")
  const lang = searchParams.get("lang") === "es" ? "es" : "en"
  const es = lang === "es"
  const startedAtRef = useRef(Date.now())
  const hpRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState(initialName)
  const [email, setEmail] = useState("")
  const [country, setCountry] = useState("")
  const [use, setUse] = useState("")
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (trackStarted) trackFunnel("name_check_started")
  }, [trackStarted])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim().slice(0, 80)
    const trimmedEmail = email.trim()
    if (!trimmedName) {
      setError(es ? "Escribe el nombre que hay que revisar." : "Enter the name to check.")
      return
    }
    if (!isValidEmail(trimmedEmail)) {
      setError(es ? "Introduce un email válido." : "Enter a valid email address.")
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
    body.append("intent", NAME_CHECK_EMAIL_INTENT)
    body.append("trademarkName", trimmedName)
    body.append("email", trimmedEmail)
    if (audience) body.append("audience", audience)
    if (country) body.append("country", country)
    if (use.trim()) body.append("goodsAndServices", use.trim().slice(0, 500))
    body.append("referrer", document.referrer.slice(0, 500))
    if (from) body.append("sourcePath", from.slice(0, 200))
    body.append("landingPage", window.location.pathname.slice(0, 200))
    body.append("submittedAt", new Date().toISOString())
    body.append("hp", hpRef.current?.value || "")
    body.append("startedAt", String(startedAtRef.current))
    body.append("searchId", crypto.randomUUID())

    try {
      const response = await fetch("/api/submit-free-search", { method: "POST", body })
      const payload = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setError(payload?.error || (es ? "No pudimos guardar la solicitud. Inténtalo de nuevo." : "We couldn't save your request. Please try again."))
        setSending(false)
        return
      }
    } catch {
      setError(es ? "No pudimos guardar la solicitud. Inténtalo de nuevo." : "We couldn't save your request. Please try again.")
      setSending(false)
      return
    }

    writeNameCheckLead({ email: trimmedEmail, name: trimmedName, audience: audience || "", at: new Date().toISOString() })
    trackFunnel("name_check_email_submitted")

    let lookupAvailable = false
    let registers: string[] = []
    let hits: NameCheckLookupHit[] = []
    try {
      const lookupResponse = await fetch("/api/name-check-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, country }),
      })
      const lookup = (await lookupResponse.json().catch(() => null)) as {
        available?: boolean
        registers?: string[]
        hits?: NameCheckLookupHit[]
      } | null
      if (lookupResponse.ok && lookup?.available) {
        lookupAvailable = true
        registers = Array.isArray(lookup.registers) ? lookup.registers : []
        hits = Array.isArray(lookup.hits) ? lookup.hits.filter((hit) => hit?.name?.trim()) : []
      }
    } catch {
      lookupAvailable = false
    }

    writeNameCheckResult({
      name: trimmedName,
      email: trimmedEmail,
      country,
      use: use.trim(),
      lookupAvailable,
      registers,
      hits,
      at: new Date().toISOString(),
    })
    trackFunnel("name_check_submitted")
    router.push(FUNNEL_PATH.nameCheckSubmitted)
  }

  return (
    <section className="container mx-auto px-4 py-8 md:py-16 max-w-xl">
      <p className="label-caps text-accent mb-3">{es ? "Chequeo de nombre gratis" : "Free name check"}</p>
      <h1 className="font-serif text-4xl md:text-5xl text-primary tracking-tight mb-3">
        {es ? "¿Tu nombre está protegido?" : "Is your name protected?"}
      </h1>
      <p className="text-gray-600 leading-relaxed mb-6">
        {es
          ? "Escribe el nombre y un email. El resultado completo llega por email. Es un punto de partida, no una autorización legal."
          : "Enter the name and an email. The full report is sent by email. A starting point, not a legal clearance."}
      </p>
      <form onSubmit={submit} className="relative space-y-4">
        <SpamGuardFields startedAt={startedAtRef.current} hpRef={hpRef} />
        <label className="block text-sm font-medium text-primary" htmlFor="name-check-name">
          {es ? "Nombre o marca" : "Name or brand"}
          <input
            id="name-check-name"
            value={name}
            onChange={(event) => setName(event.target.value.slice(0, 80))}
            maxLength={80}
            required
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={es ? "Tu nombre o marca" : "Your name or brand"}
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          />
        </label>
        <label htmlFor="name-check-email" className="block text-sm font-medium text-primary">
          {es ? "Email" : "Email"}
          <input
            id="name-check-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={es ? "tu@email.com" : "you@email.com"}
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          />
        </label>
        <label htmlFor="name-check-country" className="block text-sm font-medium text-primary">
          {es ? "País (opcional)" : "Country (optional)"}
          <select
            id="name-check-country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          >
            <option value="">{es ? "Sin preferencia" : "No preference"}</option>
            {FEATURED_COUNTRIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label htmlFor="name-check-use" className="block text-sm font-medium text-primary">
          {es ? "Para qué se usa el nombre (opcional)" : "What the name is used for (optional)"}
          <input
            id="name-check-use"
            value={use}
            onChange={(event) => setUse(event.target.value.slice(0, 500))}
            maxLength={500}
            placeholder={es ? "Música, deporte, contenido, un producto…" : "Music, sport, content, a product…"}
            className="mt-1.5 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-base text-primary outline-none focus:border-accent"
          />
        </label>
        {error ? (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={sending}
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-sm font-semibold text-primary hover:brightness-105 disabled:opacity-60"
        >
          {sending ? (es ? "Enviando…" : "Checking…") : es ? "Comprobar gratis" : "Check free"}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-500">
        {es ? "Gratis · Sin tarjeta" : "Free · No credit card"}
        {initialName ? null : (
          <>
            {" · "}
            <a className="underline" href={`/free-search${nameCheckSearch({ from, lang, audience })}`}>
              {es ? "Empezar de nuevo" : "Start again"}
            </a>
          </>
        )}
      </p>
    </section>
  )
}
