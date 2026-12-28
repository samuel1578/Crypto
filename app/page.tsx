import AnnouncementBanner from '@/components/site/announcement-banner'
import Assessment from '@/components/site/assessment'
import Faq from '@/components/site/faq'
import Hero from '@/components/site/hero'
import Partners from '@/components/site/partners'
import ProcessScrolly from '@/components/site/process-scrolly'
import ProcessStatic from '@/components/site/process-static'
import Scope from '@/components/site/scope'
import Services from '@/components/site/services'
import SiteFooter from '@/components/site/site-footer'
import SiteNav from '@/components/site/site-nav'
import Testimonials from '@/components/site/testimonials'
import TipBubble from '@/components/site/tip-bubble'

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div data-screen-label="Homepage">
        <AnnouncementBanner />
        <SiteNav />
        <main id="main">
          <Hero />
          <Partners />
          <Services />
          <Scope />
          <section
            id="process"
            style={{
              borderTop: '1px solid var(--border-default)',
              borderBottom: '1px solid var(--border-default)',
            }}
          >
            <ProcessScrolly />
            <ProcessStatic />
            <aside className="car-process-disclosure" aria-label="Service details" data-motion-group="cascade">
              <p>
                Crypto Recovery provides wallet-recovery assistance, not legal services. We are not
                a law firm and do not provide legal advice.
              </p>
              <p>
                Recovery is not guaranteed. Your wallet stays yours, and our 20% fee is due only on
                funds we recover.
              </p>
            </aside>
          </section>
          <Testimonials />
          <Assessment />
          <Faq />
        </main>
        <SiteFooter />
      </div>
      <TipBubble />
    </>
  )
}
