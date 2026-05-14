import { motion } from 'framer-motion'
import { Bell, Menu, Search } from 'lucide-react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn.js'

export function AppTopbar({ onOpenSidebar }) {
  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-bg/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-text transition hover:bg-white/10 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            placeholder="Search tasks, habits, analytics..."
            className="h-10 w-full rounded-2xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-text placeholder:text-muted outline-none transition focus:border-white/20 focus:bg-white/10"
          />
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => toast('No new notifications (UI demo)')}
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-text transition hover:bg-white/10"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </motion.button>

        <Link
          to="/profile"
          className={cn(
            'group inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-text transition hover:bg-white/10',
          )}
        >
          <span className="grid h-7 w-7 place-items-center rounded-xl bg-gradient-to-r from-accent/70 to-accent2/60 text-[11px] font-semibold text-black">
            SS
          </span>
          <span className="hidden sm:block">Student</span>
        </Link>
      </div>
    </div>
  )
}
