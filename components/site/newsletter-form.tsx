'use client'

import { useState } from 'react'

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <form
      className="car-newsletter__form"
      data-motion-group="cascade"
      onSubmit={(event) => {
        event.preventDefault()
        setSubscribed(true)
      }}
    >
      <div className="car-newsletter__honeypot" aria-hidden="true">
        <label htmlFor="newsletter-footer-company">Company</label>
        <input
          id="newsletter-footer-company"
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <label className="car-newsletter__label" htmlFor="newsletter-footer-email">
        Email address
      </label>
      {subscribed ? (
        <p className="car-newsletter__success" role="status">
          <strong>You&apos;re on the list.</strong>
          <span>This replica has no backend, so nothing was sent.</span>
        </p>
      ) : (
        <>
          <div className="car-newsletter__controls">
            <input
              className="car-field__control"
              id="newsletter-footer-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              defaultValue=""
              required
              aria-describedby="newsletter-footer-fineprint"
            />
            <button type="submit" className="car-btn car-btn--primary car-btn--md" data-motion-hover="lift">
              <span>Subscribe&nbsp;&nbsp;→</span>
            </button>
          </div>
          <p className="car-newsletter__fineprint" id="newsletter-footer-fineprint">
            By subscribing, you agree to our <a href="/legal/privacy-policy">privacy policy</a>.
            Unsubscribe anytime.
          </p>
        </>
      )}
    </form>
  )
}
