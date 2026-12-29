import { Globe, Scale, Shield, Clock } from "lucide-react"

const trustItems = [
  { label: "Registered law firm", icon: Scale },
  { label: "Licensed attorneys", icon: Shield },
  { label: "15+ years of experience", icon: Clock },
  { label: "Worldwide coverage", icon: Globe },
]

export function TrustBanner() {
  return (
    <section className="border-y border-primary/10 bg-white py-6">
      <div className="container mx-auto px-4">
        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center justify-center gap-3 text-primary">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
