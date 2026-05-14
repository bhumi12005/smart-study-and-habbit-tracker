import { cn } from '../../utils/cn.js'

export function HeatmapGrid({
  data,
  palette,
  rows = 7,
  cellSize = 12,
  cellRadius = 4,
  cellGap = 4,
  labels,
  className,
}) {
  const safe = Array.isArray(data) ? data : []
  const weeks = Math.max(1, Math.ceil(safe.length / rows))
  const clsPalette = Array.isArray(palette) && palette.length ? palette : []

  return (
    <div
      className={cn('grid grid-flow-col', className)}
      style={{
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`,
        gap: cellGap,
      }}
    >
      {safe.map((v, idx) => {
        const clamped = Math.max(0, Math.min(clsPalette.length - 1, v))
        const title = labels?.[idx]
        return (
          <div
            key={idx}
            title={title}
            className={cn(
              'ring-1 ring-white/10 transition hover:brightness-110',
              clsPalette[clamped] ?? 'bg-white/5',
            )}
            style={{
              width: cellSize,
              height: cellSize,
              borderRadius: cellRadius,
            }}
          />
        )
      })}
    </div>
  )
}
