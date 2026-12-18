import type { Metadata } from "next"
import {
  LegalList,
  LegalPage,
  LegalSection,
  LegalText,
  SupportEmailLink,
} from "@/components/legal/legal-page"

// Google Play needs a public page that explains how to delete an account,
// including a way that doesn't need the app. Everything here describes how
// the app and the backend behave today: the emailed code, the 4 days (fixed
// in the backend), signing in cancelling it, and the checks that block it.
// Change it when they change. Which records are kept after deletion is for
// legal to decide, so that section waits for their wording.
export const metadata: Metadata = {
  title: "Delete your account — Verxa",
  description: "How to delete your Verxa account, in the app or by email.",
}

export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your Verxa account">
      <LegalSection title="In the app">
        <LegalList>
          <li>Open Verxa and go to Account, then Personal Information.</li>
          <li>Tap Close Account and follow the steps.</li>
          <li>We email you a code to confirm it&apos;s you.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Without the app">
        <LegalText>
          Email <SupportEmailLink /> from the email address on your Verxa account and ask us to
          delete it.
        </LegalText>
      </LegalSection>

      <LegalSection title="Before you start">
        <LegalText>You can&apos;t close your account while:</LegalText>
        <LegalList>
          <li>there&apos;s money in any of your wallets</li>
          <li>a transaction is still pending</li>
          <li>a withdrawal is still in progress</li>
        </LegalList>
        <LegalText>Move or withdraw your money first, and wait for anything pending to finish.</LegalText>
      </LegalSection>

      <LegalSection title="What happens next">
        <LegalText>
          Your account is deleted 4 days after you confirm. If you sign in during those 4 days,
          the deletion is cancelled and your account stays open.
        </LegalText>
      </LegalSection>

      <LegalSection title="What we keep">
        <LegalText>
          Which records we keep after an account is deleted, and for how long, will be published
          here soon.
        </LegalText>
      </LegalSection>
    </LegalPage>
  )
}
