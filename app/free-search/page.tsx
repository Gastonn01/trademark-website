import type { Metadata } from "next"
import { NavBar } from "@/components/nav-bar"
import { NameCheckForm } from "@/components/name-check-form"
import { Footer } from "@/components/footer"
import { nameCheckPageParams } from "@/lib/name-check-params"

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

export default function FreeSearchPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const params = nameCheckPageParams(searchParams)
  return (
    <main className="bg-[#F7F5F1] min-h-screen">
      <NavBar />
      <NameCheckForm {...params} />
      <Footer />
    </main>
  )
}
