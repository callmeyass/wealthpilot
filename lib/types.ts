// ── Currency ──────────────────────────────────────────────────────────────
export type Currency = 'USD' | 'XOF' | 'NGN' | 'KES' | 'GHS'

export const RATES: Record<Currency, number> = {
  USD: 1,
  XOF: 605,
  NGN: 1540,
  KES: 130,
  GHS: 15.8,
}

export const SYMBOLS: Record<Currency, string> = {
  USD: '$',
  XOF: 'XOF ',
  NGN: '₦',
  KES: 'KSh ',
  GHS: 'GH₵ ',
}

// ── Data Models ───────────────────────────────────────────────────────────
export interface Account {
  id: string
  name: string
  balance: number
  type: 'personal' | 'business' | 'airbnb' | 'mobile_money'
  provider?: string
  country?: string
  flag?: string
  color?: string
}

export interface Transaction {
  id: number
  date: string
  label: string
  category: string
  amount: number
  entity: 'Personnel' | 'Café' | 'Airbnb'
  via: 'M-Pesa' | 'Orange Money' | 'Wave' | 'Virement' | 'Espèces'
}

export interface Invoice {
  id: string
  client: string
  service: string
  amount: number
  issued: string
  due: string
  status: 'Payée' | 'En attente' | 'En retard'
}

export interface Investment {
  name: string
  symbol: string
  value: number
  returnPct: number
  allocation: number
  color: string
}

export interface Goal {
  label: string
  target: number
  current: number
  color: string
  icon: string
}

export interface HealthComponent {
  label: string
  score: number
  color: string
}

export interface MobileMoneyAccount {
  name: string
  balance: number
  icon: string
  color: string
  lastSync: string
  flag: string
  trend: string
}

// ── Chart Data ────────────────────────────────────────────────────────────
export interface TimeSeriesPoint {
  m: string
  v: number
}

export interface CashFlowPoint {
  m: string
  i: number
  o: number
}

export interface ProjectionPoint {
  d: string
  b: number
}
