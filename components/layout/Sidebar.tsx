'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, TrendingUp, Coffee, Home,
  BarChart2, List, FileText,
} from 'lucide-react'

const navItems = [
  { href: '/dashboard',     label: 'Dashboard',        icon: LayoutDashboard },
  { href: '/cashflow',      label: 'Cash Flow',         icon: TrendingUp      },
  { href: '/cafe',          label: 'Café',              icon: Coffee          },
  { href: '/airbnb',        label: 'Airbnb',            icon: Home            },
  { href: '/investments',   label: 'Investissements',   icon: BarChart2       },
  { href: '/transactions',  label: 'Transactions',      icon: List            },
  { href: '/facturation',   label: 'Facturation',       icon: FileText, badge: 'NEW' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      className="flex h-screen w-[210px] flex-shrink-0 flex-col border-r border-wp-border p-3"
      style={{ background: 'var(--wp-sidebar)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-2 mb-7">
        <div
          className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-sm font-black text-wp-bg"
          style={{ background: 'linear-gradient(135deg, #22C55E, #38BDF8)' }}
        >
          W
        </div>
        <span className="text-sm font-bold tracking-tight text-slate-100">
          WealthPilot
        </span>
      </div>

      {/* Label section */}
      <p className="mb-1 px-2 text-[9px] font-bold uppercase tracking-widest text-wp-dim">
        Navigation
      </p>

      {/* Nav links */}
      <nav className="flex flex-col gap-0.5">
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={`nav-item ${active ? 'nav-item-active' : 'nav-item-inactive'}`}
            >
              <Icon size={15} className="flex-shrink-0" />
              <span className="flex-1 text-[13px]">{label}</span>
              {badge && (
                <span
                  className="text-[8px] font-black px-1 py-0.5 rounded"
                  style={{ background: 'rgba(56,189,248,0.2)', color: '#38BDF8' }}
                >
                  {badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="flex-1" />

      {/* Freemium upsell */}
      <div
        className="mb-2 rounded-xl border p-3"
        style={{
          background: 'rgba(34,197,94,0.08)',
          borderColor: 'rgba(34,197,94,0.25)',
        }}
      >
        <p className="mb-0.5 text-xs font-bold text-wp-primary">🚀 Passer à Pro</p>
        <p className="mb-2.5 text-[10px] leading-[1.4] text-wp-muted">
          Insights IA avancés, export comptable & API Mobile Money
        </p>
        <button
          className="w-full rounded-lg py-1.5 text-[10px] font-black text-wp-bg"
          style={{ background: '#22C55E' }}
        >
          Essai gratuit 14 jours
        </button>
      </div>

      {/* User */}
      <div className="border-t border-wp-border pt-2.5">
        <div
          className="flex items-center gap-2 rounded-lg px-2 py-1.5"
          style={{ background: '#0E1929' }}
        >
          <div
            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-wp-accent"
            style={{ background: 'rgba(56,189,248,0.15)' }}
          >
            KA
          </div>
          <div>
            <p className="text-[12px] font-semibold text-slate-100 leading-none mb-0.5">
              Kwame Asante
            </p>
            <p className="text-[9px] font-bold text-wp-warn">ESSAI GRATUIT</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
