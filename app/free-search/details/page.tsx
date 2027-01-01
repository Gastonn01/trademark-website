import type { Metadata } from "next"
import { NavBar } from "@/components/nav-bar"
import { NameCheckDetailsForm } from "@/components/name-check-details-form"
import { Footer } from "@/components/footer"
import { firstParam, nameCheckPageParams } from "@/lib/name-check-params"

export const metadata: Metadata = {
  title: "Free Trademark Name Check | Just Protected",
  description: "Check whether your name or brand is already claimed. Free trademark search with attorney follow-up.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/free-search" },
}

export default function FreeSearchDetailsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const params = nameCheckPageParams(searchParams)
  return (
    <main className="bg-[#F7F5F1] min-h-screen">
      <NavBar />
      <NameCheckDetailsForm
        name={firstParam(searchParams.q).slice(0, 80)}
        audienceParam={params.audienceParam}
        from={params.from}
        lang={params.lang}
      />
      <Footer />
    </main>
  )
}
