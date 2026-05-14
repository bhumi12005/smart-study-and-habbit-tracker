import { cn } from '../../utils/cn.js'

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-text placeholder:text-muted outline-none transition focus:border-white/20 focus:bg-white/10',
        className,
      )}
      {...props}
    />
  )
}
