import type { Metadata } from "next"
import { LegalPage, LegalText, SupportEmailLink } from "@/components/legal/legal-page"

// Placeholder until the final policy arrives from the PM (written or approved
// by them or legal; no AI-drafted policy text). App Store Connect and the app
// link here, so keep the path stable. Replace the placeholder with the
// policy's sections. It must be the real policy before the app goes to store
// review.
export const metadata: Metadata = {
  title: "Privacy Policy — Verxa",
  description: "How Verxa handles your personal data.",
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <LegalText>
        Our privacy policy is being finalised and will be published here soon. If you have a
        question about your data in the meantime, email <SupportEmailLink />.
      </LegalText>
    </LegalPage>
  )
}
