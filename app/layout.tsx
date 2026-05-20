import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { CurrencyProvider } from '@/context/CurrencyContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Alawset Limited — Premium Ebooks for Knowledge-Driven Professionals',
    template: '%s | Alawset Limited',
  },
  description:
    'Discover expertly written ebooks on business, finance, technology, marketing, and personal development. Alawset Limited — empowering you with knowledge that drives results.',
  keywords: ['ebooks', 'business books', 'finance ebooks', 'personal development', 'Alawset Limited'],
  authors: [{ name: 'Alawset Limited' }],
  creator: 'Alawset Limited',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'Alawset Limited',
    title: 'Alawset Limited — Premium Ebooks',
    description: 'Expertly written ebooks on business, finance, technology, and personal development.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="flex min-h-screen flex-col">
        <CurrencyProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  )
}
