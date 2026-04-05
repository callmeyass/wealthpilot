'use client'

import { useCurrency } from '@/contexts/CurrencyContext'
import { fmtC } from '@/lib/formatters'
import { (cashFlowMonthly as any[]), cashFlowProjection } from '@/lib/mock-data'
import { Card, KPICard, SectionHeader } from '@/components/ui'
import { BarChartWidget, AreaChartWidget } from '@/components/charts'

const SUMMARY = [
  { label: 'Entrées totales',  value: 11_200, positive: true  },
  { label: 'Sorties totales',  value: 6_800,  positive: false },
  { label: 'Cash flow net',    value: 4_400,  positive: true  },
  { label: 'Solde ouverture',  value: 23_900, positive: true  },
  { label: 'Solde clôture',    value: 28_300, positive: true  },
]

export default function CashFlowPage() {
  const { currency } = useCurrency()

  return (
    <div className="p-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">Cash Flow</h1>
        <p className="mt-1 text-xs text-wp-muted">
          Décembre 2024 · Flux &amp; Projection 30 jours
        </p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-5 gap-3">
        {SUMMARY.map((s) => (
          <Card key={s.label} className="!p-4">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-wp-muted">
              {s.label}
            </p>
            <p
              className="text-lg font-bold"
              style={{ color: s.positive ? '#22C55E' : '#F87171' }}
            >
              {fmtC(s.value, currency)}
            </p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <SectionHeader title="Entrées vs Sorties" subtitle="6 derniers mois" />
          <BarChartWidget
            data={cashFlowMonthly as Record<string, string | number>[]}
            bars={[
              { dataKey: 'i', color: '#22C55E', name: 'Entrées' },
              { dataKey: 'o', color: '#F87171', name: 'Sorties' },
            ]}
            currency={currency}
            height={230}
          />
        </Card>

        <Card>
          <SectionHeader
            title="Projection 30 jours"
            subtitle="Basée sur les tendances actuelles"
          />
          <AreaChartWidget
            data={cashFlowProjection}
            dataKey="b"
            xKey="d"
            color="#38BDF8"
            currency={currency}
            gradientId="projGrad"
            name="Solde"
            height={230}
          />
        </Card>
      </div>
    </div>
  )
}
