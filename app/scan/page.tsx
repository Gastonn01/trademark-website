import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { CloneScanLanding } from "@/components/clone-scan-landing"
import type { Metadata } from "next"
import { faqPageJsonLd } from "@/lib/seo"

const scanFaqs = [
  {
    question: "Why is it free?",
    answer:
      "It's how we earn your trust. Some brands will want our help acting on the report — monitoring, takedowns, or trademark registration. Many won't, and that's fine. The report is yours either way, no strings.",
  },
  {
    question: "What do you need from me?",
    answer:
      "Five minutes: your brand name, website, official social handles, and your main products. We do the rest.",
  },
  {
    question: "Is this automated?",
    answer:
      "The searching uses tools; the analysis doesn't. Every report is reviewed by an IP attorney before it reaches you.",
  },
  {
    question: "What if you find nothing?",
    answer:
      "Then you get something rare: documented peace of mind — plus your trademark exposure check, which is valuable on its own.",
  },
  {
    question: "My brand is small. Is this for me?",
    answer:
      "Small brands are exactly who cloners target, because they assume you won't fight back. If you sell online under a brand name, this is for you.",
  },
]

export const metadata: Metadata = {
  openGraph: {
    title: "Free Brand Clone Scan | Just Protected",
    description: "Fake shops, cloned accounts, and AI-generated ads impersonating your brand — we scan every major platform and send you a lawyer-reviewed report. Free for 20 brands this month.",
    url: "/scan",
    siteName: "Just Protected",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Brand Clone Scan | Just Protected",
    description: "Fake shops, cloned accounts, and AI-generated ads impersonating your brand — we scan every major platform and send you a lawyer-reviewed report. Free for 20 brands this month.",
  },
  title: "Free Brand Clone Scan | Just Protected",
  description:
    "Fake shops, cloned accounts, and AI-generated ads impersonating your brand — we scan every major platform and send you a lawyer-reviewed report. Free for 20 brands this month.",
  keywords:
    "brand impersonation, fake instagram account selling, brand clone, counterfeit listing removal, AI deepfake ad, trademark monitoring, brand protection scan",
  alternates: {
    canonical: "/scan",
    languages: { es: "https://justprotected.com/escaneo" },
  },
}

export default function ScanPage() {
  return (
    <main className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(scanFaqs)) }}
      />
      <NavBar />
      <CloneScanLanding lang="en" />
      <Footer />
    </main>
  )
}
