import type { Metadata } from "next"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { NameCheckForm } from "@/components/name-check-form"
import { nameCheckPageParams } from "@/lib/name-check-params"

export const metadata: Metadata = {
  title: "Email for your name check | Just Protected",
  description: "Add an email so Just Protected can send the name-check result.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/free-search/email" },
}

export default function NameCheckEmailPage({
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
