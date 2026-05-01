import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { HeaderWrapper } from '@/components/header-wrapper'
import { Footer } from '@/components/footer'

// ── Premium sans-serif body font ──────────────────────────────────────
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

// ── Elegant serif heading font ────────────────────────────────────────
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Rebook — Give Books a Second Life',
  description:
    'Buy, sell, donate, and exchange books in a community-driven marketplace. Sustainable reading for students, educators, and book lovers.',
  keywords: ['books', 'buy books', 'sell books', 'book exchange', 'donate books', 'book marketplace'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      // Attach both font CSS variables to <html> so every element can use them
      className={`${inter.variable} ${playfair.variable} bg-background scroll-smooth`}
    >
      <body className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col">
        <HeaderWrapper />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
