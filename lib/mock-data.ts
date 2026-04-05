import {
  Transaction, Invoice, Investment, Goal,
  HealthComponent, MobileMoneyAccount,
  TimeSeriesPoint, CashFlowPoint, ProjectionPoint,
} from './types'

// ── Patrimoine ─────────────────────────────────────────────────────────────
export const NET_WORTH = 125_800
export const CASH_AVAILABLE = 28_300
export const MONTHLY_CASH_FLOW = 4_400
export const PORTFOLIO_VALUE = 42_500

export const netWorthHistory: TimeSeriesPoint[] = [
  { m: 'Jan', v: 95_000 },
  { m: 'Fév', v: 98_200 },
  { m: 'Mar', v: 102_400 },
  { m: 'Avr', v: 99_800 },
  { m: 'Mai', v: 105_600 },
  { m: 'Jun', v: 108_900 },
  { m: 'Jul', v: 112_300 },
  { m: 'Aoû', v: 115_700 },
  { m: 'Sep', v: 118_200 },
  { m: 'Oct', v: 116_900 },
  { m: 'Nov', v: 121_400 },
  { m: 'Déc', v: 125_800 },
]

// ── Cash Flow ──────────────────────────────────────────────────────────────
export const cashFlowMonthly: CashFlowPoint[] = [
  { m: 'Jul', i: 8_200,  o: 5_100 },
  { m: 'Aoû', i: 9_400,  o: 6_200 },
  { m: 'Sep', i: 7_800,  o: 5_800 },
  { m: 'Oct', i: 10_200, o: 7_100 },
  { m: 'Nov', i: 8_900,  o: 5_600 },
  { m: 'Déc', i: 11_200, o: 6_800 },
]

export const cashFlowProjection: ProjectionPoint[] = [
  { d: 'J1',  b: 28_300 },
  { d: 'J5',  b: 26_100 },
  { d: 'J10', b: 31_400 },
  { d: 'J15', b: 24_800 },
  { d: 'J20', b: 29_200 },
  { d: 'J25', b: 22_100 },
  { d: 'J30', b: 26_500 },
]

// ── Mobile Money ───────────────────────────────────────────────────────────
export const mobileMoneyAccounts: MobileMoneyAccount[] = [
  { name: 'M-Pesa',       balance: 1_240, icon: 'M', color: '#22C55E', lastSync: 'Il y a 2h',  flag: '🇰🇪', trend: '+12%' },
  { name: 'Orange Money', balance: 840,   icon: 'O', color: '#FB923C', lastSync: 'Il y a 5h',  flag: '🇸🇳', trend: '+4%'  },
  { name: 'Wave',         balance: 320,   icon: 'W', color: '#38BDF8', lastSync: 'Hier',        flag: '🇨🇮', trend: '-2%'  },
]

// ── Objectifs ──────────────────────────────────────────────────────────────
export const goals: Goal[] = [
  { label: "Épargne d'urgence", target: 10_000, current: 6_500, color: '#22C55E', icon: '🛡' },
  { label: 'Nouveau véhicule',  target: 15_000, current: 4_200, color: '#38BDF8', icon: '🚗' },
  { label: 'Apport appart.',    target: 30_000, current: 3_600, color: '#A78BFA', icon: '🏠' },
]

// ── Score Santé ────────────────────────────────────────────────────────────
export const healthScore = 74

export const healthComponents: HealthComponent[] = [
  { label: 'Cash flow',      score: 82, color: '#22C55E' },
  { label: "Taux d'épargne", score: 61, color: '#FBBF24' },
  { label: 'Ratio dette',    score: 88, color: '#22C55E' },
  { label: 'Diversification', score: 75, color: '#38BDF8' },
]

// ── Café ───────────────────────────────────────────────────────────────────
export const cafeData = {
  revenue: 12_400,
  costs:   7_200,
  profit:  5_200,
  margin:  41.9,
  daily: [
    { d: 'Lun', s: 380 },
    { d: 'Mar', s: 420 },
    { d: 'Mer', s: 390 },
    { d: 'Jeu', s: 445 },
    { d: 'Ven', s: 510 },
    { d: 'Sam', s: 620 },
    { d: 'Dim', s: 480 },
  ],
  expenses: [
    { n: 'Personnel',  v: 2_800, color: '#38BDF8' },
    { n: 'Loyer',      v: 2_200, color: '#22C55E' },
    { n: 'Matières',   v: 1_400, color: '#FBBF24' },
    { n: 'Énergie',    v: 500,   color: '#A78BFA' },
    { n: 'Divers',     v: 300,   color: '#7A90A8' },
  ],
}

// ── Airbnb ─────────────────────────────────────────────────────────────────
export const airbnbData = {
  revenue:   6_800,
  expenses:  1_900,
  net:       4_900,
  occupancy: 78,
  avgNight:  132,
  weekly: [
    { w: 'Sem 1', r: 1_200, n: 5 },
    { w: 'Sem 2', r: 1_800, n: 6 },
    { w: 'Sem 3', r: 900,   n: 4 },
    { w: 'Sem 4', r: 2_900, n: 7 },
  ],
  tips: [
    'Semaine 3 sous-perf. → Baisser de 15% · Gain estimé: +$420',
    'Fêtes du 20-21 → Augmenter de 40% · Revenu potentiel: +$800',
  ],
}

