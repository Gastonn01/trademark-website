import Link from "next/link"
import { ProcessSteps } from "@/components/process-steps"
import { PublishedFaq } from "@/components/published-faq"
import type { FaqItem } from "@/lib/seo"

const faqItems: FaqItem[] = [
  {
    question: "How long does the trademark registration process take?",
    answer:
      "Licensed attorneys usually file within 24 hours. Registration typically takes months — about 8–12 months in the United States. Timing in other countries varies. Your rights date from the filing date.",
  },
  {
    question: "What happens if my trademark application is rejected?",
    answer:
      "Our team will analyze the reasons for rejection and develop a strategy to address them, which may include filing a response, modifying your application, or appealing the decision.",
  },
  {
    question: "Can I trademark my business name in multiple countries?",
    answer:
      "Yes, we offer international trademark registration services and can help you protect your brand in multiple jurisdictions through individual filings or international systems like the Madrid Protocol.",
  },
]

const trustItems = [
  "Registered law firm",
  "Licensed attorneys",
  "15+ years of experience",
  "Worldwide coverage",
]

export function HowItWorksContent() {
  return (
    <div>
      <section className="bg-primary py-14 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="label-caps mb-3 text-white/80">How it works</p>
            <h1 className="font-serif text-4xl tracking-tight text-white md:text-5xl">
              From a free name check to a filed application
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              Licensed attorneys usually file within 24 hours. Registration typically takes months — about 8–12
              months in the United States. A trademark protects a name as a brand. It is not ownership of a face
              or voice.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-primary/10 bg-white py-6">
        <div className="container mx-auto px-4">
          <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trustItems.map((item) => (
              <li key={item} className="text-sm font-semibold text-primary">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="label-caps mb-3 text-primary">The process</p>
              <h2 className="font-serif text-3xl tracking-tight text-primary md:text-4xl">
                Four steps, with a clear split of work
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg">
                Each step shows what you do, what the attorneys do, and the timing already used across this site.
              </p>
            </div>
            <ProcessSteps detailed />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <p className="label-caps mb-3 text-center text-primary">Common questions</p>
            <h2 className="font-serif mb-8 text-center text-3xl tracking-tight text-primary md:text-4xl">
              Filing questions
            </h2>
            <PublishedFaq items={faqItems} />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl rounded-lg bg-primary px-6 py-12 text-center md:px-12">
            <h2 className="font-serif text-3xl tracking-tight text-white md:text-4xl">
              Start with the free search
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85">
              Check whether a name or brand is available, then decide whether to instruct licensed attorneys to
              file.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/free-search"
                className="inline-flex w-full items-center justify-center rounded-md bg-accent px-8 py-3.5 text-base font-semibold text-primary hover:brightness-105 sm:w-auto"
              >
                Start with the free search
              </Link>
              <Link
                href="/detailed-pricelist#top"
                className="inline-flex w-full items-center justify-center rounded-md border border-white/30 px-8 py-3.5 text-base font-semibold text-white hover:border-white/70 sm:w-auto"
              >
                See pricing
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/75">General information, not legal advice.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
