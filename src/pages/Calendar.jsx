import { motion } from 'framer-motion'
import { CalendarDays, Flame, Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { pageMotion } from '../animations/motion.js'
import { HeatmapGrid } from '../components/charts/HeatmapGrid.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Card } from '../components/ui/Card.jsx'
import { calendarData } from '../dummyData/calendar.js'

const palette = [
  'bg-white/5',
  'bg-accent/15 ring-1 ring-accent/25',
  'bg-accent/25 ring-1 ring-accent/30',
  'bg-accent2/30 ring-1 ring-accent2/35',
  'bg-accent2/45 ring-1 ring-accent2/40',
]

function longestActiveStreak(values) {
  let best = 0
  let current = 0
  for (const v of values) {
    if (v > 0) {
      current += 1
      best = Math.max(best, current)
    } else {
      current = 0
    }
  }
  return best
}

export function Calendar() {
  const total = useMemo(
    () => calendarData.contributions.reduce((a, b) => a + b, 0),
    [],
  )

  const activeDays = useMemo(
    () => calendarData.contributions.filter((v) => v > 0).length,
    [],
  )

  const consistency = useMemo(
    () =>
      Math.round((activeDays / calendarData.contributions.length) * 100),
    [activeDays],
  )

  const bestStreak = useMemo(
    () => longestActiveStreak(calendarData.contributions),
    [],
  )

  const labels = useMemo(() => {
    return calendarData.contributions.map((v, idx) => {
      const day = calendarData.days[idx % 7]
      const week = Math.floor(idx / 7) + 1
      return `Week ${week} • ${day}: ${v} session${v === 1 ? '' : 's'}`
    })
  }, [])

  return (
    <motion.div {...pageMotion} className="grid gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">
            Calendar
          </h1>
          <div className="mt-1 text-sm text-muted">
            GitHub-style consistency map (dummy data)
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
            {calendarData.weeks} weeks
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Total sessions</div>
              <div className="mt-1 text-3xl font-semibold text-text">
                {total}
              </div>
              <div className="mt-2 text-sm text-muted">
                Active days: {activeDays}
              </div>
            </div>
            <Sparkles className="h-5 w-5 text-accent" />
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Consistency</div>
              <div className="mt-1 text-3xl font-semibold text-text">
                {consistency}%
              </div>
              <div className="mt-2 text-sm text-muted">Days with activity</div>
            </div>
            <CalendarDays className="h-5 w-5 text-accent2" />
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Longest streak</div>
              <div className="mt-1 text-3xl font-semibold text-text">
                {bestStreak}
              </div>
              <div className="mt-2 text-sm text-muted">Active days in a row</div>
            </div>
            <Flame className="h-5 w-5 text-warning" />
          </div>
        </Card>

        <Card className="p-6 lg:col-span-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs text-muted">Productivity heatmap</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Consistency calendar
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted">
              <span className="rounded-full bg-white/5 px-2 py-1 ring-1 ring-white/10">
                Less
              </span>
              <div className="flex items-center gap-1">
                {palette.map((c, idx) => (
                  <div key={idx} className={`h-3 w-3 rounded-[4px] ${c}`} />
                ))}
              </div>
              <span className="rounded-full bg-white/5 px-2 py-1 ring-1 ring-white/10">
                More
              </span>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <HeatmapGrid
              data={calendarData.contributions}
              palette={palette}
              labels={labels}
              rows={7}
              cellSize={14}
              cellGap={6}
              className="min-w-fit"
            />
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
