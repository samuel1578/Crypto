const PRINCIPLES = [
  {
    index: '01',
    title: 'Zero upfront cost',
    body: 'We assume 100% of the financial risk — electricity, hardware, and engineering. You never pay out of pocket.',
  },
  {
    index: '02',
    title: 'The fee comes out of the wallet',
    body: 'When a recovery succeeds, we withdraw our fee directly from the wallet before returning your credentials. You never send us money.',
  },
  {
    index: '03',
    title: 'Risk-free guarantee',
    body: 'If we fail, you owe us absolutely nothing. No retainer, no hourly rate, no surprise invoice.',
  },
]

export default function PricingPrinciples() {
  return (
    <section style={{ borderTop: '1px solid var(--border-default)' }}>
      <div
        className="car-rails car-page-section"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          paddingTop: 'var(--space-8)',
          paddingRight: 'var(--container-pad)',
          paddingBottom: 'var(--space-8)',
          paddingLeft: 'var(--container-pad)',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="car-sub-grid-3"
          data-motion-group="cascade"
          data-motion-hover-children="lift"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-6)',
          }}
        >
          {PRINCIPLES.map((principle) => (
            <div
              key={principle.index}
              data-motion-group="cascade"
              style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}
            >
              <span style={{ font: 'var(--type-mono)', color: 'var(--text-muted)' }}>
                {principle.index}
              </span>
              <h3 style={{ font: 'var(--type-h4)', letterSpacing: 'var(--tracking-display)' }}>
                {principle.title}
              </h3>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-secondary)' }}>
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
