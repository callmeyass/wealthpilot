'use client'

import { useCurrency } from '@/contexts/CurrencyContext'
import { fmtC, fmtPct } from '@/lib/formatters'
import { investments, portfolioHistory, PORTFOLIO_VALUE } from '@/lib/mock-data'
import { Card, KPICard, SectionHeader } from '@/components/ui'
import { AreaChartWidget } from '@/components/charts'

export default function InvestmentsPage() {
  const { currency } = useCurrency()

  const totalGain = 2_420
  const best  = investments.reduce((a, b) => (a.returnPct > b.returnPct ? a : b))
  const worst = investments.reduce((a, b) => (a.returnPct < b.returnPct ? a : b))

  return (
    <div className="p-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">
          Investissements
        </h1>
        <p className="mt-1 text-xs text-wp-muted">
          Décembre 2024 · Portefeuille multi-marchés africains 🌍
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        <KPICard title="Valeur totale"    value={fmtC(PORTFOLIO_VALUE, currency)} delta="6.0% ce mois"  positive icon="◈" accentColor="#22C55E" />
        <KPICard title="Plus-value"       value={`+${fmtC(totalGain, currency)}`} delta="+6.0% YTD"     positive icon="▲" accentColor="#38BDF8" />
        <KPICard title="Meilleure perf."  value={`${best.symbol} ${fmtPct(best.returnPct)}`}  delta="vs benchmark" positive icon="🏆" accentColor="#22C55E" />
        <KPICard title="Pire perf."       value={`${worst.symbol} ${fmtPct(worst.returnPct)}`} delta="vs benchmark" positive={false} icon="⚠" accentColor="#F87171" />
      </div>

      {/* Portfolio chart + Holdings */}
      <div className="grid grid-cols-3 gap-3">
        {/* Portfolio history chart */}
        <Card className="col-span-2">
          <SectionHeader title="Évolution du portefeuille" subtitle="6 mois · toutes positions" />
          <AreaChartWidget
            data={portfolioHistory}
            dataKey="v"
            color="#A78BFA"
            currency={currency}
            gradientId="portGrad"
            name="Portefeuille"
            height={230}
          />
        </Card>

        {/* Holdings list */}
        <Card>
          <SectionHeader title="Positions" subtitle={`${investments.length} actifs`} />
          <div className="space-y-2">
            {investments.map((inv) => (
              <div
                key={inv.symbol}
                className="flex items-center justify-between rounded-xl px-3 py-2.5"
                style={{ background: '#0E1929' }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-[9px] font-black"
                    style={{ background: `${inv.color}18`, color: inv.color }}
                  >
                    {inv.symbol}
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-slate-100">{inv.name}</p>
                    <p className="text-[10px] text-wp-muted">{inv.allocation}% alloc.</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[12px] font-bold text-slate-100">
                    {fmtC(inv.value, currency)}
                  </p>
                  <p
                    className="text-[11px] font-bold"
                    style={{ color: inv.returnPct > 0 ? '#22C55E' : '#F87171' }}
                  >
                    {fmtPct(inv.returnPct)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Allocation bar */}
          <div className="mt-4 border-t border-wp-border pt-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-wp-muted">
              Allocation
            </p>
            <div className="flex h-2 w-full overflow-hidden rounded-full">
              {investments.map((inv) => (
                <div
                  key={inv.symbol}
                  style={{ width: `${inv.allocation}%`, background: inv.color }}
                />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {investments.map((inv) => (
                <div key={inv.symbol} className="flex items-center gap-1">
                  <div className="h-1.5 w-1.5 rounded-full" style={{ background: inv.color }} />
                  <span className="text-[10px] text-wp-muted">{inv.symbol} {inv.allocation}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
