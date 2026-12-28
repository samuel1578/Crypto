export default function PricingFeeFlow() {
  return (
    <section style={{ borderTop: '1px solid var(--border-default)' }}>
      <div
        className="car-rails car-page-section"
        data-motion-group="cascade"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          paddingTop: 'var(--space-7)',
          paddingRight: 'var(--container-pad)',
          paddingBottom: 'var(--space-8)',
          paddingLeft: 'var(--container-pad)',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-6)',
        }}
      >
        <span style={{ font: 'var(--type-mono)', color: 'var(--text-muted)' }}>
          where the money goes
        </span>

        <div data-motion-group="cascade" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <svg
            className="car-fee-flow"
            data-motion="pop"
            viewBox="0 0 1160 300"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Diagram: of a recovered wallet, 80% flows back to you and 20% is our fee"
            style={{ width: '100%', height: 'auto' }}
          >
            <text
              x="0"
              y="56"
              fill="var(--text-primary)"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '26px',
                letterSpacing: 'var(--tracking-display)',
              }}
            >
              {'100% '}
              <tspan
                fill="var(--text-muted)"
                dx="6"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 400,
                  fontSize: '12.5px',
                }}
              >
                recovered wallet
              </tspan>
            </text>

            <rect x="0" y="75.5" width="6" height="141" fill="var(--text-primary)" />

            <path
              d="M 6 76 C 444 76, 444 24, 880 24 L 880 136 C 444 136, 444 188, 6 188 Z"
              fill="var(--surface-brand-pressed)"
            />
            <path
              d="M 6 76 C 444 76, 444 24, 880 24"
              fill="none"
              stroke="var(--blue-500)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 6 188 C 444 188, 444 136, 880 136"
              fill="none"
              stroke="var(--blue-500)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <rect x="880" y="23.5" width="6" height="113" fill="var(--blue-500)" />

            <path
              d="M 6 188 C 444 188, 444 230, 880 230 L 880 258 C 444 258, 444 216, 6 216 Z"
              fill="var(--surface-accent-soft)"
            />
            <path
              d="M 6 188 C 444 188, 444 230, 880 230"
              fill="none"
              stroke="var(--orange-400)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 6 216 C 444 216, 444 258, 880 258"
              fill="none"
              stroke="var(--orange-400)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <rect x="880" y="229.5" width="6" height="29" fill="var(--orange-400)" />

            <text
              x="906"
              y="90"
              fill="var(--text-primary)"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '44px',
                letterSpacing: 'var(--tracking-display)',
              }}
            >
              80%
            </text>
            <text
              x="908"
              y="114"
              fill="var(--text-muted)"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}
            >
              you keep
            </text>

            <text
              x="906"
              y="252"
              fill="var(--text-primary)"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '26px',
                letterSpacing: 'var(--tracking-display)',
              }}
            >
              {'20% '}
              <tspan
                fill="var(--text-muted)"
                dx="6"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 400,
                  fontSize: '12px',
                }}
              >
                our fee
              </tspan>
            </text>

            <line
              x1="500"
              y1="246"
              x2="500"
              y2="280"
              stroke="var(--gray-300)"
              strokeDasharray="2 4"
            />
            <text
              x="512"
              y="292"
              fill="var(--text-muted)"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
            >
              withdrawn on-chain — you never send us money
            </text>
          </svg>

          <div
            className="car-fee-flow-stack"
            data-motion-group="cascade"
            data-motion-hover-children="lift"
            style={{ flexDirection: 'column', gap: 'var(--space-4)' }}
          >
            <div
              data-motion="left"
              style={{
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-5)',
                boxShadow: '0 4px 0 var(--gray-200)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--weight-bold)',
                  fontSize: 'var(--text-2xl)',
                  letterSpacing: 'var(--tracking-display)',
                  lineHeight: 1,
                  display: 'block',
                }}
              >
                100%
              </span>
              <span style={{ font: 'var(--type-mono)', color: 'var(--text-muted)' }}>
                recovered wallet
              </span>
            </div>
            <div
              data-motion="up"
              style={{
                background: 'var(--surface-brand-pressed)',
                border: '1px solid var(--blue-500)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-6) var(--space-5)',
                boxShadow: '0 4px 0 var(--blue-500)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--weight-bold)',
                  fontSize: 'var(--text-3xl)',
                  letterSpacing: 'var(--tracking-display)',
                  lineHeight: 1,
                  color: 'var(--text-primary)',
                  display: 'block',
                }}
              >
                80%
              </span>
              <span style={{ font: 'var(--type-mono)', color: 'var(--text-secondary)' }}>
                you keep
              </span>
            </div>
            <div
              data-motion="right"
              style={{
                background: 'var(--surface-accent-soft)',
                border: '1px solid var(--orange-400)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-4) var(--space-5)',
                boxShadow: '0 4px 0 var(--orange-400)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--weight-bold)',
                  fontSize: 'var(--text-xl)',
                  letterSpacing: 'var(--tracking-display)',
                  lineHeight: 1,
                  color: 'var(--text-primary)',
                }}
              >
                20%
              </span>
              <span
                style={{
                  font: 'var(--type-mono)',
                  color: 'var(--text-secondary)',
                  marginLeft: 'var(--space-3)',
                }}
              >
                our fee
              </span>
            </div>
          </div>

          <div
            className="car-sub-grid-2"
            data-motion-group="cascade"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-6)',
            }}
          >
            <p style={{ font: 'var(--type-body)', color: 'var(--text-secondary)' }}>
              Calculated on the total liquid assets in the wallet. We withdraw the fee directly from
              the wallet before returning it to you — you never proactively pay us.
            </p>
            <p style={{ font: 'var(--type-fine)', color: 'var(--text-muted)' }}>
              For extremely complex cases involving smart contracts or custom exploits, fees may
              vary. We always agree on the fee in writing before starting.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
