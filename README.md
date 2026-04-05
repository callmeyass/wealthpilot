# WealthPilot 🚀

Tableau de bord financier pour entrepreneurs et freelances africains.
Gérez votre patrimoine, vos revenus Airbnb, votre café et vos investissements en un seul endroit.

---

## 🛠 Stack technique

| Outil          | Usage                        |
|----------------|------------------------------|
| Next.js 14     | App Router, SSR              |
| TypeScript     | Typage strict                |
| Tailwind CSS   | Styling avec tokens custom   |
| Recharts       | Tous les graphiques          |
| Lucide React   | Icônes                       |

---

## 🚀 Lancer le projet

### 1. Prérequis
- Node.js ≥ 18
- npm ou yarn

### 2. Installation

```bash
cd wealthpilot
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

---

## 📁 Structure du projet

```
wealthpilot/
├── app/                        # Pages (App Router)
│   ├── layout.tsx              # Layout racine (sidebar + topbar)
│   ├── page.tsx                # Redirect → /dashboard
│   ├── dashboard/page.tsx      # Vue d'ensemble patrimoniale
│   ├── cashflow/page.tsx       # Cash flow & projection 30j
│   ├── cafe/page.tsx           # P&L café
│   ├── airbnb/page.tsx         # Performance locative
│   ├── investments/page.tsx    # Portefeuille multi-marchés
│   ├── transactions/page.tsx   # Toutes les transactions
│   └── facturation/page.tsx   # Factures freelance
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Navigation principale
│   │   └── Topbar.tsx          # Barre supérieure + currency switcher
│   ├── ui/
│   │   └── index.tsx           # Card, KPICard, Badge, SectionHeader, HealthGauge
│   └── charts/
│       └── index.tsx           # AreaChart, BarChart, PieChart
│
├── contexts/
│   └── CurrencyContext.tsx     # État global de la devise (USD/XOF/NGN/KES/GHS)
│
├── lib/
│   ├── types.ts                # Tous les types TypeScript
│   ├── formatters.ts           # fmtC(), fmtPct(), pctOf()
│   └── mock-data.ts            # Données mockées typées
│
└── public/                     # Assets statiques
```

---

## 🗺 Roadmap

### Étape 2 — Base de données & Auth
- [ ] Supabase (PostgreSQL)
- [ ] Schéma : `users`, `accounts`, `transactions`, `invoices`, `goals`
- [ ] NextAuth.js (Google OAuth + email)

### Étape 3 — Vraies données
- [ ] Remplacement des mock data par des appels Supabase
- [ ] CRUD transactions & factures
- [ ] Formulaire "Ajouter une transaction"
- [ ] Import CSV fonctionnel

### Étape 4 — Intégrations Mobile Money
- [ ] Wave CI — API publique
- [ ] Orange Money — Portail développeur
- [ ] M-Pesa Kenya — API Daraja

### Étape 5 — Monétisation & Déploiement
- [ ] Déploiement Vercel
- [ ] Paystack ou Stripe (plan Pro)
- [ ] Paywall sur features avancées

---

## 🎨 Design tokens

```css
--wp-bg:      #0F172A   /* Fond principal         */
--wp-sidebar: #070E1C   /* Fond sidebar            */
--wp-card:    #1A2540   /* Cartes                  */
--wp-border:  #243350   /* Bordures                */
--wp-primary: #22C55E   /* Vert principal          */
--wp-accent:  #38BDF8   /* Bleu accent             */
--wp-muted:   #7A90A8   /* Texte secondaire        */
--wp-danger:  #F87171   /* Rouge erreur            */
--wp-warn:    #FBBF24   /* Orange avertissement    */
```

---

## 📄 Licence

MVP privé — WealthPilot © 2024