// ── Investissements ────────────────────────────────────────────────────────
export const investments: Investment[] = [
  { name: 'ETF Monde',    symbol: 'ETF',  value: 18_500, returnPct: 12.4,  allocation: 43.5, color: '#22C55E' },
  { name: 'NSE Kenya',    symbol: 'NSE',  value: 6_200,  returnPct: 8.1,   allocation: 14.6, color: '#FBBF24' },
  { name: 'Crypto BTC',   symbol: 'BTC',  value: 8_200,  returnPct: -8.2,  allocation: 19.3, color: '#A78BFA' },
  { name: 'Obligations',  symbol: 'OBL',  value: 7_800,  returnPct: 4.1,   allocation: 18.4, color: '#38BDF8' },
  { name: 'GSE Ghana',    symbol: 'GSE',  value: 1_800,  returnPct: 6.2,   allocation: 4.2,  color: '#F472B6' },
]

export const portfolioHistory: TimeSeriesPoint[] = [
  { m: 'Jun', v: 38_200 },
  { m: 'Jul', v: 39_100 },
  { m: 'Aoû', v: 37_800 },
  { m: 'Sep', v: 40_200 },
  { m: 'Oct', v: 41_000 },
  { m: 'Nov', v: 40_100 },
  { m: 'Déc', v: 42_500 },
]

// ── Transactions ───────────────────────────────────────────────────────────
export const transactions: Transaction[] = [
  { id: 1,  date: '15 Déc', label: 'M-Pesa · Client Nairobi',    category: 'Revenu freelance',   amount:  1_200, entity: 'Personnel', via: 'M-Pesa'       },
  { id: 2,  date: '14 Déc', label: 'Airbnb payout sem.4',        category: 'Revenu locatif',     amount:  2_900, entity: 'Airbnb',    via: 'Virement'     },
  { id: 3,  date: '13 Déc', label: 'Salaires café',              category: 'Charges salariales', amount: -2_800, entity: 'Café',      via: 'Virement'     },
  { id: 4,  date: '12 Déc', label: 'Courses Marjane',            category: 'Perso.',             amount:   -180, entity: 'Personnel', via: 'Wave'         },
  { id: 5,  date: '11 Déc', label: 'CA samedi café',             category: 'CA Café',            amount:    620, entity: 'Café',      via: 'Espèces'      },
  { id: 6,  date: '10 Déc', label: 'Entretien Airbnb',           category: 'Maintenance',        amount:   -350, entity: 'Airbnb',    via: 'Orange Money' },
  { id: 7,  date: '09 Déc', label: 'Dividende ETF',              category: 'Investissement',     amount:    420, entity: 'Personnel', via: 'Virement'     },
  { id: 8,  date: '08 Déc', label: 'Loyer local',                category: 'Charges fixes',      amount: -2_200, entity: 'Café',      via: 'Virement'     },
  { id: 9,  date: '07 Déc', label: 'Orange Money · Freelance',   category: 'Revenu freelance',   amount:    850, entity: 'Personnel', via: 'Orange Money' },
  { id: 10, date: '06 Déc', label: 'Facture énergie',            category: 'Charges',            amount:   -500, entity: 'Café',      via: 'Orange Money' },
  { id: 11, date: '05 Déc', label: 'Ménage Airbnb',              category: 'Opérations',         amount:   -120, entity: 'Airbnb',    via: 'Wave'         },
  { id: 12, date: '04 Déc', label: 'Uber Abidjan',               category: 'Perso.',             amount:    -45, entity: 'Personnel', via: 'Wave'         },
]

// ── Factures ───────────────────────────────────────────────────────────────
export const invoices: Invoice[] = [
  { id: 'FAC-001', client: 'Techpay Lagos',       service: 'Dev Web',        amount: 3_500, issued: '01 Déc', due: '15 Déc', status: 'En retard'  },
  { id: 'FAC-002', client: 'StartupHub Dakar',    service: 'Consulting UX',  amount: 1_800, issued: '05 Déc', due: '20 Déc', status: 'En attente' },
  { id: 'FAC-003', client: 'AgriTech Nairobi',    service: 'App mobile',     amount: 5_200, issued: '10 Nov', due: '25 Nov', status: 'Payée'      },
  { id: 'FAC-004', client: 'Fintech Accra',        service: 'API Integration',amount: 2_400, issued: '15 Nov', due: '30 Nov', status: 'Payée'      },
  { id: 'FAC-005', client: 'Media CI Abidjan',    service: 'Design System',  amount: 1_200, issued: '10 Déc', due: '25 Déc', status: 'En attente' },
  { id: 'FAC-006', client: 'EduTech Cameroun',    service: 'Formation Dev',  amount:   800, issued: '12 Déc', due: '27 Déc', status: 'En attente' },
]
