import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ryforest.com'),
  title: {
    default: 'RY Forest — Servicios forestales y jardinería en Girona',
    template: '%s | RY Forest',
  },
  description:
    'Empresa de servicios forestales y jardinería en Girona: desbroce, tala, poda en altura, franja de prevención de incendios y mantenimiento de jardines en toda la provincia de Girona.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  )
}
