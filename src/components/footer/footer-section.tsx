import Link from 'next/link'
import { ASSETS } from '@/lib/assets'
import { PageContainer } from '@/components/layout/page-container'
import { SafeImage } from '@/components/ui/safe-image'

const SOCIAL_LINKS = [
  { href: 'https://x.com/verxahq', label: 'X (Twitter)', icon: ASSETS.footer.x },
  { href: 'https://www.instagram.com/verxahq/', label: 'Instagram', icon: ASSETS.footer.instagram },
  { href: 'https://www.tiktok.com/@verxahq?lang=en', label: 'TikTok', icon: ASSETS.footer.tiktok },
  { href: '/', label: 'LinkedIn', icon: ASSETS.footer.linkedin },
  { href: '/', label: 'Telegram', icon: ASSETS.footer.telegram },
] as const

const LEGAL_LINKS = [
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/delete-account', label: 'Delete your account' },
] as const

/** Copies per marquee half — each "Verxa" is ~60vw, so 3 always overfills the viewport */
const WORDMARK_REPEAT = 3

export function FooterSection() {
  return (
    <footer className="flex w-full flex-col self-stretch bg-[var(--color-background)] pt-6 lg:pt-20">
      <PageContainer className="flex w-full flex-col">
        <div className="h-px w-full self-stretch bg-[#EBEBEB]" aria-hidden />

        <div className="mt-12 flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex shrink-0 items-center gap-4">
            {SOCIAL_LINKS.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="transition-opacity hover:opacity-80"
              >
                <SafeImage src={icon} alt="" width={20} height={20} className="size-5" />
              </a>
            ))}
          </div>

          <div className="flex w-full flex-col gap-2 font-[family-name:var(--font-inter)] text-xs font-medium leading-4 text-[var(--color-holly-100)] [font-feature-settings:'ss11'_on,'liga'_off,'calt'_off] lg:w-auto lg:shrink-0 lg:flex-row lg:items-center lg:gap-6">
            {LEGAL_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="transition-opacity hover:opacity-80">
                {label}
              </Link>
            ))}
            <p className="lg:text-right">2026 Verxa Digital Technologies Limited © All rights reserved.</p>
          </div>
        </div>
      </PageContainer>

      <div
        className="h-[clamp(93px,12.5vw,232px)] w-full overflow-hidden"
        aria-hidden
      >
        <div className="font-[family-name:var(--font-heuvel)] text-[clamp(149.678px,21vw,372px)] font-[550] leading-none tracking-[clamp(-3.892px,-0.256vw,-9.672px)] text-[rgba(98,117,112,0.26)] [font-feature-settings:'liga'_off,'calt'_off]">
          <p className="text-center motion-safe:hidden">Verxa</p>

          {/* Two identical halves so the -50% loop is seamless */}
          <div className="footer-wordmark-marquee hidden w-max motion-safe:flex">
            {Array.from({ length: WORDMARK_REPEAT * 2 }, (_, i) => (
              <span key={i} className="shrink-0 pr-[0.25em]">
                Verxa
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
