import { MoveLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { pageMotion } from '../animations/motion.js'
import { Button } from '../components/ui/Button.jsx'

export function NotFound() {
  return (
    <motion.div {...pageMotion} className="mx-auto max-w-6xl px-4 py-16">
      <div className="glass rounded-3xl p-10">
        <div className="text-sm font-medium text-muted">404</div>
        <h1 className="mt-2 text-3xl font-semibold text-text">
          Page not found
        </h1>
        <p className="mt-2 text-muted">
          The page you’re looking for doesn’t exist.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to="/" variant="secondary">
            <MoveLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <Link
            to="/dashboard"
            className="inline-flex items-center rounded-2xl px-4 py-2 text-sm text-muted hover:text-text"
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
