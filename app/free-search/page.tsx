import type { Metadata } from "next"
import { Suspense } from "react"
import { NavBar } from "@/components/nav-bar"
import { NameCheckForm } from "@/components/name-check-form"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Free Trademark Name Check | Just Protected",
  description: "Check whether your name or brand is already claimed. Free trademark search with attorney follow-up.",
  alternates: { canonical: "/free-search" },
  openGraph: {
    title: "Free Trademark Name Check | Just Protected",
    description: "Check whether your name or brand is already claimed. Free trademark search with attorney follow-up.",
    url: "/free-search",
    siteName: "Just Protected",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Trademark Name Check | Just Protected",
    description: "Check whether your name or brand is already claimed. Free trademark search with attorney follow-up.",
  },
}

export default function FreeSearchPage() {
  return (
    <main className="bg-[#F7F5F1] min-h-screen">
      <NavBar />
      <Suspense
        fallback={
          <section className="container mx-auto px-4 py-10 max-w-xl">
            <h1 className="font-serif text-4xl text-primary">Is your name protected?</h1>
          </section>
        }
      >
        <NameCheckForm />
      </Suspense>
      <Footer />
    </main>
  )
}
