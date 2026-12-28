import { StarIcon } from './marks'

const REVIEWS = [
  {
    title: 'Recovered faster than I expected',
    quote:
      '"I had almost given up after trying everything myself. The team walked me through every stage, kept me updated daily, and had my wallet access restored within a week. Worth every penny."',
    name: 'Faith Bennett',
    date: 'Reviewed December 4, 2024',
  },
  {
    title: 'Clear and honest from the first call',
    quote:
      '"Everything about the process was explained before it happened, and I never had to hand over more personal information than was strictly necessary. I always knew exactly what stage my case was at."',
    name: 'Kess Turner',
    date: 'Reviewed December 4, 2024',
  },
  {
    title: 'Sceptical at first, convinced now',
    quote:
      '"I honestly did not believe my funds could be traced, but they proved me wrong. They stayed in touch throughout, recovered what I had lost, and gave me practical advice on keeping my accounts secure. I have already recommended them to a friend."',
    name: 'Giovanni Marchetti',
    date: 'Reviewed September 10, 2024',
  },
]

const STARS = [0, 1, 2, 3, 4]

export default function Testimonials() {
  return (
    <section
      style={{
        borderTop: '1px solid var(--border-default)',
        borderBottom: '1px solid var(--border-default)',
      }}
    >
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
          className="car-section-head"
          data-motion-group="cascade"
          style={{
            display: 'flex',
            alignItems: 'end',
            justifyContent: 'space-between',
            gap: 'var(--space-5)',
            marginBottom: 'var(--space-5)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <span style={{ font: 'var(--type-mono)', color: 'var(--text-muted)' }}>
              featured reviews
            </span>
            <h2
              style={{
                font: 'var(--type-h1)',
                letterSpacing: 'var(--tracking-display)',
                margin: 0,
              }}
            >
              People who got back in
            </h2>
          </div>
          <a
            href="/testimonials"
            className="car-btn car-btn--secondary car-btn--md"
            data-motion-hover="lift"
            style={{ textDecoration: 'none' }}
          >
            <span>Read more testimonials</span>
          </a>
        </div>

        <div
          className="car-home-grid-3"
          data-motion-group="cascade"
          data-motion-hover-children="lift"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-5)',
            alignItems: 'stretch',
          }}
        >
          {REVIEWS.map((review) => (
            <article key={review.name} className="car-card" style={{ padding: 'var(--space-5)' }}>
              <div
                data-motion-group="cascade"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-4)',
                  height: '100%',
                }}
              >
                <div className="car-review-stars" role="img" aria-label="5 out of 5 stars">
                  {STARS.map((star) => (
                    <StarIcon key={star} />
                  ))}
                </div>
                <h3
                  style={{
                    font: 'var(--type-h4)',
                    letterSpacing: 'var(--tracking-display)',
                    margin: 0,
                  }}
                >
                  {review.title}
                </h3>
                <blockquote
                  style={{
                    margin: 0,
                    font: 'var(--type-body)',
                    color: 'var(--text-primary)',
                    textWrap: 'pretty',
                    flex: '1 1 auto',
                  }}
                >
                  {review.quote}
                </blockquote>
                <footer
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-3)',
                    paddingTop: 'var(--space-2)',
                  }}
                >
                  <span style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ font: 'var(--type-label)', color: 'var(--text-primary)' }}>
                      {review.name}
                    </span>
                    <span style={{ font: 'var(--type-body-sm)', color: 'var(--text-muted)' }}>
                      {review.date}
                    </span>
                  </span>
                  <span
                    style={{
                      font: 'var(--type-fine)',
                      color: 'var(--text-success)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    ✓ verified review
                  </span>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
