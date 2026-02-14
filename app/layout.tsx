import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '💖 Veux-tu être ma Valentine ?',
  description: 'Une question spéciale pour toi...',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}