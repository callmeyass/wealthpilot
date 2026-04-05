'use client'

import { useCurrency } from '@/contexts/CurrencyContext'
import { fmtC } from '@/lib/formatters'
import { airbnbData } from '@/lib/mock-data'
import { Card, KPICard, SectionHeader } from '@/components/ui'
import { BarChartWidget } from '@/components/charts'

function OccupancyRing({ pct }: { pct: number }) {
  const r = 50
  const circ = 2 * Math.PI * r
  const dashOffset = circ * (1 - pct / 100)

  return (
    <div className="relative flex items-center justify-center" style={{ width: 120, height: 120 }}>
      <svg viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)', width: 120, height: 120 }}>
        <circle cx={60} cy={60} r={r} fill="none" stroke="#243350" strokeWidth={9} />
        <circle
          cx={60} cy={60} r={r}
          fill="none"
          stroke="#22C55E"
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-2xl font-black leading-none text-wp-primary">{pct}%</p>
        <p className="text-[9px] text-wp-muted">Occupé</p>
      </div>
    </div>
  )
}

export default function AirbnbPage() {
  const { currency } = useCurrency()
  const { revenue, expenses, net, occupancy, avgNight, weekly, tips } = airbnbData

  return (
    <div className="p-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">
          ⌂ Airbnb — Performance locative
        </h1>
        <p className="mt-1 text-xs text-wp-muted">
          Décembre 2024 · Studio Plateau, Abidjan 🇨🇮
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        <KPICard title="Revenus bruts"      value={fmtC(revenue, currency)}    delta="34.2% vs Nov" positive icon="💵" accentColor="#22C55E" />
        <KPICard title="Charges"            value={fmtC(expenses, currency)}   delta="2.1% vs Nov"  positive={false} icon="📤" accentColor="#F87171" />
        <KPICard title="Cash flow net"      value={fmtC(net, currency)}        delta="40.8% vs Nov" positive icon="🏆" accentColor="#38BDF8" />
        <KPICard title="Taux d'occupation" value={`${occupancy}%`}             delta="12% vs Nov"   positive icon="🏠" accentColor="#22C55E" />
      </div>

      {/* Occupancy + Weekly Chart */}
      <div className="grid grid-cols-3 gap-3">
        {/* Occupancy card */}
        <Card className="flex flex-col items-center justify-center gap-4">
          <SectionHeader title="Taux d'occupation" />
          <OccupancyRing pct={occupancy} />
          <div className="text-center">
            <p className="text-xs text-wp-muted">22 nuits / 28 disponibles</p>
            <p className="mt-1 text-sm font-semibold text-slate-200">
              Nuit moy. : {fmtC(avgNight, currency)}
            </p>
          </div>

          {/* Tips */}
          <div className="w-full border-t border-wp-border pt-3 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-wp-muted">
              💡 Recommandations tarifaires
            </p>
            {tips.map((tip, i) => (
              <div
                key={i}
                className="rounded-lg px-3 py-2 text-[10px] leading-relaxed text-slate-300"
                style={{ background: 'rgba(251,191,36,0.08)', borderLeft: '2px solid #FBBF24' }}
              >
                {tip}
              </div>
            ))}
          </div>
        </Card>

        {/* Weekly revenue chart */}
        <Card className="col-span-2">
          <SectionHeader title="Revenus hebdomadaires" subtitle="Décembre 2024" />
          <BarChartWidget
            data={weekly}
            xKey="w"
            bars={[{ dataKey: 'r', color: '#38BDF8', name: 'Revenus' }]}
            currency={currency}
            height={220}
          />

          {/* Weekly detail table */}
          <div className="mt-4 border-t border-wp-border pt-4">
            <div className="grid grid-cols-4 gap-2">
              {weekly.map((wk) => (
                <div
                  key={wk.w}
                  className="rounded-xl p-3 text-center"
                  style={{ background: '#0E1929' }}
                >
                  <p className="text-[10px] text-wp-muted mb-1">{wk.w}</p>
                  <p className="text-sm font-bold text-wp-accent">{fmtC(wk.r, currency)}</p>
                  <p className="text-[10px] text-wp-dim mt-0.5">{wk.n} nuits</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
