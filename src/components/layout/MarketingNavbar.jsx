import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../utils/cn.js'
import { Button } from '../ui/Button.jsx'

const nav = [
  { label: 'Home', to: '/' },
  { label: 'Features', href: '/#features' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Login', to: '/login' },
]

export function MarketingNavbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-xl px-2 py-1"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
            <Sparkles className="h-5 w-5 text-accent" />
            <span className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent/30 to-accent2/20 opacity-0 blur transition group-hover:opacity-100" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-text">Smart Study</div>
            <div className="text-xs text-muted">Habit Tracker</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = item.to && location.pathname === item.to
            const base =
              'rounded-xl px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-text'
            const cls = cn(base, active && 'text-text bg-white/5')

            if (item.href) {
              return (
                <a key={item.label} href={item.href} className={cls}>
                  {item.label}
                </a>
              )
            }

            return (
              <Link key={item.label} to={item.to} className={cls}>
                {item.label}
              </Link>
            )
          })}

          <Button to="/signup" size="sm">
            Signup
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((s) => !s)}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-text transition hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3">
              {nav.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-xl px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-text"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="rounded-xl px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-text"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ),
              )}

              <Button to="/signup" className="w-full" onClick={() => setOpen(false)}>
                Signup
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
