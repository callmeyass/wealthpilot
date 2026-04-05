'use client'

import {
  AreaChart, Area,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Currency } from '@/lib/types'
import { fmtC } from '@/lib/formatters'

// ── Tooltip partagé ──────────────────────────────────────────────────────────
function CustomTooltip({
  active, payload, label,
  formatter,
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
  formatter?: (v: number) => string
}) {
  if (!active || !payload?.length) return null
  return (
    <div
      className="rounded-xl border px-3 py-2 text-xs"
      style={{ background: '#0A1424', borderColor: '#243350' }}
    >
      {label && (
        <p className="mb-1 text-[10px] text-wp-muted">{label}</p>
      )}
      {payload.map((p, i) => (
        <p key={i} className="font-semibold" style={{ color: p.color || '#F1F5F9' }}>
          {p.name}: {formatter ? formatter(p.value) : p.value}
        </p>
      ))}
    </div>
  )
}

const GRID_COLOR = '#243350'
const TICK = { fill: '#7A90A8', fontSize: 10 }

// ── AreaChartWidget ──────────────────────────────────────────────────────────
export function AreaChartWidget({
  data,
  dataKey,
  xKey = 'm',
  color,
  currency,
  height = 220,
  name = 'Valeur',
  gradientId,
}: {
  data: Record<string, number | string>[]
  dataKey: string
  xKey?: string
  color: string
  currency: Currency
  height?: number
  name?: string
  gradientId: string
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.35} />
            <stop offset="95%" stopColor={color} stopOpacity={0}    />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
        <XAxis dataKey={xKey} tick={TICK} axisLine={false} tickLine={false} />
        <YAxis
          tick={TICK}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => fmtC(v, currency)}
          width={55}
        />
        <Tooltip
          content={
            <CustomTooltip formatter={(v) => fmtC(v, currency)} />
          }
        />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          name={name}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

// ── BarChartWidget ───────────────────────────────────────────────────────────
export function BarChartWidget({
  data,
  bars,
  xKey = 'm',
  currency,
  height = 220,
}: {
  data: Record<string, number | string>[]
  bars: { dataKey: string; color: string; name: string }[]
  xKey?: string
  currency: Currency
  height?: number
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barGap={3}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
        <XAxis dataKey={xKey} tick={TICK} axisLine={false} tickLine={false} />
        <YAxis
          tick={TICK}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => fmtC(v, currency)}
          width={55}
        />
        <Tooltip
          content={<CustomTooltip formatter={(v) => fmtC(v, currency)} />}
        />
        {bars.map((b) => (
          <Bar
            key={b.dataKey}
            dataKey={b.dataKey}
            fill={b.color}
            radius={[4, 4, 0, 0]}
            name={b.name}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}

// ── SimplePieChart ───────────────────────────────────────────────────────────
export function SimplePieChart({
  data,
  height = 160,
  currency,
}: {
  data: { name: string; value: number; color: string }[]
  height?: number
  currency: Currency
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={44}
          outerRadius={68}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          content={<CustomTooltip formatter={(v) => fmtC(v, currency)} />}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
