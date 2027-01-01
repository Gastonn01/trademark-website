import { FileCheck, Scale, Search, Shield } from "lucide-react"
import { PROCESS_STEPS } from "@/lib/process-steps"

const ICONS = [Search, FileCheck, Scale, Shield]

export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
      {PROCESS_STEPS.map((step, index) => {
        const Icon = ICONS[index]
        return (
          <li key={step.number} className="min-w-0">
            <article className="firm-card flex h-full flex-col p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-semibold tracking-wide text-primary">Step {step.number}</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold tracking-tight text-primary">{step.title}</h3>
              {step.timing ? (
                <p className="mb-3 inline-flex w-fit rounded-md border border-primary/15 bg-secondary px-2.5 py-1 text-sm font-medium text-primary">
                  {step.timing}
                </p>
              ) : null}
              <p className="mb-5 text-base leading-relaxed text-slate-700">{step.summary}</p>
              <dl className="mt-auto space-y-3 border-t border-primary/10 pt-4">
                <div>
                  <dt className="text-sm font-semibold text-primary">{detailed ? "What you do" : "You"}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-700">{step.client}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-primary">
                    {detailed ? "What the attorneys do" : "Attorneys"}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-700">{step.attorneys}</dd>
                </div>
              </dl>
            </article>
          </li>
        )
      })}
    </ol>
  )
}
