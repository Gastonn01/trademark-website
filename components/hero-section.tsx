import { NameCheckPrompt } from "@/components/name-check-prompt"

export function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-primary">
      <div className="container relative z-10 mx-auto px-4 py-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col text-center">
            <p className="label-caps order-1 mb-4 text-white/80 md:mb-6">
              Athletes · Creators · Musicians
            </p>

            <h1 className="order-2 mb-4 font-serif text-[1.875rem] leading-[1.15] tracking-tight text-white sm:text-5xl md:mb-6 md:text-6xl">
              AI is using your name.
              <br />
              Time to fight back.
            </h1>

            <div className="order-3 mx-auto mb-5 w-full max-w-xl md:order-4 md:mb-0">
              <NameCheckPrompt variant="hero" id="name-check-hero" />
            </div>

            <p className="order-4 mx-auto mb-0 max-w-2xl text-base leading-relaxed text-white/85 md:order-3 md:mb-10 md:text-lg">
              Deepfakes. Voice cloning. Fake sponsorships. Licensed attorneys usually file
              within 24 hours. That filing claims your name as a brand — not your face or
              voice. Registration still takes months.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-start justify-center gap-x-16 gap-y-6 border-t border-white/15 pt-8 md:mt-12">
            {[
              { label: "Coverage", value: "Worldwide" },
              { label: "Years of experience", value: "15+" },
            ].map((stat) => (
              <div key={stat.label} className="min-w-[8rem] text-center">
                <div className="mb-1 font-serif text-2xl text-white md:text-3xl">{stat.value}</div>
                <div className="text-sm font-medium text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
