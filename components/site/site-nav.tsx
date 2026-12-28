'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Moon, Sun } from 'lucide-react'
import { BrandLogo } from './brand-logo'

type Theme = 'light' | 'dark'
const THEME_STORAGE_KEY = 'car-theme'

function updateFaviconTheme(theme: Theme) {
  document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]').forEach((link) => {
    if (link.href.endsWith('/brand/favicon-light.png')) {
      link.media = theme === 'light' ? 'all' : 'not all'
    } else if (link.href.endsWith('/brand/favicon-dark.jpg')) {
      link.media = theme === 'dark' ? 'all' : 'not all'
    }
  })
}

const WALLETS = [
  { label: 'Bitcoin.com', href: '/wallets/bitcoin-com' },
  { label: 'Bitcoin Core', href: '/wallets/bitcoin-core' },
  { label: 'Bitget Wallet', href: '/wallets/bitget-wallet' },
  { label: 'Blockchain.com', href: '/wallets/blockchain-com' },
  { label: 'Coinbase', href: '/wallets/coinbase' },
  { label: 'Electrum', href: '/wallets/electrum' },
  { label: 'Exodus', href: '/wallets/exodus' },
  { label: 'MetaMask', href: '/wallets/metamask' },
  { label: 'MultiBit', href: '/wallets/multibit' },
  { label: 'Mycelium', href: '/wallets/mycelium' },
  { label: 'Phantom Wallet', href: '/wallets/phantom-wallet' },
  { label: 'StrongCoin', href: '/wallets/strongcoin' },
  { label: 'Trust Wallet', href: '/wallets/trust-wallet' },
]

const BLOCKCHAINS = [
  { label: 'Solana', href: '/blockchains/solana' },
  { label: 'Tron', href: '/blockchains/tron' },
]

const DROPS = [
  { key: 'wallets', label: 'Wallets', items: WALLETS },
  { key: 'blockchains', label: 'Blockchains', items: BLOCKCHAINS },
] as const

type DropKey = (typeof DROPS)[number]['key']

const PRIMARY_LINKS = [
  { label: 'How it works', href: '/#process' },
  { label: 'Pricing', href: '/pricing' },
]

const SECONDARY_LINKS = [
  { label: 'About us', href: '/about-us' },
  { label: 'Learn', href: '/knowledge-center' },
  { label: 'Newsletter', href: '/cold-storage' },
]

const DRAWER_TOP_LINKS = [
  { label: 'How it works', href: '/#process' },
  { label: 'Pricing', href: '/pricing' },
  ...SECONDARY_LINKS,
]

