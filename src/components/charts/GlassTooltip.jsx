export function GlassTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null

  return (
    <div className="glass rounded-2xl px-3 py-2 text-xs">
      {label ? <div className="text-muted">{label}</div> : null}
      <div className="mt-1 grid gap-1">
        {payload.map((p) => (
          <div key={p.dataKey ?? p.name} className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: p.color || 'rgba(255,255,255,0.6)' }}
            />
            <span className="text-muted">{p.name ?? p.dataKey}</span>
            <span className="ml-auto font-semibold text-text">{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
