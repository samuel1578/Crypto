'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const PRICING_FAQS = [
  {
    q: 'How is the fee calculated?',
    a: 'The 20% fee applies to the total value of all liquid assets inside the wallet at the time of recovery. This includes tokens across all blockchains (Ethereum, Bitcoin, etc.) and stablecoins.',
  },
  {
    q: 'How is the payment actually processed?',
    a: 'Once we successfully crack the password, we withdraw our 20% fee directly from the wallet on-chain. We then securely return the wallet credentials to you, instructing you to move the remaining 80% to a new, secure wallet immediately. We never take custody of your 80% share.',
  },
  {
    q: 'What if my wallet turns out to be empty?',
    a: "If a wallet is empty, we will let you know as soon as we find out. You don't owe us a fee in this case. We only earn a fee if we recover funds for you.",
  },
  {
    q: 'Can I pay a flat fee instead of a percentage?',
    a: 'No. The 20% model ensures our incentives are aligned. It motivates our team to dedicate significant computing resources to your case because we only profit if you succeed.',
  },
  {
    q: 'Do you charge any upfront fees?',
    a: 'No. You pay nothing upfront, no assessment fee, and no hourly rate. We cover the hardware, electricity, and engineering time ourselves, and we only collect our 20% fee if we successfully recover funds from your wallet.',
  },
  {
    q: 'How do I get a quote for a locked or corrupted crypto wallet?',
    a: 'Start a free consultation on our contact page and tell us which wallet you have, what backup file or partial recovery phrase you still hold, and what you remember about the password. We reply within 24 hours with an honest read on whether the wallet looks recoverable and confirm the fee in writing before any work starts. Standard password and seed recoveries carry a flat 20% contingency fee; unusual smart-contract or corrupted-file cases are quoted upfront in writing.',
  },
  {
    q: 'Do you charge for or offer stolen or scammed crypto tracing?',
    a: 'No. We do not trace or recover stolen or scammed cryptocurrency, and we do not charge for tracing services. Our work is strictly self-custody wallet recovery (forgotten passwords and damaged or partial recovery phrases). If your funds were stolen, report the theft to IC3.gov and local law enforcement, and see our crypto scam recovery page for next steps.',
  },
]

export default function PricingFaq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section style={{ borderTop: '1px solid var(--border-default)' }}>
      <div
        className="car-rails car-sub-grid-2 car-page-section"
        data-motion-group="cascade"
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          paddingTop: 'var(--space-8)',
          paddingRight: 'var(--container-pad)',
          paddingBottom: 'var(--space-9)',
          paddingLeft: 'var(--container-pad)',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1fr 1.6fr',
          gap: 'var(--space-8)',
          alignItems: 'start',
        }}
      >
        <div data-motion-group="cascade" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <h2 style={{ font: 'var(--type-h1)', letterSpacing: 'var(--tracking-display)' }}>
            Pricing questions
          </h2>
          <p style={{ font: 'var(--type-body)', color: 'var(--text-secondary)' }}>
            Can&apos;t find yours?{' '}
            <a href="/contact" style={{ color: 'var(--text-link)', textDecoration: 'none' }}>
              Ask us directly
            </a>
            .
          </p>
        </div>
        <div data-motion-group="cascade">
          {PRICING_FAQS.map((faq, index) => {
            const isOpen = index === openIndex
            return (
              <div key={faq.q} className="car-acc">
                <button
                  type="button"
                  className="car-acc__head"
                  data-motion-hover="lift"
                  aria-expanded={isOpen}
                  aria-controls={`pricing-faq-panel-${index}`}
                  id={`pricing-faq-trigger-${index}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{faq.q}</span>
                  <span className="car-acc__glyph" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <motion.div
                  className="car-acc__body"
                  id={`pricing-faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`pricing-faq-trigger-${index}`}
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
