import { BrandLogo } from './brand-logo'
import NewsletterForm from './newsletter-form'

const FOOTER_COLUMNS = [
  {
    label: 'Recover',
    links: [
      { label: 'Forgotten password', href: '/#services' },
      { label: 'Partial seed phrase', href: '/#services' },
      { label: 'Wallet guides', href: '/knowledge-center' },
      { label: 'Blockchain guides', href: '/knowledge-center' },
    ],
  },
  {
    label: 'Company',
    links: [
      { label: 'About us', href: '/about-us' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Press', href: '/press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    label: 'Learn',
    links: [
      { label: 'Knowledge center', href: '/knowledge-center' },
      { label: 'Cold Storage newsletter', href: '/cold-storage' },
      { label: 'Free scam checker', href: '/tools/scam-checker' },
    ],
  },
  {
    label: 'Legal',
    links: [
      { label: 'Legal', href: '/legal/legal' },
      { label: 'Privacy policy', href: '/legal/privacy-policy' },
      { label: 'Terms and conditions', href: '/legal/terms-and-conditions' },
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer
      className="car-site-footer car-site-footer--newsletter"
      style={{
        borderTop: '1px solid var(--border-default)',
        background: 'var(--surface-sunken)',
        padding: 'var(--space-8) 0 var(--space-6)',
      }}
    >
      <div className="car-home-footer-newsletter">
        <section
          className="car-newsletter car-newsletter--footer"
          id="newsletter-footer"
          aria-labelledby="newsletter-footer-title"
          data-motion-group="cascade"
        >
          <div className="car-newsletter__copy">
            <h2 className="car-newsletter__title" id="newsletter-footer-title">
              Wallet recovery notes, delivered occasionally.
            </h2>
            <p className="car-newsletter__description">
              Practical guides from our team. No hype or token picks.
            </p>
          </div>
          <NewsletterForm />
        </section>
      </div>

      <div
        className="car-home-footer-grid"
        data-motion-group="cascade"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 var(--container-pad)',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr',
          gap: 'var(--space-6)',
        }}
      >
        <div
          className="car-home-footer-brand"
          data-motion-group="cascade"
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}
        >
          <BrandLogo height={30} />
          <p style={{ font: 'var(--type-body-sm)', color: 'var(--text-muted)', maxWidth: '32ch' }}>
            Non-custodial wallet recovery. Your keys stay yours — we just help you find them again.
          </p>
          <p className="car-site-footer__disclosure">
            Crypto Recovery provides wallet-recovery assistance, not legal services. We are not a
            law firm and do not provide legal advice. Recovery is not guaranteed; our 20% fee applies
            only to funds recovered.
          </p>
          <div
            className="car-footer-social"
            aria-label="Official Crypto Recovery social profiles"
          >
            <a href="https://x.com/cryptorecovery" target="_blank" rel="noopener noreferrer">
              X
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.linkedin.com/company/crypto-recovery/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.facebook.com/cryptorecovery"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div
            key={column.label}
            className="car-home-footer-column"
            data-motion-group="cascade"
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}
          >
            <span className="car-home-footer-column__title" style={{ font: 'var(--type-label)' }}>
              {column.label}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {column.links.map((link) => (
                <a
                  key={link.label}
                  className="car-home-footer-link"
                  href={link.href}
                  style={{ font: 'var(--type-body-sm)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="car-home-footer-meta"
        data-motion-group="cascade"
        style={{
          maxWidth: 'var(--container-max)',
          margin: 'var(--space-7) auto 0',
          padding: 'var(--space-4) var(--container-pad) 0',
          boxSizing: 'border-box',
          borderTop: '1px solid var(--border-default)',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ font: 'var(--type-fine)', color: 'var(--text-muted)' }}>
          © 2026 Crypto Recovery. All rights reserved.
        </span>
        <span style={{ font: 'var(--type-fine)', color: 'var(--text-muted)' }}>
          We will never DM you first · we never ask you to send funds
        </span>
      </div>
    </footer>
  )
}
