import { ArrowRight, KeyRound, UsersRound, WalletCards } from 'lucide-react'

const PANEL_STYLE = {
  position: 'relative',
  height: 160,
  background: 'linear-gradient(135deg, var(--blue-50), var(--gray-50))',
  borderBottom: '1px solid var(--border-default)',
  borderRadius: '15px 15px 0 0',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: 12,
} as const

const SEED_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
const MISSING_SLOTS = [3, 8]

function PasswordPanel() {
  return (
    <div aria-hidden="true" data-motion="pop" style={PANEL_STYLE}>
      <span className="car-service-key-icon">
        <KeyRound size={36} strokeWidth={1.7} />
      </span>
      <span className="car-service-password-mask">••••••</span>
    </div>
  )
}

function SeedPanel() {
  return (
    <div aria-hidden="true" data-motion="pop" style={PANEL_STYLE}>
      <div className="car-service-seed-grid">
        {SEED_SLOTS.map((slot) => {
          const isMissing = MISSING_SLOTS.includes(slot)
          return (
            <span
              key={slot}
              className={isMissing ? 'car-service-seed-slot car-service-seed-slot--missing' : 'car-service-seed-slot'}
            />
          )
        })}
      </div>
    </div>
  )
}

function InheritedPanel() {
  return (
    <div aria-hidden="true" data-motion="pop" style={{ ...PANEL_STYLE, flexDirection: 'row', gap: 18 }}>
      <span className="car-service-inherited-icon">
        <UsersRound size={36} strokeWidth={1.7} />
      </span>
      <ArrowRight size={22} strokeWidth={1.7} className="car-service-inherited-arrow" />
      <span className="car-service-inherited-icon car-service-inherited-icon--wallet">
        <WalletCards size={36} strokeWidth={1.7} />
      </span>
    </div>
  )
}

const SERVICES = [
  {
    title: 'Forgotten wallet password',
    body: 'Still have the wallet or backup file? We use the details you remember to guide a focused password search.',
    tags: ['bitcoin core', 'blockchain.com', 'electrum'],
    Panel: PasswordPanel,
  },
  {
    title: 'Incomplete recovery phrase',
    body: 'Missing, misspelled, or out-of-order words? The words you remember help narrow down valid phrase combinations.',
    tags: ['bip39', 'metamask', 'ledger'],
    Panel: SeedPanel,
  },
  {
    title: 'Old or inherited wallets',
    body: 'Found an old backup or settling an estate? We help locate wallet files and prepare clear documentation for the process.',
    tags: ['estates', 'documentation'],
    Panel: InheritedPanel,
  },
]

export default function Services() {
  return (
    <section id="services">
      <div
        className="car-rails car-home-section"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: 'var(--space-9) var(--container-pad)',
          boxSizing: 'border-box',
        }}
      >
        <div
          data-motion-group="cascade"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-2)',
            marginBottom: 'var(--space-7)',
          }}
        >
          <h2 style={{ font: 'var(--type-h1)', letterSpacing: 'var(--tracking-display)' }}>
            What we can help recover
          </h2>
          <p style={{ font: 'var(--type-body-lg)', color: 'var(--text-secondary)' }}>
            A wallet file, a few remembered words, or partial details may be enough to start.
          </p>
        </div>

        <div
          className="car-home-grid-3"
          data-motion-group="cascade"
          data-motion-hover-children="lift"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)' }}
        >
          {SERVICES.map(({ title, body, tags, Panel }) => (
            <div key={title} className="car-card car-card--hover" style={{ padding: 0 }}>
              <div data-motion-group="cascade" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Panel />
                <div
                  data-motion-group="cascade"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)',
                    flex: 1,
                    padding: 'var(--space-5)',
                  }}
                >
                  <h3 style={{ font: 'var(--type-h3)', letterSpacing: 'var(--tracking-display)' }}>
                    {title}
                  </h3>
                  <p style={{ font: 'var(--type-body)', color: 'var(--text-secondary)', flex: 1 }}>
                    {body}
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {tags.map((tag) => (
                      <span key={tag} className="car-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
