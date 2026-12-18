import type { Metadata } from "next"
import { LegalPage, LegalText, SupportEmailLink } from "@/components/legal/legal-page"

// Placeholder until the final terms arrive from the PM (written or approved by
// them or legal; no AI-drafted terms). The app and the store listings link
// here, so keep the path stable. It must be the real terms before the app goes
// to store review.
export const metadata: Metadata = {
  title: "Terms of Service — Verxa",
  description: "The terms that apply when you use Verxa.",
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <LegalText>
        Our terms of service are being finalised and will be published here soon. If you have a
        question in the meantime, email <SupportEmailLink />.
      </LegalText>
    </LegalPage>
  )
}
