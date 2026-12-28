import type { Metadata } from 'next'
import AnnouncementBanner from '@/components/site/announcement-banner'
import { BrandLogo } from '@/components/site/brand-logo'
import SiteFooter from '@/components/site/site-footer'
import SiteNav from '@/components/site/site-nav'

export const metadata: Metadata = {
  title: 'Under Construction | Crypto Recovery',
  description: 'This page is currently under construction. Visit Crypto Recovery to get started.',
  robots: { index: false, follow: true },
}

export default function UnderConstructionPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="car-subpage" data-screen-label="Under construction">
        <AnnouncementBanner />
        <SiteNav overlay={false} />
        <main id="main">
          <section className="car-under-construction" aria-labelledby="under-construction-title">
            <div className="car-under-construction__inner">
              <div className="car-under-construction__card" data-motion-group="cascade">
                <BrandLogo height={42} className="car-under-construction__logo" />
                <p className="car-under-construction__eyebrow">Coming soon</p>
                <h1 id="under-construction-title">This page is currently under construction.</h1>
                <p>
                  We&apos;re working on this part of the site. In the meantime, you can start a free
                  wallet recovery assessment or return to the homepage.
                </p>
                <div className="car-under-construction__actions" data-motion-group="cascade" data-motion-hover-children="lift">
                  <a href="/assessment" className="car-btn car-btn--primary car-btn--lg">
                    Start a free assessment
                  </a>
                  <a href="/" className="car-btn car-btn--secondary car-btn--lg">
                    Back to homepage
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
