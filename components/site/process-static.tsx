const SKY = '/static/cms/imagery/sky.617e8f4a8866.webp'
const OBJECT_SHADOW = 'drop-shadow(0 14px 16px rgba(14, 22, 38, 0.28))'

const STEPS = [
  {
    n: '01',
    title: 'Tell us what you remember',
    body: "Wallet type, password fragments, where the file lives. Even 'it was something about our dog' helps.",
    src: '/static/cms/imagery/objects/card2.png',
    width: 160,
    rotate: 7,
    grade: 'brightness(0.5) saturate(0.45)',
  },
  {
    n: '02',
    title: 'We onboard your data',
    body: "Your encrypted wallet backup comes in self-serve — or with your account representative's help, if you'd rather not do it alone.",
    src: '/static/cms/imagery/objects/card1.png',
    width: 160,
    rotate: -9,
    grade: 'brightness(0.72) saturate(0.7)',
  },
  {
    n: '03',
    title: 'The machines get to work',
    body: 'We generate millions of candidate passwords from your fragments and test them against your wallet.',
    src: '/static/cms/imagery/objects/card3.png',
    width: 175,
    rotate: -6,
    grade: 'brightness(0.92) saturate(0.95)',
  },
  {
    n: '04',
    title: 'Your wallet stays yours',
    body: 'Recovery is not guaranteed. If we recover access, the agreed 20% fee is taken only from recovered funds; if we recover nothing, you owe nothing.',
    src: '/static/cms/imagery/objects/card1.png',
    width: 160,
    rotate: -8,
    grade: 'brightness(1.1) saturate(1.2)',
  },
]

export default function ProcessStatic() {
  return (
    <div className="car-proc-static-wrap">
      <div
        className="car-home-section"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: 'var(--space-9) var(--container-pad)',
          boxSizing: 'border-box',
        }}
      >
        <div className="car-proc-static">
          <h2 style={{ font: 'var(--type-h1)', letterSpacing: 'var(--tracking-display)' }}>
            How a recovery works
          </h2>
          {STEPS.map((step) => (
            <div
              key={step.n}
              style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'relative',
                  height: 180,
                  borderRadius: 'var(--radius-card)',
                  border: '1px solid var(--border-default)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={SKY}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: step.grade,
                  }}
                />
                <img
                  src={step.src}
                  alt=""
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '52%',
                    width: step.width,
                    transform: `translate(-50%, -50%) rotate(${step.rotate}deg)`,
                    filter: OBJECT_SHADOW,
                  }}
                />
              </div>
              <span
                style={{
                  font: 'var(--type-mono)',
                  fontSize: 'var(--text-xs)',
                  letterSpacing: '0.02em',
                  color: 'var(--text-muted)',
                  marginTop: 'var(--space-2)',
                }}
              >
                Step {step.n} / 04
              </span>
              <h3 style={{ font: 'var(--type-h3)', letterSpacing: 'var(--tracking-display)' }}>
                {step.title}
              </h3>
              <p style={{ font: 'var(--type-body)', color: 'var(--text-secondary)' }}>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
