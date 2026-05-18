import type { Metadata } from 'next'
import { DM_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['300', '400'],
})

export const metadata: Metadata = {
  title: 'Inuka Capital — Operator-Led Venture Capital',
  description:
    'Inuka Capital is an operator-led venture capital firm investing in pre-seed and seed stage companies building the future of India.',
  openGraph: {
    title: 'Inuka Capital — Operator-Led Venture Capital',
    description: 'Investing in founders building the future of India.',
    url: 'https://www.inuka.vc',
    siteName: 'Inuka Capital',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-ivory text-ink-950 font-sans antialiased selection:bg-ink-950 selection:text-ivory">
        {children}
      </body>
    </html>
  )
}
