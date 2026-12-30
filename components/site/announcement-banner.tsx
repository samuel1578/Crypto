import { AlertMark } from './marks'

export default function AnnouncementBanner() {
  return (
    <div
      role="note"
      className="car-home-banner"
      style={{
        background: 'var(--surface-sunken)',
        borderBottom: '1px solid var(--border-default)',
        padding: 'var(--space-2) 0',
      }}
    >
      <div
        data-motion-group="cascade"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 var(--container-pad)',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--space-2)',
          textAlign: 'center',
        }}
      >
        <AlertMark />
        <p style={{ font: 'var(--type-fine)', color: 'var(--text-secondary)', margin: 0 }}>
          Beware of impersonators - only trust emails from <span
            style={{
              fontWeight: 'var(--weight-medium)',
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
            }}
          >
            @cryptorecovery.com
          </span>. <a
            href="https://unclone.io/report/c9d0c554bc6a4af18d13b09c55cc33ae/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Report an impersonator to Unclone"
            style={{
              fontWeight: 'var(--weight-medium)',
              color: 'var(--text-link)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Report impersonator
          </a>
        </p>
      </div>
    </div>
  )
}
