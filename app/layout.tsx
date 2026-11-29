import type { Metadata } from 'next'
import { Lato, Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
})

// Main face for the 2026 redesign: friendly, rounded, confident at heavy
// weights. Lato stays loaded for the legal pages, which still reference it.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

// Variable font (no fixed weights): one file per style. Listing fixed
// weights together with italic made Turbopack fail to resolve the font files
// ("next/font/google queries have exactly one entry"), which broke the dev
// server and the Netlify build.
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "OnUsClub — The next one's on us",
  description:
    'Digital loyalty that lives in Apple & Google Wallet. No app to download. Built for cafés, salons, barbers, dentists and gyms.',
  openGraph: {
    title: "OnUsClub — The next one's on us",
    description:
      'Digital loyalty that lives in Apple & Google Wallet. No app to download.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${lato.variable} ${jakarta.variable} ${fraunces.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
