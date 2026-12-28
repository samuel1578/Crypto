import type { Metadata } from 'next'
import AnnouncementBanner from '@/components/site/announcement-banner'
import AssessmentWizard from '@/components/site/assessment-wizard'
import SiteFooter from '@/components/site/site-footer'
import SiteNav from '@/components/site/site-nav'

const TITLE = 'Free Crypto Recovery Assessment | Crypto Recovery'
const DESCRIPTION =
  'Answer four short steps about your locked crypto wallet. Start a free, private recovery assessment with no upfront fee.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://cryptorecovery.com/assessment' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: 'https://cryptorecovery.com/assessment',
    siteName: 'Crypto Recovery',
    images: ['/static/cms/imagery/car-og-hero.c0512435b86d.webp'],
  },
}

export default function AssessmentPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="car-subpage" data-screen-label="Assessment">
        <AnnouncementBanner />
        <SiteNav overlay={false} />
        <main id="main">
          <section className="car-assessment-page" aria-labelledby="car-assessment-page-title">
            <header className="car-assessment-page__intro" data-motion-group="cascade">
              <p className="car-assessment-page__eyebrow">Free · private · about two minutes</p>
              <h1 id="car-assessment-page-title">Tell us what happened.</h1>
              <p>
                Four short steps help us understand what you still have and what you remember.
                Never enter a full recovery phrase, private key, or password.
              </p>
            </header>
            <AssessmentWizard />
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
