import { cn } from '../../utils/cn.js'

const variants = {
  default: 'bg-white/5 text-muted ring-1 ring-white/10',
  success: 'bg-success/15 text-success ring-1 ring-success/30',
  warning: 'bg-warning/15 text-warning ring-1 ring-warning/30',
  danger: 'bg-danger/15 text-danger ring-1 ring-danger/30',
}

export function Badge({ variant = 'default', className, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
