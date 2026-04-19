import './globals.css'
import { ClientLayout } from '@/components'
import { Poppins, Noto_Sans_Arabic } from 'next/font/google'
import { ReactNode } from 'react'

// Optimize fonts
const outfit = Poppins({ subsets: ['latin'], variable: '--font-outfit', weight: ['400', '500', '600', '700'] })
const cairo = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-cairo',
  weight: ['400', '500', '600', '700'],
})

export const metadata = {
  title: 'InstaShield - Secure. Smart. Instant.',
  description: 'Instant payments, real-time fraud protection, and smart budgeting.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${cairo.variable}`}>
      <head>
        {/* Using CDN for FontAwesome to maintain exact icon classes from your code */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}