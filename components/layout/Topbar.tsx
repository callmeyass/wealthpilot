'use client'

import { useCurrency } from '@/contexts/CurrencyContext'
import { Currency } from '@/lib/types'

const CURRENCIES: Currency[] = ['USD', 'XOF', 'NGN', 'KES', 'GHS']

export default function Topbar() {
  const { currency, setCurrency } = useCurrency()

  return (
    <header
      className="flex flex-shrink-0 items-center justify-between border-b border-wp-border px-6 py-2"
      style={{ background: 'var(--wp-sidebar)' }}
    >
      {/* Live indicator */}
      <div className="flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-wp-primary" />
        <span className="text-[11px] font-medium text-wp-muted">
          En direct · Synchro il y a 2 min · Abidjan, CI 🇨🇮
        </span>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Currency switcher */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-wp-dim">
            Devise :
          </span>
          <div className="flex gap-1">
            {CURRENCIES.map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className="rounded px-1.5 py-0.5 text-[10px] font-bold border transition-all"
                style={{
                  borderColor: currency === c ? '#38BDF8' : '#243350',
                  background: currency === c ? 'rgba(56,189,248,0.15)' : 'transparent',
                  color: currency === c ? '#38BDF8' : '#3D5470',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-4 w-px bg-wp-border" />

        {/* Alerts */}
        <div
          className="rounded px-2 py-1 text-[10px] font-bold"
          style={{ background: 'rgba(248,113,113,0.12)', color: '#F87171' }}
        >
          ⚠ 2 alertes critiques
        </div>
      </div>
    </header>
  )
}
