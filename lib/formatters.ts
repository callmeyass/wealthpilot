import { Currency, RATES, SYMBOLS } from './types'

/**
 * Formate un montant dans la devise cible.
 * Ex: fmtC(12400, 'XOF') → 'XOF 7.5M'
 */
export function fmtC(value: number, currency: Currency = 'USD'): string {
  const abs = Math.abs(value)
  const converted = Math.round(abs * RATES[currency])
  const sym = SYMBOLS[currency]

  let formatted: string
  if (converted >= 1_000_000) {
    formatted = `${(converted / 1_000_000).toFixed(1)}M`
  } else if (converted >= 10_000) {
    formatted = `${(converted / 1_000).toFixed(0)}k`
  } else if (converted >= 1_000) {
    formatted = `${(converted / 1_000).toFixed(1)}k`
  } else {
    formatted = converted.toString()
  }

  return `${value < 0 ? '-' : ''}${sym}${formatted}`
}

/**
 * Formate un pourcentage avec signe.
 * Ex: fmtPct(12.4) → '+12.4%'
 */
export function fmtPct(value: number): string {
  return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
}

/**
 * Formate une date ISO en date locale lisible.
 */
export function fmtDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Calcule un pourcentage de progression.
 */
export function pctOf(current: number, target: number): number {
  return Math.min(Math.round((current / target) * 100), 100)
}
