'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const SECTION_A_IMAGE = '/static/cms/imagery/objects/section-a.png'
const SECTION_B_IMAGE = '/static/cms/imagery/objects/section-b.png'
const SECTION_C_IMAGE = '/static/cms/imagery/objects/section-c.jpg'

const SCOPE_IMAGES = {
  canHelp: {
    src: SECTION_A_IMAGE,
    alt: 'A padlock and key beside a handwritten note and a small wallet device',
    width: 2304,
    height: 1728,
  },
  cantHelp: {
    src: SECTION_B_IMAGE,
    alt: 'A person holding a sign that reads Stolen Crypto?',
    width: 2496,
    height: 1662,
  },
  stats: {
    src: SECTION_C_IMAGE,
    alt: 'A person working at a laptop',
    width: 5760,
    height: 3840,
  },
} as const

type ScopeImage = keyof typeof SCOPE_IMAGES

export default function Scope() {
  const [imagePhase, setImagePhase] = useState<ScopeImage>('canHelp')
  const cantHelpHeadingRef = useRef<HTMLHeadingElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const heading = cantHelpHeadingRef.current
    const stats = statsRef.current
    if (!heading || !stats) return

    for (const src of [SECTION_B_IMAGE, SECTION_C_IMAGE]) {
      const preload = new Image()
      preload.src = src
    }

    let frame = 0
    let currentPhase: ScopeImage = 'canHelp'
    const updateImage = () => {
      frame = 0
      const isMobile = window.matchMedia('(max-width: 760px)').matches
      const statsRect = stats.getBoundingClientRect()
      const statsInView =
        isMobile &&
        statsRect.top < window.innerHeight * 0.8 &&
        statsRect.bottom > window.innerHeight * 0.2
      const nextPhase: ScopeImage = statsInView
        ? 'stats'
        : isMobile && heading.getBoundingClientRect().top <= window.innerHeight * 0.62
          ? 'cantHelp'
          : 'canHelp'
      if (nextPhase === currentPhase) return
      currentPhase = nextPhase
      setImagePhase(nextPhase)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateImage)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateImage()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="wallet-recovery-intro"
      className="car-home-recovery-section car-home-recovery-section--editorial"
      aria-labelledby="wallet-recovery-heading"
    >
      <div className="car-rails car-home-section car-home-recovery-intro">
        <header className="car-home-recovery-lede" data-motion-group="cascade">
          <p className="car-home-recovery-kicker">Recovery scope</p>
          <h2 id="wallet-recovery-heading" className="car-home-recovery-heading">
            What we recover, and what we don&apos;t
          </h2>
          <p className="car-home-recovery-subtitle">
            Non-custodial wallet recovery · 20% fee only when recovery succeeds · nothing upfront.
          </p>
        </header>
        <figure className="car-home-recovery-visual" data-motion="right" data-motion-hover="lift">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={imagePhase}
              src={SCOPE_IMAGES[imagePhase].src}
              alt={SCOPE_IMAGES[imagePhase].alt}
              width={SCOPE_IMAGES[imagePhase].width}
              height={SCOPE_IMAGES[imagePhase].height}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </AnimatePresence>
        </figure>

        <div className="car-home-recovery-copy">
          <div className="car-home-recovery-columns" data-motion-group="cascade">
            <div
              className="car-scope-group car-home-recovery-scope-card"
              data-motion-group="cascade"
              data-motion-hover="lift"
            >
              <h3>We can usually help if:</h3>
              <ul>
                <li>
                  <strong>You forgot your wallet password.</strong> You still have the app, browser
                  extension, or backup file. We work from your encrypted wallet file and password
                  clues across <a href="/posts/how-to-recover-your-lost-metamask-password">MetaMask</a>, <a href="/posts/recover-phantom-wallet-lost-password">Phantom</a>, <a href="/posts/recover-lost-blockchain-password">Blockchain.com</a>, Bitcoin Core, Electrum, and more than a dozen other wallets.
                </li>
                <li>
                  <strong>Your recovery phrase is incomplete or won&apos;t import.</strong> We
                  reconstruct <a href="/posts/mnemonic-phrase-missing-word">incomplete seed phrases</a> — missing, misspelled, or out-of-order words in a 12- or 24-word phrase.
                </li>
                <li>
                  <strong>You found an old wallet or are settling an estate.</strong> We help locate
                  and unlock <a href="/posts/how-can-i-figure-out-where-i-created-my-bitcoin-wallet">wallet files stored on old drives</a> — including <code>wallet.dat</code>, legacy Blockchain.com, and Electrum backups.
                </li>
              </ul>
            </div>

            <div
              className="car-scope-group car-home-recovery-scope-card"
              data-motion-group="cascade"
              data-motion-hover="lift"
            >
              <h3 ref={cantHelpHeadingRef}>We can&apos;t help if:</h3>
              <ul>
                <li>
                  <strong>Your crypto was stolen or sent to a scammer.</strong> Blockchain
                  transactions can&apos;t be reversed, and we don&apos;t trace stolen funds. Report it
                  at <a href="https://www.ic3.gov/" target="_blank" rel="noopener">IC3.gov</a> and to local police, check an Ethereum address with our <a href="/tools/scam-checker">free scam checker</a>, and follow our <a href="/crypto-scam-recovery">scam checklist</a>. Anyone who guarantees to recover stolen crypto is running another scam.
                </li>
                <li>
                  <strong>You&apos;re locked out of an exchange account</strong> (Coinbase.com,
                  Binance, Kraken, or similar). The exchange holds those keys, so only its support
                  team can restore access.
                </li>
                <li>
                  <strong>You have neither the wallet file nor any of the recovery phrase.</strong> Without one of them, there&apos;s nothing to test a password or phrase against.
                </li>
              </ul>
            </div>
          </div>

          <footer className="car-home-recovery-proof" data-motion-group="cascade">
            <div
              className="car-home-recovery-stats"
              ref={statsRef}
              role="group"
              aria-label="Recovery experience"
              data-motion-group="cascade"
            >
              <div className="car-home-recovery-stat" data-motion-group="cascade">
                <strong>3,000+</strong>
                <span>Wallets evaluated</span>
              </div>
              <div className="car-home-recovery-stat" data-motion-group="cascade">
                <strong>~1,500</strong>
                <span>Clients</span>
              </div>
              <div className="car-home-recovery-stat" data-motion-group="cascade">
                <strong>62.5%</strong>
                <span>Recovery rate on wallets we take on</span>
              </div>
            </div>
            <div className="car-home-recovery-fee" data-motion-group="cascade">
              <h3>Our fee is success-based</h3>
              <p>
                Your crypto remains in your wallet while we work to recover access. Our fee is
                <strong> 20% of what we recover</strong>, taken from the wallet once it&apos;s open —
                nothing upfront and nothing if we fail.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </section>
  )
}
