import type { Metadata } from 'next'
import { Playfair_Display, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eleannapitsikaki.de'),
  title: {
    default: 'Eleanna Pitsikaki — Qanun Artist',
    template: '%s | Eleanna Pitsikaki',
  },
  description:
    'Official website of Eleanna Pitsikaki — Qanun Artist, Award-Winner, Transcultural Sound Explorer. Based in Frankfurt, Germany.',
  openGraph: {
    type: 'website',
    siteName: 'Eleanna Pitsikaki',
    images: [{ url: '/og/default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="de"
      className={`${playfair.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-ink text-cream font-body antialiased">{children}</body>
    </html>
  )
}
