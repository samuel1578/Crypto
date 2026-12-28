export default function PricingHero() {
  return (
    <div
      className="car-rails car-page-section"
      data-motion-group="cascade"
      style={{
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: 'var(--space-8) var(--container-pad) var(--space-7)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4)',
      }}
    >
      <span style={{ font: 'var(--type-mono)', color: 'var(--text-muted)' }}>pricing</span>
      <h1
        style={{
          font: 'var(--type-h1)',
          letterSpacing: 'var(--tracking-display)',
          maxWidth: '24ch',
        }}
      >
        We only get paid when you get paid.
      </h1>
      <p
        style={{
          font: 'var(--type-body-lg)',
          color: 'var(--text-secondary)',
          maxWidth: '58ch',
        }}
      >
        We assume 100% of the financial risk. We cover the electricity, hardware, and engineering
        costs required to crack your password. If we fail, you owe us absolutely nothing.
      </p>
    </div>
  )
}
