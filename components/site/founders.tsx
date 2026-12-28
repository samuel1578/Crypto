const CAPTION_STYLE = {
  display: 'inline-flex',
  alignItems: 'baseline',
  gap: 10,
  justifyContent: 'center',
  font: 'var(--type-mono)',
  fontSize: 'var(--text-xs)',
  letterSpacing: '0.02em',
  color: 'var(--text-muted)',
} as const

export default function Founders() {
  return (
    <section id="founders">
      <div
        className="car-rails car-home-section"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: 'var(--space-9) var(--container-pad)',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-7)',
        }}
      >
        <div className="car-founders-head">
          <h2 style={{ font: 'var(--type-h1)', letterSpacing: 'var(--tracking-display)' }}>
            A father-and-son team you can actually call
          </h2>
          <p style={{ font: 'var(--type-body-lg)', color: 'var(--text-secondary)' }}>
            We&apos;re Chris and Charlie Brooks. We&apos;ve been helping people back into their
            wallets since 2017 — patiently, transparently, and without ever asking for custody of a
            single coin. And if you ever want a real person on the phone, it&apos;s one of us — not
            a ticket queue.
          </p>
        </div>

        <figure style={{ margin: 0 }}>
          <div style={{ position: 'relative' }}>
            <img
              src="/static/cms/imagery/chris-and-charles-1400.620b2e97647f.webp"
              alt="Charlie and Chris Brooks in front of a maple tree"
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: '2 / 1',
                objectFit: 'cover',
                borderRadius: 'var(--radius-card)',
                border: '1px solid var(--border-default)',
              }}
            />
            <span
              aria-hidden="true"
              data-car-tip="Charlie Brooks"
              style={{ position: 'absolute', inset: '0 50% 0 0' }}
            />
            <span
              aria-hidden="true"
              data-car-tip="Chris Brooks"
              style={{ position: 'absolute', inset: '0 0 0 50%' }}
            />
          </div>
          <figcaption className="car-founders-captions">
            <span style={CAPTION_STYLE}>
              <span style={{ color: 'var(--text-primary)' }}>Charlie Brooks</span>
              <span>·</span>
              <span>co-founder, the son</span>
            </span>
            <span style={CAPTION_STYLE}>
              <span style={{ color: 'var(--text-primary)' }}>Chris Brooks</span>
              <span>·</span>
              <span>founder, the dad</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
