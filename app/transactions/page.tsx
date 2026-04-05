'use client'

import { useState } from 'react'
import { Upload, Plus } from 'lucide-react'
import { useCurrency } from '@/contexts/CurrencyContext'
import { fmtC } from '@/lib/formatters'
import { transactions } from '@/lib/mock-data'
import { Transaction } from '@/lib/types'
import { Card, Badge, SectionHeader } from '@/components/ui'

type EntityFilter = 'Tout' | 'Personnel' | 'Café' | 'Airbnb'

const ENTITY_COLORS: Record<string, string> = {
  Personnel: '#38BDF8',
  Café:      '#FBBF24',
  Airbnb:    '#22C55E',
}

const METHOD_COLORS: Record<string, string> = {
  'M-Pesa':        '#22C55E',
  'Orange Money':  '#FB923C',
  'Wave':          '#38BDF8',
  'Virement':      '#A78BFA',
  'Espèces':       '#7A90A8',
}

const CAT_COLORS: Record<string, string> = {
  'Revenu freelance':   '#22C55E',
  'Revenu locatif':     '#22C55E',
  'CA Café':            '#22C55E',
  'Investissement':     '#38BDF8',
  'Charges salariales': '#F87171',
  'Charges fixes':      '#F87171',
  'Charges':            '#F87171',
  'Maintenance':        '#FBBF24',
  'Opérations':         '#7A90A8',
  'Perso.':             '#A78BFA',
}

const FILTERS: EntityFilter[] = ['Tout', 'Personnel', 'Café', 'Airbnb']

export default function TransactionsPage() {
  const { currency } = useCurrency()
  const [filter, setFilter] = useState<EntityFilter>('Tout')

  const filtered: Transaction[] =
    filter === 'Tout' ? transactions : transactions.filter((t) => t.entity === filter)

  const totalIn  = filtered.filter((t) => t.amount > 0).reduce((a, t) => a + t.amount, 0)
  const totalOut = filtered.filter((t) => t.amount < 0).reduce((a, t) => a + Math.abs(t.amount), 0)

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-100">Transactions</h1>
          <p className="mt-1 text-xs text-wp-muted">
            Décembre 2024 · Tous comptes incl. Mobile Money
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="flex items-center gap-1.5 rounded-lg border border-wp-border px-3 py-1.5 text-xs text-wp-muted transition-all hover:border-wp-accent hover:text-wp-accent"
            style={{ background: 'transparent' }}
          >
            <Upload size={13} /> Import CSV
          </button>
          <button
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-wp-bg transition-all hover:opacity-90"
            style={{ background: '#22C55E' }}
          >
            <Plus size={13} /> Nouvelle
          </button>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="!p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-wp-muted mb-1">
            Entrées ({filter === 'Tout' ? 'tous' : filter})
          </p>
          <p className="text-lg font-bold text-wp-primary">{fmtC(totalIn, currency)}</p>
        </Card>
        <Card className="!p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-wp-muted mb-1">
            Sorties ({filter === 'Tout' ? 'tous' : filter})
          </p>
          <p className="text-lg font-bold text-wp-danger">{fmtC(totalOut, currency)}</p>
        </Card>
        <Card className="!p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-wp-muted mb-1">
            Net ({filter === 'Tout' ? 'tous' : filter})
          </p>
          <p
            className="text-lg font-bold"
            style={{ color: totalIn - totalOut >= 0 ? '#22C55E' : '#F87171' }}
          >
            {fmtC(totalIn - totalOut, currency)}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="rounded-lg border px-3 py-1 text-xs font-semibold transition-all"
            style={{
              borderColor: filter === f ? '#22C55E' : '#243350',
              background:  filter === f ? 'rgba(34,197,94,0.12)' : 'transparent',
              color:        filter === f ? '#22C55E' : '#7A90A8',
            }}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-[11px] text-wp-dim self-center">
          {filtered.length} transactions
        </span>
      </div>

      {/* Table */}
      <Card className="!p-0 overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-wp-border">
              {['Date', 'Libellé', 'Catégorie', 'Via', 'Compte', 'Montant'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-wp-dim"
                  style={{ textAlign: h === 'Montant' ? 'right' : 'left' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr
                key={t.id}
                className="border-b border-wp-border border-opacity-20 transition-colors hover:bg-white/[0.03]"
                style={{
                  borderBottom: i < filtered.length - 1 ? `1px solid rgba(36,51,80,0.6)` : 'none',
                }}
              >
                <td className="px-4 py-3 text-[11px] text-wp-muted whitespace-nowrap">
                  {t.date}
                </td>
                <td className="px-4 py-3 text-[12px] font-medium text-slate-200">
                  {t.label}
                </td>
                <td className="px-4 py-3">
                  <Badge text={t.category} color={CAT_COLORS[t.category] ?? '#7A90A8'} />
                </td>
                <td className="px-4 py-3">
                  <Badge text={t.via} color={METHOD_COLORS[t.via] ?? '#7A90A8'} />
                </td>
                <td className="px-4 py-3">
                  <Badge text={t.entity} color={ENTITY_COLORS[t.entity] ?? '#7A90A8'} />
                </td>
                <td
                  className="px-4 py-3 text-right text-[12px] font-bold whitespace-nowrap"
                  style={{ color: t.amount > 0 ? '#22C55E' : '#F87171' }}
                >
                  {t.amount > 0 ? '+' : ''}
                  {fmtC(t.amount, currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