export default function SiteNav({ overlay = true }: { overlay?: boolean }) {
  const barRef = useRef<HTMLElement>(null)
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDrop, setOpenDrop] = useState<DropKey | null>(null)
  const [theme, setTheme] = useState<Theme | null>(null)
  const [openGroups, setOpenGroups] = useState<Record<DropKey, boolean>>({
    wallets: false,
    blockchains: false,
  })

  const closeDrawer = useCallback(() => {
    setMenuOpen(false)
    setOpenGroups({ wallets: false, blockchains: false })
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 24)
      setOpenDrop(null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
    const syncTheme = () => {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      const nextTheme: Theme =
        saved === 'light' || saved === 'dark' ? saved : systemTheme.matches ? 'dark' : 'light'
      root.dataset.theme = nextTheme
      updateFaviconTheme(nextTheme)
      setTheme(nextTheme)
    }

    syncTheme()
    systemTheme.addEventListener('change', syncTheme)
    window.addEventListener('storage', syncTheme)
    return () => {
      systemTheme.removeEventListener('change', syncTheme)
      window.removeEventListener('storage', syncTheme)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const bar = barRef.current
    if (!menuOpen) {
      root.style.removeProperty('--car-nav-drawer-top')
      root.removeAttribute('data-nav-menu-open')
      document.body.style.overflow = ''
      return
    }
    root.setAttribute('data-nav-menu-open', 'true')
    const syncDrawerTop = () => {
      if (bar) root.style.setProperty('--car-nav-drawer-top', `${bar.getBoundingClientRect().bottom}px`)
    }
    syncDrawerTop()
    document.body.style.overflow = 'hidden'
    window.addEventListener('resize', syncDrawerTop)
    return () => {
      window.removeEventListener('resize', syncDrawerTop)
      root.style.removeProperty('--car-nav-drawer-top')
      root.removeAttribute('data-nav-menu-open')
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDrop(null)
        closeDrawer()
      }
    }
    const onMouseDown = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (!target?.closest?.('.car-site-nav-drop')) setOpenDrop(null)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onMouseDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onMouseDown)
    }
  }, [closeDrawer])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      const hashIndex = href.indexOf('#')
      if (hashIndex < 0) return
      const beforeHash = href.slice(0, hashIndex)
      const id = href.slice(hashIndex + 1)
      if (!id) return
      const samePage = beforeHash === '' || beforeHash === '/' || beforeHash === window.location.pathname
      if (!samePage) return
      const target = document.getElementById(id)
      if (!target) return
      event.preventDefault()
      const y = target.getBoundingClientRect().top + window.pageYOffset - 76
      window.scrollTo({ top: y, behavior: 'smooth' })
      closeDrawer()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [closeDrawer])

  const toggleDrop = (key: DropKey) => {
    setOpenDrop((current) => (current === key ? null : key))
  }

  const toggleTheme = () => {
    const currentTheme = theme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const nextTheme: Theme = currentTheme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    updateFaviconTheme(nextTheme)
    setTheme(nextTheme)
  }

  return (
    <>
      <button
        type="button"
        className={`car-site-nav-backdrop${menuOpen ? ' car-site-nav-backdrop--open' : ''}`}
        aria-label="Close menu"
        onClick={closeDrawer}
      />
      <header
        ref={barRef}
        className={`car-site-nav-bar${
          overlay
            ? ` car-site-nav-bar--overlay${solid ? ' car-site-nav-bar--solid' : ''}`
            : ''
        }${menuOpen ? ' car-site-nav-bar--menu-open' : ''}`}
      >
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--container-pad)',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 68,
            gap: 'var(--space-3)',
          }}
        >
          <a href="/" data-motion="left" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <BrandLogo height={30} className="car-site-nav-logo" />
          </a>

          <nav
            className="car-site-nav-links"
            aria-label="Primary"
            data-motion-group="cascade"
            data-motion-hover-children="lift"
          >
            {PRIMARY_LINKS.map((link) => (
              <a key={link.href} href={link.href} style={{ textDecoration: 'none', font: 'var(--type-label)' }}>
                {link.label}
              </a>
            ))}
            {DROPS.map((drop) => (
              <div key={drop.key} className="car-site-nav-drop">
                <button
                  type="button"
                  className="car-site-nav-drop-btn"
                  aria-expanded={openDrop === drop.key}
                  onClick={() => toggleDrop(drop.key)}
                >
                  {drop.label}
                  <span aria-hidden="true" style={{ fontSize: 9, lineHeight: 1 }}>
                    ▾
                  </span>
                </button>
                <div className="car-site-nav-drop-panel" hidden={openDrop !== drop.key}>
                  {drop.items.map((item) => (
                    <a key={item.href} href={item.href}>
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            {SECONDARY_LINKS.map((link) => (
              <a key={link.href} href={link.href} style={{ textDecoration: 'none', font: 'var(--type-label)' }}>
                {link.label}
              </a>
            ))}
            <a href="/assessment" className="car-site-nav-cta--desktop" style={{ textDecoration: 'none' }}>
              <span className="car-btn car-btn--primary car-btn--sm">
                <span>Start a recovery</span>
              </span>
            </a>
          </nav>

          <button
            type="button"
            className="car-theme-toggle"
            data-motion="pop"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="car-site-nav-menu-btn"
            data-motion="pop"
            aria-expanded={menuOpen}
            aria-controls="car-site-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => (menuOpen ? closeDrawer() : setMenuOpen(true))}
          >
            <span className="car-site-nav-menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <nav
          id="car-site-nav-drawer"
          className={`car-site-nav-drawer${menuOpen ? ' car-site-nav-drawer--open' : ''}`}
          aria-label="Mobile"
          aria-hidden={!menuOpen}
        >
          <div className="car-site-nav-drawer__scroll">
            <p className="car-site-nav-drawer__eyebrow">Explore</p>
            <div
              className="car-site-nav-drawer__links"
              data-motion-group="cascade"
              data-motion-hover-children="lift"
            >
              {DRAWER_TOP_LINKS.map((link, index) => (
                <a key={link.href} href={link.href}>
                  <span className="car-site-nav-drawer__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{link.label}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
            <section className="car-site-nav-drawer__library" aria-label="Recovery guides">
              <p className="car-site-nav-drawer__eyebrow">Recovery guides</p>
              {DROPS.map((drop) => (
                <div className="car-site-nav-drawer__group" key={drop.key}>
                  <button
                    type="button"
                    className="car-site-nav-drawer-group-btn"
                    aria-expanded={openGroups[drop.key]}
                    aria-controls={`car-site-nav-${drop.key}-links`}
                    onClick={() =>
                      setOpenGroups((groups) => ({ ...groups, [drop.key]: !groups[drop.key] }))
                    }
                  >
                    <span>{drop.label}</span>
                    <ChevronDown size={18} aria-hidden="true" data-glyph />
                  </button>
                  <div
                    id={`car-site-nav-${drop.key}-links`}
                    className="car-site-nav-drawer__sub-links"
                    hidden={!openGroups[drop.key]}
                  >
                    {drop.items.map((item) => (
                      <a key={item.href} href={item.href}>
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          </div>
          <div className="car-site-nav-drawer__footer">
            <a href="/assessment" className="car-site-nav-cta--mobile">
              <span className="car-site-nav-cta__label">Start a recovery</span>
              <span className="car-site-nav-cta__icon">
                <ArrowRight size={19} aria-hidden="true" />
              </span>
            </a>
            <p>No upfront fee · 20% only on a successful recovery</p>
          </div>
        </nav>
      </header>
    </>
  )
}
