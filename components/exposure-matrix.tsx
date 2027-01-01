import Link from "next/link"
import { Check } from "lucide-react"

const services = [
  { key: "nameCheck", label: "Name check", href: "/free-search" },
  { key: "registration", label: "Trademark registration", href: "/verification" },
  { key: "watch", label: "Trademark watch", href: "/trademark-monitoring" },
  { key: "aiMonitoring", label: "AI identity monitoring", href: "/scan" },
  { key: "takedown", label: "Takedown support", href: "/legal-services" },
] as const

type ServiceKey = (typeof services)[number]["key"]

const rows: { situation: string; helps: ServiceKey[] }[] = [
  {
    situation: "Someone sells merch with my name",
    helps: ["registration", "watch", "aiMonitoring", "takedown"],
  },
  {
    situation: "AI clones my voice or face in ads",
    helps: ["aiMonitoring", "takedown"],
  },
  {
    situation: "Fake accounts impersonate me",
    helps: ["registration", "aiMonitoring", "takedown"],
  },
  {
    situation: "I'm signing brand or NIL deals",
    helps: ["nameCheck", "registration"],
  },
  {
    situation: "Someone filed or may file my name as a trademark",
    helps: ["nameCheck", "registration", "watch"],
  },
  {
    situation: "I'm launching my own brand or product line",
    helps: ["nameCheck", "registration", "watch"],
  },
]

function Mark({ active, label }: { active: boolean; label: string }) {
  if (!active) {
    return (
      <span className="text-base text-slate-400" aria-label={`${label}: not the matching service`}>
        —
      </span>
    )
  }
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-white" aria-label={`${label}: helps`}>
      <Check className="h-4 w-4" aria-hidden="true" />
    </span>
  )
}

export function ExposureMatrix() {
  return (
    <section id="where-exposed" className="bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <p className="label-caps mb-3 text-primary">Brand exposure</p>
          <h2 className="font-serif text-3xl tracking-tight text-primary md:text-4xl">
            Where is your name exposed?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg">
            Common situations for creators, athletes, and musicians, and the Just Protected services that can help.
            A trademark protects a name as a brand. It is not ownership of a face or voice.
          </p>
        </div>

        <p className="mb-3 text-sm text-slate-600 md:hidden">Swipe sideways to see every service. The situation column stays in place.</p>

        <div className="overflow-hidden rounded-lg border border-primary/10 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[52rem] border-collapse text-left">
              <caption className="sr-only">
                Situations where a name may be exposed, and which Just Protected services help
              </caption>
              <thead>
                <tr className="border-b border-primary/10 bg-secondary">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 min-w-[14rem] bg-secondary px-4 py-4 text-sm font-semibold text-primary sm:px-5"
                  >
                    Situation
                  </th>
                  {services.map((service) => (
                    <th key={service.key} scope="col" className="px-3 py-4 text-center text-sm font-semibold text-primary">
                      <Link href={service.href} className="hover:underline">
                        {service.label}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.situation} className={index % 2 === 0 ? "bg-muted/70" : "bg-white"}>
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 px-4 py-4 text-sm font-medium text-primary sm:px-5 ${
                        index % 2 === 0 ? "bg-muted" : "bg-white"
                      }`}
                    >
                      {row.situation}
                    </th>
                    {services.map((service) => (
                      <td key={service.key} className="border-l border-primary/10 px-3 py-4 text-center">
                        <Mark active={row.helps.includes(service.key)} label={service.label} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          A check means that service is a relevant next step. Publicity and likeness rights are separate from a
          trademark. NIL deals are contracts; a trademark is a brand right in a name used with goods or services.
        </p>

        <div className="mt-8 text-center">
          <Link
            href="/free-search"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary/90"
          >
            Start with the free search
          </Link>
        </div>
      </div>
    </section>
  )
}
