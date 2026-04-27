import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Boostly — We Build Websites That Grow Your Business',
  description: 'Premium web agency crafting high-performance websites and digital experiences that drive real business growth.',
  keywords: ['web agency', 'website design', 'web development', 'digital growth', 'business websites'],
  openGraph: {
    title: 'Boostly — We Build Websites That Grow Your Business',
    description: 'Premium web agency crafting high-performance websites and digital experiences that drive real business growth.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
