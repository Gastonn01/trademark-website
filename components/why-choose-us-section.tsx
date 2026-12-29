const benefits = [
  {
    stat: "24/7 monitoring",
    title: "AI identity monitoring",
    description:
      "We watch for AI-generated content using your name, face, or voice — and give you the legal tools to demand immediate takedowns.",
  },
  {
    stat: "NIL ready",
    title: "NIL protection for athletes",
    description:
      "College and pro athletes: lock in your Name, Image & Likeness rights before someone else does. Every deal you sign depends on it.",
  },
  {
    stat: "Anti-deepfake",
    title: "Voice & likeness defense",
    description:
      "AI voice cloning and deepfakes are exploding. A trademark helps when your name is used as a brand. It does not own your face or voice — publicity rights are separate.",
  },
  {
    stat: "Worldwide",
    title: "Global coverage",
    description:
      "File your name, catchphrase, or brand in the countries you choose, with one process managed by licensed attorneys.",
  },
  {
    stat: "Usually 24 hours",
    title: "24-hour filing",
    description:
      "Licensed attorneys usually file within 24 hours. Every day you wait is a day someone else can file the name first.",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="bg-primary py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl md:mb-12">
            <p className="label-caps mb-3 text-white/80">Why Just Protected</p>
            <h2 className="mb-4 font-serif text-3xl leading-tight tracking-tight text-white md:text-4xl">
              Built for the creator generation.
            </h2>
            <p className="text-base leading-relaxed text-white/85 md:text-lg">
              The old trademark system was built for corporations. We built this for athletes,
              influencers, musicians — anyone whose name is their brand.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className={`rounded-md border border-white/15 bg-white/5 p-5 sm:p-6 ${
                  index < 3 ? "lg:col-span-2" : "lg:col-span-3"
                }`}
              >
                <p className="mb-3 text-sm font-semibold text-white/80">{benefit.stat}</p>
                <h3 className="mb-2 text-lg font-semibold text-white">{benefit.title}</h3>
                <p className="text-base leading-relaxed text-white/85">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
