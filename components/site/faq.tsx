'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const FAQS = [
  {
    q: 'What does Crypto Recovery do?',
    a: "We recover access to self-custody crypto wallets: forgotten wallet passwords, and recovery phrases with missing or wrong words. We're a father-and-son team, Chris and Charlie Brooks, and we've worked on more than 3,000 wallets. We don't trace or recover stolen crypto.",
  },
  {
    q: 'Can you recover crypto that was stolen or lost to a scam?',
    a: "No. Blockchain transactions can't be reversed, and we don't trace stolen funds. Report the theft at IC3.gov and to your local police, and be wary of anyone who contacts you offering to get it back. Anyone who guarantees recovery of stolen crypto is running a scam.",
  },
  {
    q: 'What does a recovery cost?',
    a: "20% of what we recover, taken directly from the wallet once we've opened it. There's no upfront fee, and if we recover nothing, you pay nothing. For unusual cases, such as smart-contract wallets, we agree any different fee in writing before we start.",
  },
  {
    q: 'Is it safe to send you my wallet file?',
    a: "It's the right question, because this industry is full of impersonators. Our founders are available to speak with you directly on a Zoom call. We work from your encrypted wallet file and your password guesses, and the cracking runs on offline, air-gapped machines, so your keys are never exposed online. Stealing from clients would end a business built on our own names.",
  },
  {
    q: 'Do you ever take custody of my funds?',
    a: 'No. We never hold or move your coins. The one exception is our fee: when a recovery succeeds, we take the agreed 20% from the wallet, then return your credentials. You never pay us out of pocket.',
  },
  {
    q: "How do I know you're not a scam?",
    a: 'We never ask you to send money, we never need your full seed phrase upfront, and our fee only comes out of what we actually recover. Our work has been covered by the BBC, Forbes, VICE and Cointelegraph Magazine, and Jameson Lopp lists us among wallet recovery services on his Bitcoin resource site. Our only website is cryptorecovery.com.',
  },
  {
    q: 'What are my odds?',
    a: "We recover about 62.5% of the wallets we take on. Your odds depend on what you remember: good password fragments can push well above that, while a seed phrase missing four or more words is much harder. We'll give you an honest read before you commit.",
  },
  {
    q: 'How long does it take?',
    a: 'Anywhere from 20 minutes to, in our longest case, more than two years. Most of that time is passive: you send the encrypted wallet and your guesses, we run them, and we come back to you for fresh guesses when a batch runs out. We keep you posted either way.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq">
      <div
        className="car-rails car-home-grid-2 car-home-section"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: 'var(--space-9) var(--container-pad)',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1fr 1.6fr',
          gap: 'var(--space-8)',
          alignItems: 'start',
        }}
      >
        <div data-motion-group="cascade" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <h2 style={{ font: 'var(--type-h1)', letterSpacing: 'var(--tracking-display)' }}>
            Fair questions
          </h2>
          <p style={{ font: 'var(--type-body)', color: 'var(--text-secondary)' }}>
            Can&apos;t find yours? <a href="#start" style={{ textDecoration: 'none', color: 'var(--text-link)' }}>Ask us directly</a>.
          </p>
        </div>
        <div data-motion-group="cascade">
          {FAQS.map((faq, index) => {
            const isOpen = index === openIndex
            return (
              <div key={faq.q} className="car-acc">
                <button
                  type="button"
                  className="car-acc__head"
                  data-motion-hover="lift"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-trigger-${index}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{faq.q}</span>
                  <span className="car-acc__glyph" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <motion.div
                  className="car-acc__body"
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={
                    isOpen
                      ? { height: 'auto', opacity: 1, y: 0 }
                      : { height: 0, opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  {faq.a}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
