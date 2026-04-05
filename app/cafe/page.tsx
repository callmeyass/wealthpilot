'use client'

import { useCurrency } from '@/contexts/CurrencyContext'
import { fmtC } from '@/lib/formatters'
import { cafeData } from '@/lib/mock-data'
import { Card, KPICard, SectionHeader } from '@/components/ui'
import { BarChartWidget, SimplePieChart } from '@/components/charts'

export default function CafePage() {
  const { currency } = useCurrency()

  const pieData = cafeData.expenses.map((e) => ({
    name: e.n,
    value: e.v,
    color: e.color,
  }))

  return (
    <div className="p-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">
          ☕ Café — Analyse P&amp;L
        </h1>
        <p className="mt-1 text-xs text-wp-muted">
          Décembre 2024 · Résultats mensuels
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        <KPICard
          title="Chiffre d'affaires"
          value={fmtC(cafeData.revenue, currency)}
          delta="5.2% vs Nov"
          positive
          icon="📈"
          accentColor="#22C55E"
        />
        <KPICard
          title="Charges totales"
          value={fmtC(cafeData.costs, currency)}
          delta="8.1% vs Nov ⚠"
          positive={false}
          icon="📉"
          accentColor="#F87171"
        />
        <KPICard
          title="Résultat net"
          value={fmtC(cafeData.profit, currency)}
          delta="0.8% vs Nov"
          positive
          icon="💰"
          accentColor="#38BDF8"
        />
        <KPICard
          title="Marge nette"
          value={`${cafeData.margin}%`}
          delta="3.2% vs Nov"
          positive={false}
          icon="%"
          accentColor="#FBBF24"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-5 gap-3">
        {/* Daily sales — takes 3 cols */}
        <Card className="col-span-3">
          <SectionHeader
            title="Ventes journalières cette semaine"
            subtitle="Chiffre d'affaires par jour"
          />
          <BarChartWidget
            data={cafeData.daily}
            xKey="d"
            bars={[{ dataKey: 's', color: '#22C55E', name: 'Ventes' }]}
            currency={currency}
            height={230}
          />
        </Card>

        {/* Expense breakdown — takes 2 cols */}
        <Card className="col-span-2">
          <SectionHeader
            title="Décomposition des charges"
            subtitle="Décembre 2024"
          />
          <SimplePieChart data={pieData} currency={currency} height={155} />

          {/* Legend */}
          <div className="mt-3 space-y-1.5">
            {cafeData.expenses.map((e) => (
              <div key={e.n} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="h-2 w-2 rounded-sm flex-shrink-0"
                    style={{ background: e.color }}
                  />
                  <span className="text-[11px] text-wp-muted">{e.n}</span>
                </div>
                <span className="text-[11px] font-semibold text-slate-200">
                  {fmtC(e.v, currency)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Alertes margin */}
      <Card>
        <SectionHeader title="Alertes de rentabilité" subtitle="Actions correctives recommandées" />
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              title: 'Marge en baisse de 3.2%',
              desc: 'Renégocier le contrat fournisseur café vert. Économie estimée : 8-12% sur les matières premières.',
              color: '#F87171',
              icon: '⚠',
            },
            {
              title: 'Personnel = 39% des charges',
              desc: 'Ratio conforme au secteur. Optimiser les plannings le lundi (jour le moins performant).',
              color: '#FBBF24',
              icon: '💡',
            },
          ].map((alert) => (
            <div
              key={alert.title}
              className="rounded-xl p-4"
              style={{
                background: `${alert.color}09`,
                borderLeft: `3px solid ${alert.color}`,
              }}
            >
              <div className="mb-1 flex items-center gap-2">
                <span style={{ color: alert.color }}>{alert.icon}</span>
                <p className="text-xs font-bold" style={{ color: alert.color }}>
                  {alert.title}
                </p>
              </div>
              <p className="text-[11px] leading-relaxed text-wp-muted">{alert.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
