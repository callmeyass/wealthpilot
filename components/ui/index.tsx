// ─────────────────────────────────────────────────────────────────────────────
// Card
// ─────────────────────────────────────────────────────────────────────────────
import { ReactNode } from 'react'
import clsx from 'clsx'

export function Card({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={clsx('wp-card', className)}>
      {children}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// KPICard
// ─────────────────────────────────────────────────────────────────────────────
export function KPICard({
  title,
  value,
  delta,
  positive = true,
  icon,
  accentColor = '#22C55E',
}: {
  title: string
  value: string
  delta?: string
  positive?: boolean
  icon: string
  accentColor?: string
}) {
  return (
    <Card className="!p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-wp-muted">
            {title}
          </p>
          <p className="mb-1 text-xl font-bold tracking-tight text-slate-100">
            {value}
          </p>
          {delta && (
            <span
              className="text-[11px] font-semibold"
              style={{ color: positive ? '#22C55E' : '#F87171' }}
            >
              {positive ? '▲' : '▼'} {delta}
            </span>
          )}
        </div>
        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl text-base"
          style={{ background: `${accentColor}18` }}
        >
          {icon}
        </div>
      </div>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Badge
// ─────────────────────────────────────────────────────────────────────────────
export function Badge({ text, color }: { text: string; color: string }) {
  return (
    <span
      className="wp-badge"
      style={{
        background: `${color}22`,
        color,
      }}
    >
      {text}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SectionHeader
// ─────────────────────────────────────────────────────────────────────────────
export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: { label: string; onClick: () => void }
}) {
  return (
    <div className="mb-4 flex items-start justify-between">
      <div>
        <h2 className="text-sm font-bold text-slate-100">{title}</h2>
        {subtitle && (
          <p className="mt-0.5 text-[11px] text-wp-muted">{subtitle}</p>
        )}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="rounded-md border border-wp-border px-2 py-1 text-[10px] text-wp-muted transition-all hover:border-wp-accent hover:text-wp-accent"
          style={{ background: 'transparent' }}
        >
          {action.label}
        </button>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// HealthGauge
// ─────────────────────────────────────────────────────────────────────────────
export function HealthGauge({ score }: { score: number }) {
  const color =
    score >= 70 ? '#22C55E' : score >= 50 ? '#FBBF24' : '#F87171'
  const arcLen = Math.PI * 52
  const fill = (score / 100) * arcLen

  return (
    <div className="flex flex-col items-center py-2">
      <div className="relative overflow-hidden" style={{ width: 120, height: 65 }}>
        <svg
          viewBox="0 0 120 65"
          style={{ position: 'absolute', top: 0, left: 0, width: 120, height: 65 }}
        >
          {/* Track */}
          <path
            d="M 8 64 A 52 52 0 0 1 112 64"
            fill="none"
            stroke="#243350"
            strokeWidth="9"
            strokeLinecap="round"
          />
          {/* Fill */}
          <path
            d="M 8 64 A 52 52 0 0 1 112 64"
            fill="none"
            stroke={color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={`${fill} ${arcLen}`}
          />
        </svg>
        {/* Score label */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center"
        >
          <p className="m-0 text-2xl font-black leading-none" style={{ color }}>
            {score}
          </p>
          <p className="m-0 text-[9px] text-wp-muted">/ 100</p>
        </div>
      </div>
    </div>
  )
}
