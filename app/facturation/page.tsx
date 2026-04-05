'use client'

import { useState } from 'react'
import { Plus, Send, Download } from 'lucide-react'
import { useCurrency } from '@/contexts/CurrencyContext'
import { fmtC } from '@/lib/formatters'
import { invoices } from '@/lib/mock-data'
import { Invoice } from '@/lib/types'
import { Card, Badge, SectionHeader } from '@/components/ui'

type StatusFilter = 'Toutes' | 'Payée' | 'En attente' | 'En retard'

const STATUS_COLORS: Record<string, string> = {
  'Payée':       '#22C55E',
  'En attente':  '#FBBF24',
  'En retard':   '#F87171',
}

const STATUS_FILTERS: StatusFilter[] = ['Toutes', 'Payée', 'En attente', 'En retard']

export default function FacturationPage() {
  const { currency } = useCurrency()
  const [filter, setFilter] = useState<StatusFilter>('Toutes')

  const filtered: Invoice[] =
    filter === 'Toutes' ? invoices : invoices.filter((inv) => inv.status === filter)

  const total   = invoices.reduce((a, inv) => a + inv.amount, 0)
  const paid    = invoices.filter((inv) => inv.status === 'Payée').reduce((a, inv) => a + inv.amount, 0)
  const pending = invoices.filter((inv) => inv.status === 'En attente').reduce((a, inv) => a + inv.amount, 0)
  const late    = invoices.filter((inv) => inv.status === 'En retard').reduce((a, inv) => a + inv.amount, 0)

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-100">
            Facturation freelance
          </h1>
          <p className="mt-1 text-xs text-wp-muted">
            Décembre 2024 · Clients pan-africains
          </p>
        </div>
        <button
          className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-wp-bg transition-all hover:opacity-90"
          style={{ background: '#22C55E' }}
        >
          <Plus size={14} /> Nouvelle facture
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total facturé',   value: total,   color: '#F1F5F9' },
          { label: 'Encaissé',        value: paid,    color: '#22C55E' },
          { label: 'En attente',      value: pending, color: '#FBBF24' },
          { label: 'En retard ⚠',     value: late,    color: '#F87171' },
        ].map((s) => (
          <Card key={s.label} className="!p-4">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-wp-muted">
              {s.label}
            </p>
            <p className="text-lg font-bold" style={{ color: s.color }}>
              {fmtC(s.value, currency)}
            </p>
            <p className="mt-0.5 text-[10px] text-wp-dim">
              {invoices.filter((inv) => {
                if (s.label === 'Total facturé') return true
                if (s.label === 'Encaissé')      return inv.status === 'Payée'
                if (s.label === 'En attente')    return inv.status === 'En attente'
                if (s.label.startsWith('En retard')) return inv.status === 'En retard'
                return false
              }).length} facture(s)
            </p>
          </Card>
        ))}
      </div>

      {/* Collection rate visual */}
      <Card>
        <SectionHeader title="Taux de recouvrement" subtitle="Encaissé vs total facturé" />
        <div className="flex items-center gap-4">
          <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ background: '#243350' }}>
            <div
              className="h-3 rounded-full transition-all"
              style={{
                width: `${Math.round((paid / total) * 100)}%`,
                background: 'linear-gradient(90deg, #22C55E, #38BDF8)',
              }}
            />
          </div>
          <span className="text-sm font-bold text-wp-primary flex-shrink-0">
            {Math.round((paid / total) * 100)}%
          </span>
        </div>
        <div className="mt-3 flex gap-6">
          {[
            { label: 'Payé',       pct: Math.round((paid / total) * 100),    color: '#22C55E' },
            { label: 'En attente', pct: Math.round((pending / total) * 100), color: '#FBBF24' },
            { label: 'En retard',  pct: Math.round((late / total) * 100),    color: '#F87171' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full" style={{ background: item.color }} />
              <span className="text-[11px] text-wp-muted">
                {item.label} <span className="font-bold" style={{ color: item.color }}>{item.pct}%</span>
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Filters */}
      <div className="flex gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="rounded-lg border px-3 py-1 text-xs font-semibold transition-all"
            style={{
              borderColor: filter === f ? STATUS_COLORS[f] ?? '#22C55E' : '#243350',
              background:  filter === f ? `${STATUS_COLORS[f] ?? '#22C55E'}18` : 'transparent',
              color:        filter === f ? STATUS_COLORS[f] ?? '#22C55E' : '#7A90A8',
            }}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-[11px] text-wp-dim self-center">
          {filtered.length} facture(s) · {fmtC(filtered.reduce((a, i) => a + i.amount, 0), currency)}
        </span>
      </div>

      {/* Invoice table */}
      <Card className="!p-0 overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-wp-border">
              {['Réf.', 'Client', 'Service', 'Émise', 'Échéance', 'Montant', 'Statut', ''].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-wp-dim"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv, i) => (
              <tr
                key={inv.id}
                className="transition-colors hover:bg-white/[0.03]"
                style={{
                  borderBottom: i < filtered.length - 1 ? '1px solid rgba(36,51,80,0.6)' : 'none',
                }}
              >
                <td className="px-4 py-3 text-[11px] font-bold text-wp-accent">
                  {inv.id}
                </td>
                <td className="px-4 py-3 text-[12px] font-medium text-slate-200">
                  {inv.client}
                </td>
                <td className="px-4 py-3 text-[11px] text-wp-muted">
                  {inv.service}
                </td>
                <td className="px-4 py-3 text-[11px] text-wp-muted whitespace-nowrap">
                  {inv.issued}
                </td>
                <td
                  className="px-4 py-3 text-[11px] whitespace-nowrap"
                  style={{
                    color:      inv.status === 'En retard' ? '#F87171' : '#7A90A8',
                    fontWeight: inv.status === 'En retard' ? 700 : 400,
                  }}
                >
                  {inv.due}
                </td>
                <td className="px-4 py-3 text-[12px] font-bold text-slate-100 whitespace-nowrap">
                  {fmtC(inv.amount, currency)}
                </td>
                <td className="px-4 py-3">
                  <Badge text={inv.status} color={STATUS_COLORS[inv.status]} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5">
                    <button
                      title="Envoyer rappel"
                      className="rounded p-1 text-wp-dim transition-all hover:text-wp-accent"
                      style={{ background: 'transparent', border: 'none' }}
                    >
                      <Send size={13} />
                    </button>
                    <button
                      title="Télécharger PDF"
                      className="rounded p-1 text-wp-dim transition-all hover:text-wp-primary"
                      style={{ background: 'transparent', border: 'none' }}
                    >
                      <Download size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Late invoice alert */}
      {late > 0 && (
        <div
          className="flex items-center gap-3 rounded-xl px-5 py-4"
          style={{ background: 'rgba(248,113,113,0.08)', borderLeft: '3px solid #F87171' }}
        >
          <span className="text-wp-danger text-sm">⚠</span>
          <p className="text-xs text-slate-200 leading-relaxed">
            <span className="font-bold text-wp-danger">{fmtC(late, currency)}</span> de factures
            en retard. Envoyer un rappel automatique à{' '}
            <span className="font-semibold text-slate-100">Techpay Lagos</span> ?
          </p>
          <button
            className="ml-auto flex-shrink-0 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-all hover:opacity-80"
            style={{
              borderColor: 'rgba(248,113,113,0.4)',
              background:  'rgba(248,113,113,0.12)',
              color:        '#F87171',
            }}
          >
            Envoyer rappel
          </button>
        </div>
      )}
    </div>
  )
}
