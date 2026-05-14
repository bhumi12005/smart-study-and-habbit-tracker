import { cn } from '../../utils/cn.js'

export function Progress({ value = 0, className }) {
  const clamped = Math.max(0, Math.min(100, value))

  return (
    <div className={cn('h-2 w-full rounded-full bg-white/10', className)}>
      <div
        className="h-2 rounded-full bg-gradient-to-r from-accent to-accent2"
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
