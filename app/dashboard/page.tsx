'use client'

import { useCurrency } from '@/contexts/CurrencyContext'
import { fmtC, pctOf } from '@/lib/formatters'
import {
  NET_WORTH, CASH_AVAILABLE, MONTHLY_CASH_FLOW, PORTFOLIO_VALUE,
  netWorthHistory, cashFlowMonthly,
  mobileMoneyAccounts, goals, healthScore, healthComponents,
} from '@/lib/mock-data'
import { Card, KPICard, SectionHeader, HealthGauge } from '@/components/ui'
import { AreaChartWidget, BarChartWidget } from '@/components/charts'

const INSIGHTS = [
  {
    text: 'Trésorerie sous seuil critique dans ~12 jours si la tendance actuelle se maintient',
    color: '#F87171', icon: '⚠', cta: 'Voir le plan',
  },
  {
    text: 'Airbnb Sem.3 sous-performante — Baisser de 15% · Gain estimé supplémentaire significatif',
    color: '#FBBF24', icon: '💡', cta: 'Appliquer',
  },
  {
    text: 'Fonds Mobile Money dormants sur 3 comptes — les faire travailler immédiatement',
    color: '#38BDF8', icon: '📲', cta: 'Investir',
  },
  {
    text: 'Marge café -3.2% ce mois — Renégocier le contrat fournisseur café vert en priorité',
    color: '#22C55E', icon: '☕', cta: 'Analyser',
  },
]

export default function DashboardPage() {
  const { currency } = useCurrency()

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">
          Vue d&apos;ensemble patrimoniale
        </h1>
        <p className="mt-1 text-xs text-wp-muted">
          Décembre 2024 · Entrepreneur multi-revenus · Abidjan, Côte d&apos;Ivoire 🇨🇮
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-3">
        <KPICard title="Patrimoine net"     value={fmtC(NET_WORTH, currency)}         delta="8.4% cette année"         positive icon="◈" accentColor="#22C55E" />
        <KPICard title="Cash disponible"    value={fmtC(CASH_AVAILABLE, currency)}    delta="5.1% vs mois dernier"    positive={false} icon="💳" accentColor="#FBBF24" />
        <KPICard title="Cash flow mensuel"  value={fmtC(MONTHLY_CASH_FLOW, currency)} delta="12.3% vs mois dernier"   positive icon="↗" accentColor="#38BDF8" />
        <KPICard title="Portefeuille investi" value={fmtC(PORTFOLIO_VALUE, currency)} delta="6.0% ce mois"            positive icon="▲" accentColor="#A78BFA" />
      </div>

      {/* Health Score + Net Worth Chart */}
      <div className="grid grid-cols-3 gap-3">
        {/* Health Score */}
        <Card>
          <SectionHeader title="Score Santé Financière" subtitle="Mis à jour aujourd'hui" />
          <HealthGauge score={healthScore} />
          <div className="mt-4 space-y-2.5">
            {healthComponents.map((c) => (
              <div key={c.label}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10px] text-wp-muted">{c.label}</span>
                  <span className="text-[10px] font-bold" style={{ color: c.color }}>
                    {c.score}/100
                  </span>
                </div>
                <div className="h-1 rounded-full" style={{ background: '#243350' }}>
                  <div
                    className="h-1 rounded-full transition-all"
                    style={{ width: `${c.score}%`, background: c.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Net Worth Chart */}
        <Card className="col-span-2">
          <SectionHeader title="Évolution du Patrimoine" subtitle="12 mois · toutes sources confondues" />
          <AreaChartWidget
            data={netWorthHistory}
            dataKey="v"
            color="#22C55E"
            currency={currency}
            gradientId="nwGrad"
            name="Patrimoine"
            height={220}
          />
        </Card>
      </div>

      {/* Mobile Money */}
      <div>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-wp-muted">
          📲 Mobile Money Africa
        </p>
        <div className="grid grid-cols-3 gap-3">
          {mobileMoneyAccounts.map((mm) => (
            <Card key={mm.name} className="flex items-center gap-3 !p-4">
              <div
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-sm font-black"
                style={{ background: `${mm.color}18`, color: mm.color }}
              >
                {mm.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <p className="text-xs font-semibold text-slate-100">{mm.name}</p>
                  <span className="text-xs">{mm.flag}</span>
                </div>
                <p className="text-base font-bold" style={{ color: mm.color }}>
                  {fmtC(mm.balance, currency)}
                </p>
                <p className="text-[10px] text-wp-dim">{mm.lastSync}</p>
              </div>
              <span
                className="text-[10px] font-bold flex-shrink-0"
                style={{ color: mm.trend.startsWith('+') ? '#22C55E' : '#F87171' }}
              >
                {mm.trend}
              </span>
            </Card>
          ))}
        </div>
      </div>

      {/* Goals + Cash Flow */}
      <div className="grid grid-cols-2 gap-3">
        {/* Goals */}
        <Card>
          <SectionHeader title="Objectifs financiers" subtitle="Suivi en temps réel" />
          <div className="space-y-4">
            {goals.map((g) => {
              const p = pctOf(g.current, g.target)
              return (
                <div key={g.label}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">{g.icon}</span>
                      <span className="text-xs font-medium text-slate-100">{g.label}</span>
                    </div>
                    <span className="text-xs font-bold" style={{ color: g.color }}>
                      {p}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: '#243350' }}>
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: `${p}%`, background: g.color }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between">
                    <span className="text-[10px] text-wp-dim">{fmtC(g.current, currency)}</span>
                    <span className="text-[10px] text-wp-dim">Obj: {fmtC(g.target, currency)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Cash Flow Chart */}
        <Card>
          <SectionHeader title="Cash Flow mensuel" subtitle="Entrées vs Sorties" />
          <BarChartWidget
            data={cashFlowMonthly}
            bars={[
              { dataKey: 'i', color: '#22C55E', name: 'Entrées' },
              { dataKey: 'o', color: '#F87171', name: 'Sorties' },
            ]}
            currency={currency}
            height={200}
          />
        </Card>
      </div>

      {/* AI Insights */}
      <Card>
        <SectionHeader
          title="Recommandations IA"
          subtitle="Actions prioritaires · Personnalisées pour votre profil"
        />
        <div className="space-y-2">
          {INSIGHTS.map((ins, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg px-4 py-3"
              style={{
                background: `${ins.color}09`,
                borderLeft: `3px solid ${ins.color}`,
              }}
            >
              <span className="flex-shrink-0 text-sm" style={{ color: ins.color }}>
                {ins.icon}
              </span>
              <p className="flex-1 text-xs leading-relaxed text-slate-200">
                {ins.text}
              </p>
              <button
                className="flex-shrink-0 rounded-lg border px-2.5 py-1 text-[10px] font-bold transition-all hover:opacity-80"
                style={{
                  borderColor: `${ins.color}50`,
                  background: `${ins.color}15`,
                  color: ins.color,
                }}
              >
                {ins.cta}
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
