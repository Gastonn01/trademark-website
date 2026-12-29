import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-secondary py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-lg bg-primary px-6 py-12 text-center md:px-16 md:py-16">
            <p className="label-caps mb-4 text-white/80">Before someone else does</p>
            <h2 className="mx-auto mb-5 max-w-2xl font-serif text-3xl leading-tight tracking-tight text-white md:text-4xl">
              Your name is your brand. File it.
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-white/85">
              AI doesn&apos;t ask permission. A trademark is the claim to that name as a brand.
              Attorneys usually file within 24 hours. Registration takes months.
            </p>

            <div className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/free-search"
                className="inline-flex w-full items-center justify-center rounded-md bg-accent px-8 py-3.5 text-base font-semibold text-primary hover:brightness-105 sm:w-auto"
              >
                Check if you&apos;re protected
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/detailed-pricelist#top"
                className="inline-flex w-full items-center justify-center rounded-md border border-white/30 px-8 py-3.5 text-base font-semibold text-white hover:border-white/70 sm:w-auto"
              >
                See pricing
              </Link>
            </div>

            <p className="text-sm text-white/80">
              Usually filed within 24 hours · Licensed attorneys · 15+ years of experience
            </p>
            <p className="mt-3 text-sm text-white/75">General information, not legal advice.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
