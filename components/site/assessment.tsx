import { ArrowRight, Lock } from 'lucide-react'

export default function Assessment() {
  return (
    <section
      id="start"
      className="car-assessment-cta"
      aria-labelledby="car-assessment-cta-heading"
    >
      <div className="car-assessment-cta__inner">
        <div className="car-assessment-cta__copy" data-motion-group="cascade">
          <p className="car-assessment-cta__eyebrow">Free wallet recovery assessment</p>
          <h2 id="car-assessment-cta-heading">Find your next step toward getting back in.</h2>
          <p>
            Answer four short steps about the wallet and what you remember. It takes about two
            minutes, and your draft saves as you go.
          </p>
          <p className="car-assessment-cta__privacy">
            <Lock size={15} aria-hidden="true" />
            <span>Never enter a full recovery phrase, private key, or password.</span>
          </p>
        </div>
        <div className="car-assessment-cta__action" data-motion-group="cascade">
          <a href="/assessment" className="car-btn car-btn--primary car-btn--lg" data-motion-hover="lift">
            Start a free assessment
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <p>No upfront fee · 20% only if we recover funds</p>
        </div>
      </div>
    </section>
  )
}
