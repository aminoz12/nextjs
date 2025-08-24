import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MadinTouch - Site Libertin n°1 en France',
  description: 'Des Milliers de Rencontres Coquines Sécurisées. La plateforme de rencontre libertine la plus sécurisée pour couples libertins, femmes seules et hommes respectueux.',
  keywords: 'rencontre libertine, échangisme, candaulisme, mélangisme, triolisme, BDSM',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
