import type { Metadata } from "next"
import Link from "next/link"
import { ASSETS } from "@/lib/assets"
import { SafeImage } from "@/components/ui/safe-image"

// Placeholder until the final policy arrives from the PM (written or approved
// by them or legal; no AI-drafted policy text). App Store Connect links here,
// so keep the path stable. Replace PLACEHOLDER with the policy's sections and
// set LAST_UPDATED. It must be the real policy before the build goes to
// Apple's beta review.
export const metadata: Metadata = {
  title: "Privacy Policy — Verxa",
  description: "How Verxa handles your personal data.",
}

const CONTACT_EMAIL = "hello@verxa.io"

const TEXT = "font-[family-name:var(--font-heuvel)] [font-feature-settings:'liga'_off,'calt'_off]"

export default function PrivacyPage() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-[var(--color-background)] px-5 py-16">
      <article className="flex w-full max-w-[720px] flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Link href="/" aria-label="Verxa home">
            <SafeImage src={ASSETS.logo} alt="Verxa" width={40} height={40} />
          </Link>
          <h1
            className={`${TEXT} text-[32px] font-normal leading-10 tracking-[-0.16px] text-[var(--color-text-strong)] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]`}
          >
            Privacy Policy
          </h1>
        </header>

        <p
          className={`${TEXT} text-base leading-6 tracking-[-0.176px] text-[var(--color-text-muted)]`}
        >
          Our privacy policy is being finalised and will be published here
          soon. If you have a question about your data in the meantime, email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[var(--color-text-strong)] underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </article>
    </main>
  )
}
