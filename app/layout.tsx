import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: 'LumiDental | Professional Dental Care',
  description: 'Experience world-class dental care with our team of expert dentists. Book appointments, track your treatment, and achieve your perfect smile.',
  keywords: ['dental clinic', 'dentist', 'teeth whitening', 'dental implants', 'orthodontics', 'dental care'],
  authors: [{ name: 'LumiDental' }],
  openGraph: {
    title: 'LumiDental | Professional Dental Care',
    description: 'Experience world-class dental care with our team of expert dentists.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563EB',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
