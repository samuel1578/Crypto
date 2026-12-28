import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './car-tokens.css'
import './car-site.css'

export const metadata: Metadata = {
  title: 'Crypto Wallet Recovery Service | Crypto Recovery',
  description:
    'Forgot your wallet password or missing seed words? We recover locked crypto wallets. 20% fee only if we succeed, nothing upfront. Since 2017.',
  applicationName: 'Crypto Recovery',
  alternates: { canonical: 'https://cryptorecovery.com/' },
  openGraph: {
    title: 'Crypto Wallet Recovery Service | Crypto Recovery',
    description:
      'Forgot your wallet password or missing seed words? We recover locked crypto wallets. 20% fee only if we succeed, nothing upfront. Since 2017.',
    type: 'website',
    url: 'https://cryptorecovery.com/',
    siteName: 'Crypto Recovery',
    images: ['/static/cms/imagery/car-og-hero.c0512435b86d.webp'],
  },
  icons: {
    icon: [
      {
        url: '/brand/favicon-light.png',
        type: 'image/png',
        sizes: '512x512',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/brand/favicon-dark.jpg',
        type: 'image/jpeg',
        sizes: '512x512',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: { url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="theme-preference"
          src="/theme-preference.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
