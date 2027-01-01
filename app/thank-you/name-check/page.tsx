import type { Metadata } from "next"
import { NameCheckResultView } from "@/components/name-check-result"

export const metadata: Metadata = {
  title: "Name check received | Just Protected",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you/name-check" },
}

export default function NameCheckThankYouPage() {
  return <NameCheckResultView />
}
