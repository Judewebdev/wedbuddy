import type { Metadata } from 'next'
import { Syne, Outfit } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'WedBuddy — Nigeria\'s Smartest Wedding Budget Tool',
  description:
    'Plan your Nigerian wedding with full confidence. Get an itemised budget by guest count, ceremony type, and every line item — before you spend a single naira.',
  keywords: ['Nigerian wedding', 'wedding budget', 'Nigeria wedding planner', 'naija wedding cost', 'wedding calculator Nigeria'],
  openGraph: {
    title: 'WedBuddy — Nigeria\'s Smartest Wedding Budget Tool',
    description: 'Know every number before you spend a single naira.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  )
}
