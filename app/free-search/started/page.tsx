import type { Metadata } from "next"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { NameCheckForm } from "@/components/name-check-form"
import { nameCheckPageParams } from "@/lib/name-check-params"

export const metadata: Metadata = {
  title: "Free Trademark Name Check | Just Protected",
  description: "Check whether your name or brand is already claimed. Free trademark search with attorney follow-up.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/free-search" },
}

export default function FreeSearchStartedPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const params = nameCheckPageParams(searchParams)
  return (
    <main className="bg-[#F7F5F1] min-h-screen">
      <NavBar />
      <NameCheckForm trackStarted {...params} />
      <Footer />
    </main>
  )
}
