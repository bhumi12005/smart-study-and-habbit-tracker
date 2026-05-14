import { motion } from 'framer-motion'
import { PieChart as PieIcon, TrendingUp } from 'lucide-react'
import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { pageMotion } from '../animations/motion.js'
import { GlassTooltip } from '../components/charts/GlassTooltip.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Card } from '../components/ui/Card.jsx'
import { analyticsData } from '../dummyData/analytics.js'

const pieFills = [
  'hsl(var(--accent))',
  'hsl(var(--accent2))',
  'hsl(var(--accent) / 0.75)',
  'hsl(var(--accent2) / 0.75)',
  'rgba(255,255,255,0.55)',
]

export function Analytics() {
  const avgFocus = useMemo(() => {
    const vals = analyticsData.weeklyPerformance.map((d) => d.focus)
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
  }, [])

  const totalTasks = useMemo(() => {
    return analyticsData.weeklyPerformance.reduce((a, d) => a + d.tasks, 0)
  }, [])

  const bestDay = useMemo(() => {
    return analyticsData.weeklyPerformance.reduce(
      (best, d) => (d.focus > best.focus ? d : best),
      analyticsData.weeklyPerformance[0],
    )
  }, [])

  return (
    <motion.div {...pageMotion} className="grid gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">
            Analytics
          </h1>
          <div className="mt-1 text-sm text-muted">
            Weekly insights from dummy data
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
            Auto-animated charts
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Average focus</div>
              <div className="mt-1 text-3xl font-semibold text-text">
                {avgFocus}%
              </div>
              <div className="mt-2 text-sm text-muted">
                Best day: {bestDay.day} ({bestDay.focus}%)
              </div>
            </div>
            <TrendingUp className="h-5 w-5 text-accent" />
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Tasks completed</div>
              <div className="mt-1 text-3xl font-semibold text-text">
                {totalTasks}
              </div>
              <div className="mt-2 text-sm text-muted">
                Total across the week
              </div>
            </div>
            <Badge variant="success">On track</Badge>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-muted">Distribution</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Study categories
              </div>
              <div className="mt-2 text-sm text-muted">
                Balance your time across skills
              </div>
            </div>
            <PieIcon className="h-5 w-5 text-accent2" />
          </div>
        </Card>

        <Card className="p-6 lg:col-span-7">
          <div className="text-sm font-semibold text-text">Weekly performance</div>
          <div className="mt-1 text-sm text-muted">
            Focus score vs tasks completed
          </div>
          <div className="mt-5 h-72 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.weeklyPerformance}>
                <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.65)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<GlassTooltip />} />
                <Legend />
                <Bar
                  dataKey="focus"
                  name="Focus"
                  fill="hsl(var(--accent2))"
                  radius={[12, 12, 6, 6]}
                  isAnimationActive
                  animationDuration={900}
                />
                <Bar
                  dataKey="tasks"
                  name="Tasks"
                  fill="hsl(var(--accent))"
                  radius={[12, 12, 6, 6]}
                  isAnimationActive
                  animationDuration={900}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-5">
          <div className="text-sm font-semibold text-text">Study distribution</div>
          <div className="mt-1 text-sm text-muted">
            Where your time goes
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="h-64 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<GlassTooltip />} />
                  <Pie
                    data={analyticsData.studyDistribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                    stroke="rgba(255,255,255,0.10)"
                    isAnimationActive
                    animationDuration={900}
                  >
                    {analyticsData.studyDistribution.map((_, idx) => (
                      <Cell
                        key={`cell-${idx}`}
                        fill={pieFills[idx % pieFills.length]}
                        fillOpacity={0.9}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid gap-3">
              {analyticsData.studyDistribution.map((d, idx) => (
                <div
                  key={d.name}
                  className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-sm ring-1 ring-white/10"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: pieFills[idx % pieFills.length] }}
                    />
                    <span className="text-text">{d.name}</span>
                  </div>
                  <span className="text-muted">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-12">
          <div className="text-sm font-semibold text-text">Trend</div>
          <div className="mt-1 text-sm text-muted">
            Productivity score over the last weeks
          </div>
          <div className="mt-5 h-64 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData.trend}>
                <defs>
                  <linearGradient id="trendLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="hsl(var(--accent))" />
                    <stop offset="100%" stopColor="hsl(var(--accent2))" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" tick={{ fill: 'rgba(255,255,255,0.65)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<GlassTooltip />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  name="Score"
                  stroke="url(#trendLine)"
                  strokeWidth={3}
                  dot={{ r: 3, fill: 'rgba(255,255,255,0.8)' }}
                  activeDot={{ r: 5 }}
                  isAnimationActive
                  animationDuration={900}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
