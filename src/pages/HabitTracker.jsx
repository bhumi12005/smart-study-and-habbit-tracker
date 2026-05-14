import { motion } from 'framer-motion'
import { Check, Flame, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { pageMotion } from '../animations/motion.js'
import { Badge } from '../components/ui/Badge.jsx'
import { Card } from '../components/ui/Card.jsx'
import { CircularProgress } from '../components/ui/CircularProgress.jsx'
import { cn } from '../utils/cn.js'
import { habitData } from '../dummyData/habits.js'

function weeklyPercent(week) {
  const total = week.reduce((a, b) => a + (b ? 1 : 0), 0)
  return Math.round((total / week.length) * 100)
}

export function HabitTracker() {
  const [habits, setHabits] = useState(habitData.habits)

  const average = useMemo(() => {
    const vals = habits.map((h) => weeklyPercent(h.weekly))
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
  }, [habits])

  function toggleToday(id) {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, completedToday: !h.completedToday }
          : h,
      ),
    )
    toast.success('Updated (demo)')
  }

  return (
    <motion.div {...pageMotion} className="grid gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">
            Habit Tracker
          </h1>
          <div className="mt-1 text-sm text-muted">
            Track daily habits with streaks and weekly consistency
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
            Weekly avg: {average}%
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {habits.map((h) => {
          const pct = weeklyPercent(h.weekly)
          return (
            <Card key={h.id} className="p-6 lg:col-span-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <div className="text-sm font-semibold text-text">
                      {h.name}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                    <Flame className="h-3.5 w-3.5 text-warning" />
                    {h.streak} day streak
                  </div>
                </div>
                <CircularProgress value={pct} size={78} />
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <div className="text-muted">Weekly consistency</div>
                  <div className="font-medium text-text">{pct}%</div>
                </div>
                <div className="mt-3 grid grid-cols-7 gap-1">
                  {h.weekly.map((v, idx) => (
                    <div key={idx} className="grid gap-1">
                      <div
                        className={cn(
                          'h-10 rounded-2xl ring-1 ring-white/10 transition',
                          v
                            ? 'bg-accent/25 ring-accent/25'
                            : 'bg-white/5',
                        )}
                        title={`${habitData.weekdays[idx]}: ${v ? 'Done' : 'Missed'}`}
                      />
                      <div className="text-center text-[10px] text-muted">
                        {habitData.weekdays[idx]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleToday(h.id)}
                className={cn(
                  'mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-text transition hover:bg-white/10',
                  h.completedToday &&
                    'bg-success/15 ring-1 ring-success/30',
                )}
              >
                <span
                  className={cn(
                    'grid h-6 w-6 place-items-center rounded-xl ring-1 ring-white/10',
                    h.completedToday
                      ? 'bg-success/20 text-success ring-success/30'
                      : 'bg-white/5 text-muted',
                  )}
                >
                  <Check className="h-4 w-4" />
                </span>
                {h.completedToday ? 'Completed today' : 'Mark completed'}
              </button>
            </Card>
          )
        })}
      </div>
    </motion.div>
  )
}
