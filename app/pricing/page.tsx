import type { Metadata } from 'next'
import AnnouncementBanner from '@/components/site/announcement-banner'
import PricingFaq from '@/components/site/pricing-faq'
import PricingFeeFlow from '@/components/site/pricing-fee-flow'
import PricingHero from '@/components/site/pricing-hero'
import PricingPrinciples from '@/components/site/pricing-principles'
import SiteFooter from '@/components/site/site-footer'
import SiteNav from '@/components/site/site-nav'

const TITLE = 'Crypto Wallet Recovery Pricing | 20% Only on Success'
const DESCRIPTION =
  'Crypto wallet recovery pricing: 20% fee taken only when we recover your funds, with zero upfront cost. Free assessment for passwords and partial seeds.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://cryptorecovery.com/pricing' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: 'https://cryptorecovery.com/pricing',
    siteName: 'Crypto Recovery',
    images: ['/static/cms/imagery/car-og-hero.c0512435b86d.webp'],
  },
}

export default function PricingPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="car-subpage" data-screen-label="Pricing">
        <AnnouncementBanner />
        <SiteNav overlay={false} />
        <main id="main">
          <PricingHero />
          <PricingFeeFlow />
          <PricingPrinciples />
          <PricingFaq />
          <section style={{ borderTop: '1px solid var(--border-default)' }}>
            <div
              className="car-rails car-page-section"
              data-motion-group="cascade"
              style={{
                maxWidth: 'var(--container-max)',
                margin: '0 auto',
                padding: 'var(--space-8) var(--container-pad)',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 'var(--space-4)',
              }}
            >
              <h2 style={{ font: 'var(--type-h2)', letterSpacing: 'var(--tracking-display)' }}>
                Ready to get your crypto back?
              </h2>
              <p
                style={{
                  font: 'var(--type-body)',
                  color: 'var(--text-secondary)',
                  maxWidth: '52ch',
                }}
              >
                {"Let's talk about your situation. We'll respond within 24 hours with an honest read on your odds. If we recover nothing, you pay nothing."}
              </p>
              <a
                href="/assessment"
                className="car-btn car-btn--primary car-btn--lg"
                data-motion-hover="lift"
                style={{ textDecoration: 'none' }}
              >
                <span>{'Start a free assessment\u00a0\u00a0→'}</span>
              </a>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
