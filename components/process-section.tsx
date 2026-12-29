import Link from "next/link"
import { ProcessSteps } from "@/components/process-steps"

export function ProcessSection() {
  return (
    <section id="how-it-works" className="bg-secondary py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
            <p className="label-caps mb-3 text-primary">How it works</p>
            <h2 className="font-serif text-3xl tracking-tight text-primary md:text-4xl">
              Four steps to a filed application.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg">
              You start with a free name check. Licensed attorneys prepare and file. The firm monitors the
              application through examination. Rights date from the filing date.
            </p>
          </div>

          <ProcessSteps />

          <div className="mt-10 text-center">
            <Link
              href="/free-search"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary/90"
            >
              Start with the free search
            </Link>
            <p className="mt-4 text-sm text-slate-600">
              Usually filed within 24 hours · Licensed attorneys · 15+ years of experience
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
