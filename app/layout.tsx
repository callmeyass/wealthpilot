import type { Metadata } from 'next'
import './globals.css'
import { CurrencyProvider } from '@/contexts/CurrencyContext'
import Sidebar from '@/components/layout/Sidebar'
import Topbar from '@/components/layout/Topbar'

export const metadata: Metadata = {
  title: 'WealthPilot — Tableau de bord financier',
  description: 'Gérez votre patrimoine, vos revenus Airbnb, votre café et vos investissements en un seul endroit.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="flex h-screen overflow-hidden bg-wp-bg">
        <CurrencyProvider>
          {/* Sidebar fixe */}
          <Sidebar />

          {/* Zone principale */}
          <div className="flex flex-1 flex-col overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
          </div>
        </CurrencyProvider>
      </body>
    </html>
  )
}
