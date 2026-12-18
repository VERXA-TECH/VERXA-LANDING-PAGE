import type { ReactNode } from "react"
import Link from "next/link"
import { ASSETS } from "@/lib/assets"
import { SUPPORT_EMAIL } from "@/lib/contact"
import { SafeImage } from "@/components/ui/safe-image"

// The shell shared by /privacy, /terms and /delete-account. The app store
// listings and the app itself link to these paths, so keep them stable.

const TEXT = "font-[family-name:var(--font-heuvel)] [font-feature-settings:'liga'_off,'calt'_off]"

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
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
            {title}
          </h1>
        </header>

        {children}
      </article>
    </main>
  )
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2
        className={`${TEXT} text-[20px] font-normal leading-7 tracking-[-0.1px] text-[var(--color-text-strong)] lg:text-[24px] lg:leading-8`}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

export function LegalText({ children }: { children: ReactNode }) {
  return (
    <p className={`${TEXT} text-base leading-6 tracking-[-0.176px] text-[var(--color-text-muted)]`}>
      {children}
    </p>
  )
}

export function LegalList({ children }: { children: ReactNode }) {
  return (
    <ul
      className={`${TEXT} flex list-disc flex-col gap-2 pl-6 text-base leading-6 tracking-[-0.176px] text-[var(--color-text-muted)]`}
    >
      {children}
    </ul>
  )
}

export function SupportEmailLink() {
  return (
    <a
      href={`mailto:${SUPPORT_EMAIL}`}
      className="text-[var(--color-text-strong)] underline underline-offset-4"
    >
      {SUPPORT_EMAIL}
    </a>
  )
}
