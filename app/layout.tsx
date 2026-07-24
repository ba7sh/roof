import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Manrope } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', weight: ['500', '600', '700', '800'] })

export const metadata: Metadata = {
  title: 'KickTech AI — Home Service OS | AI-Powered Lead Generation & Revenue',
  description:
    'KickTech AI Home Service OS is the all-in-one AI revenue platform for roofing, HVAC, plumbing, and electrical companies. Generate more leads, convert visitors, automate communication, and grow with AI.',
  keywords: [
    'home service software',
    'roofing CRM',
    'HVAC lead generation',
    'AI estimate',
    'plumbing marketing',
    'ServiceTitan alternative',
    'contractor AI assistant',
  ],
  openGraph: {
    title: 'KickTech AI — Home Service OS',
    description:
      'The AI-powered revenue system for home service companies. More leads, higher conversion, automated growth.',
    type: 'website',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`light bg-background ${geistSans.variable} ${geistMono.variable} ${manrope.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
