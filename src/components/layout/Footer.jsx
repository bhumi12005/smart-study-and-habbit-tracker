import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg/30 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <div className="inline-flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <Sparkles className="h-5 w-5 text-accent" />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-text">
                Smart Study & Habit Tracker
              </div>
              <div className="text-xs text-muted">
                Frontend-only college demo
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted">
            Beautiful, responsive UI for tracking study goals, habits, and
            productivity — no backend required.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold text-text">Quick Links</div>
          <div className="mt-3 grid gap-2 text-sm">
            <Link to="/dashboard" className="text-muted hover:text-text">
              Dashboard
            </Link>
            <Link to="/study-tracker" className="text-muted hover:text-text">
              Study Tracker
            </Link>
            <Link to="/habit-tracker" className="text-muted hover:text-text">
              Habit Tracker
            </Link>
            <Link to="/analytics" className="text-muted hover:text-text">
              Analytics
            </Link>
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold text-text">Legal</div>
          <p className="mt-3 text-sm text-muted">
            This UI is for demonstration purposes only.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted">
          © {new Date().getFullYear()} Smart Study & Habit Tracker
        </div>
      </div>
    </footer>
  )
}
