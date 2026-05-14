import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  LayoutDashboard,
  Settings,
  Sparkles,
  User,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { cn } from '../../utils/cn.js'

const items = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Study Tracker', to: '/study-tracker', icon: BookOpenCheck },
  { label: 'Habit Tracker', to: '/habit-tracker', icon: Sparkles },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'Calendar', to: '/calendar', icon: CalendarDays },
  { label: 'Settings', to: '/settings', icon: Settings },
  { label: 'Profile', to: '/profile', icon: User },
]

export function AppSidebar({ open, onClose }) {
  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-72 lg:flex-col">
        <div className="h-full border-r border-white/10 bg-bg/40 backdrop-blur-xl">
          <div className="flex items-center gap-2 px-5 py-5">
            <Link to="/dashboard" className="inline-flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                <Sparkles className="h-5 w-5 text-accent" />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold text-text">
                  Smart Study
                </div>
                <div className="text-xs text-muted">Dashboard</div>
              </div>
            </Link>
          </div>

          <nav className="px-3">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-muted transition hover:bg-white/5 hover:text-text',
                      isActive &&
                        'bg-white/5 text-text ring-1 ring-white/10',
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          <div className="mt-auto px-5 py-5">
            <div className="glass rounded-2xl p-4">
              <div className="text-xs font-medium text-muted">
                Tip of the day
              </div>
              <div className="mt-1 text-sm text-text">
                Keep tasks small. Momentum beats motivation.
              </div>
            </div>
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />

            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-bg/60 backdrop-blur-xl lg:hidden"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            >
              <div className="flex items-center gap-2 px-5 py-5">
                <Link to="/dashboard" className="inline-flex items-center gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                    <Sparkles className="h-5 w-5 text-accent" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-sm font-semibold text-text">
                      Smart Study
                    </div>
                    <div className="text-xs text-muted">Dashboard</div>
                  </div>
                </Link>
              </div>

              <nav className="px-3">
                {items.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-muted transition hover:bg-white/5 hover:text-text',
                          isActive &&
                            'bg-white/5 text-text ring-1 ring-white/10',
                        )
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </NavLink>
                  )
                })}
              </nav>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
