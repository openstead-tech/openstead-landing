import '@code-hike/mdx/styles.css'
import 'config/code-hike.css'
import '../styles/globals.css'
import '../pages/launch-week/launchWeek.css'

import { inter, manrope, sourceCodePro } from '~/lib/fonts'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'

import Providers from './providers'
import { APP_NAME, DEFAULT_META_DESCRIPTION } from '@/lib/constants'

const site_title = `${APP_NAME} | The managed platform for builders`

export const metadata: Metadata = {
  title: site_title,
  description: DEFAULT_META_DESCRIPTION,
  icons: {
    icon: '/favicon/favicon.svg?v=2',
    shortcut: '/favicon/favicon.ico?v=2',
    apple: '/favicon/apple-icon-180x180.png?v=2',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    url: 'https://openstead.tech/',
    siteName: 'Openstead',
    images: [
      {
        url: 'https://openstead.tech/brand-assets/openstead-mark.svg',
        width: 800,
        height: 600,
        alt: 'Openstead',
      },
    ],
  },
  twitter: {
    creator: '@openstead',
    site: '@openstead',
    card: 'summary_large_image',
  },
}

export const viewport: Viewport = {
  initialScale: 1,
  width: 'device-width',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} ${sourceCodePro.variable}`}
    >
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-4HWHQX27MP" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments)} gtag('js', new Date()); gtag('config', 'G-4HWHQX27MP');`}
        </Script>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
