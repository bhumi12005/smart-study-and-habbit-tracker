import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

export function Toggle({ checked, onChange, label, className }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={cn(
        'inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-text transition hover:bg-white/10',
        className,
      )}
    >
      <span className="text-muted">{label}</span>
      <span
        className={cn(
          'relative h-6 w-11 rounded-full ring-1 ring-white/10 transition',
          checked ? 'bg-accent/60' : 'bg-white/10',
        )}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-soft',
            checked ? 'left-5' : 'left-0.5',
          )}
        />
      </span>
    </button>
  )
}
