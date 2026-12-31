import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import type { Metadata } from 'next'
import { GoogleAnalytics } from '@/components/google-analytics'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const jakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  metadataBase: new URL('https://yesmakr.com'),
  title: 'YesMakr — Fun Yes/No Questions',
  description: 'Create fun, interactive yes/no questions and share them with anyone. The No button has a mind of its own! 😄',
  icons: {
    icon: '/favicon.svg?v=2',
  },
  openGraph: {
    title: 'YesMakr — Fun Yes/No Questions',
    description: 'Create fun, interactive yes/no questions and share them!',
    siteName: 'YesMakr',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'YesMakr: ask a question they can only say yes to' }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${jakartaSans.variable} font-sans`}>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  )
}
