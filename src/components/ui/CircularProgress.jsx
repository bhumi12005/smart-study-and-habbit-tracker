import { cn } from '../../utils/cn.js'

export function CircularProgress({ value = 0, size = 84, className }) {
  const clamped = Math.max(0, Math.min(100, value))
  const stroke = 8
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const dash = (clamped / 100) * circumference

  return (
    <div className={cn('relative inline-flex', className)}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          className="fill-none stroke-white/10"
        />
        <defs>
          <linearGradient id="cp" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(var(--accent))" />
            <stop offset="100%" stopColor="hsl(var(--accent2))" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="round"
          className="fill-none"
          stroke="url(#cp)"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-sm font-semibold text-text">{clamped}%</div>
      </div>
    </div>
  )
}
