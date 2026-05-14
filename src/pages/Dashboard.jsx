import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Flame,
  Sparkles,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { pageMotion } from '../animations/motion.js'
import { GlassTooltip } from '../components/charts/GlassTooltip.jsx'
import { HeatmapGrid } from '../components/charts/HeatmapGrid.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Card } from '../components/ui/Card.jsx'
import { CircularProgress } from '../components/ui/CircularProgress.jsx'
import { Progress } from '../components/ui/Progress.jsx'
import { Skeleton } from '../components/ui/Skeleton.jsx'
import { dashboardData } from '../dummyData/dashboard.js'
import { dummyUser } from '../dummyData/user.js'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const heatPalette = [
  'bg-white/5',
  'bg-accent/15 ring-1 ring-accent/25',
  'bg-accent/25 ring-1 ring-accent/30',
  'bg-accent2/30 ring-1 ring-accent2/35',
  'bg-accent2/45 ring-1 ring-accent2/40',
]

export function Dashboard() {
  const [tasks, setTasks] = useState(dashboardData.todayTasks)
  const [loadingTasks, setLoadingTasks] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setLoadingTasks(false), 850)
    return () => window.clearTimeout(t)
  }, [])

  const completed = useMemo(
    () => tasks.filter((t) => t.done).length,
    [tasks],
  )

  const tasksProgress = useMemo(
    () => (tasks.length ? Math.round((completed / tasks.length) * 100) : 0),
    [completed, tasks.length],
  )

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  return (
    <motion.div {...pageMotion} className="grid gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="text-sm text-muted">
            {greeting()}, {dummyUser.name}
          </div>
          <h1 className="mt-1 text-2xl font-semibold text-text sm:text-3xl">
            Dashboard
          </h1>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs text-muted">Current streak</div>
              <div className="mt-2 flex items-center gap-2">
                <Flame className="h-5 w-5 text-warning" />
                <div className="text-3xl font-semibold text-text">
                  {dashboardData.streakDays}
                </div>
                <div className="mt-2 text-sm text-muted">days</div>
              </div>
            </div>
            <Badge variant="success">Consistent</Badge>
          </div>
          <div className="mt-6 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="text-xs text-muted">Streak tip</div>
            <div className="mt-1 text-sm text-text">
              Keep a “minimum goal” to never break momentum.
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Productivity score</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Weekly momentum
              </div>
            </div>
            <CircularProgress value={dashboardData.productivityScore} size={90} />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs">
              <div className="text-muted">Progress</div>
              <div className="font-medium text-text">
                {dashboardData.productivityScore}%
              </div>
            </div>
            <div className="mt-2">
              <Progress value={dashboardData.productivityScore} />
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Habit completion</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Today’s habits
              </div>
            </div>
            <Sparkles className="h-5 w-5 text-accent" />
          </div>

          <div className="mt-5 grid gap-3">
            {dashboardData.habits.map((h) => (
              <div
                key={h.id}
                className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-text">{h.name}</div>
                  <div className="text-xs text-muted">{h.streak}d</div>
                </div>
                <div className="mt-3">
                  <Progress value={h.progress} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted">Weekly focus</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Study hours trend
              </div>
            </div>
            <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
              Animated chart
            </Badge>
          </div>

          <div className="mt-5 h-64 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dashboardData.weeklyFocus}>
                <defs>
                  <linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="hsl(var(--accent2))"
                      stopOpacity={0.5}
                    />
                    <stop
                      offset="100%"
                      stopColor="hsl(var(--accent2))"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.65)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<GlassTooltip />} />
                <Area
                  type="monotone"
                  dataKey="hours"
                  name="Hours"
                  stroke="hsl(var(--accent2))"
                  fill="url(#dashArea)"
                  strokeWidth={2}
                  isAnimationActive
                  animationDuration={900}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted">Today tasks</div>
              <div className="mt-1 text-sm font-semibold text-text">
                {completed}/{tasks.length} completed
              </div>
            </div>
            <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
              Loading demo
            </Badge>
          </div>

          <div className="mt-4">
            <Progress value={tasksProgress} />
          </div>

          <div className="mt-5 grid gap-3">
            {loadingTasks
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton key={idx} className="h-14" />
                ))
              : tasks.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTask(t.id)}
                    className="flex w-full items-start gap-3 rounded-2xl bg-white/5 p-4 text-left ring-1 ring-white/10 transition hover:bg-white/10"
                  >
                    <span
                      className={
                        t.done
                          ? 'mt-0.5 text-success'
                          : 'mt-0.5 text-muted'
                      }
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        className={
                          t.done
                            ? 'truncate text-sm font-medium text-text line-through opacity-70'
                            : 'truncate text-sm font-medium text-text'
                        }
                      >
                        {t.title}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                        <span className="rounded-full bg-white/5 px-2 py-0.5 ring-1 ring-white/10">
                          {t.tag}
                        </span>
                        <span>•</span>
                        <span>{t.eta}</span>
                      </div>
                    </div>
                  </button>
                ))}
          </div>
        </Card>

        <Card className="p-6 lg:col-span-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs text-muted">Monthly activity heatmap</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Consistency snapshot
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted">
              <span className="rounded-full bg-white/5 px-2 py-1 ring-1 ring-white/10">
                Less
              </span>
              <div className="flex items-center gap-1">
                {heatPalette.map((c, idx) => (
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
              data={dashboardData.monthHeat}
              palette={heatPalette}
              cellSize={12}
              cellGap={6}
              className="min-w-fit"
            />
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
