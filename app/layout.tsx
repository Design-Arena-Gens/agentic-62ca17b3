import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ASTRO-LINK: Connecting Tomorrow, Today',
  description: 'Micro-satellite mission control and branding',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
