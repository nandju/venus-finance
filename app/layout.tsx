import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
// import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const roboto = Roboto({ 
  weight: ['400', '500', '700'],
  subsets: ["latin"],
  variable: '--font-roboto'
})

export const metadata: Metadata = {
  title: 'Plateforme d\'authentification',
  description: 'Épargnez ensemble, grandissez ensemble',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={roboto.variable}>
      <body className={`font-sans antialiased dark`}>
        {children}
        {/* <Analytics /> */}
      </body>
    </html>
  )
}
