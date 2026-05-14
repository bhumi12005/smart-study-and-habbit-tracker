import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Flame,
  Layers,
  Shield,
  Sparkles,
  Timer,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { fadeUp, pageMotion, stagger } from '../animations/motion.js'
import { GlassTooltip } from '../components/charts/GlassTooltip.jsx'
import { Footer } from '../components/layout/Footer.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { CircularProgress } from '../components/ui/CircularProgress.jsx'
import { Progress } from '../components/ui/Progress.jsx'
import { dashboardData } from '../dummyData/dashboard.js'

const faqs = [
  {
    q: 'Is this a real app with backend?',
    a: 'No — this project is frontend-only and uses dummy/static data. It’s designed to look fully functional for college demos.',
  },
  {
    q: 'Can I add real authentication later?',
    a: 'Yes. The UI is already structured with pages and components — you can connect APIs later without changing the design much.',
  },
  {
    q: 'What technologies are used?',
    a: 'React + Tailwind CSS + React Router + Framer Motion + Recharts (all frontend).',
  },
  {
    q: 'Does it work on mobile?',
    a: 'Yes. Pages and dashboard layouts are responsive, and the sidebar collapses on mobile.',
  },
]

function FloatingOrb({ className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay }}
    >
      <motion.div
        className="h-full w-full rounded-full"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay }}
      />
    </motion.div>
  )
}

function FaqItem({ open, onToggle, q, a }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full text-left"
    >
      <div className="glass rounded-3xl px-5 py-4 transition hover:bg-white/10">
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm font-semibold text-text">{q}</div>
          <div className="text-xs text-muted">{open ? '−' : '+'}</div>
        </div>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <div className="mt-3 text-sm leading-relaxed text-muted">{a}</div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </button>
  )
}

export function Landing() {
  const [openFaq, setOpenFaq] = useState(0)

  const previewPie = useMemo(
    () => [
      { name: 'Study', value: 65 },
      { name: 'Habits', value: 35 },
    ],
    [],
  )

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <FloatingOrb className="absolute left-10 top-20 h-24 w-24 bg-accent/20 blur-2xl" />
          <FloatingOrb
            className="absolute right-12 top-28 h-28 w-28 bg-accent2/20 blur-2xl"
            delay={0.1}
          />
          <FloatingOrb
            className="absolute left-1/2 top-10 h-16 w-16 -translate-x-1/2 bg-white/10 blur-xl"
            delay={0.2}
          />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <motion.div {...pageMotion} className="max-w-2xl">
            <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
              Frontend-only • College demo
            </Badge>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-text md:text-6xl">
              Track Your Study. <span className="gradient-text">Build Better Habits.</span>{' '}
              Stay Consistent.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              A dark, modern productivity dashboard inspired by Notion, Linear,
              Todoist, and GitHub — designed to feel fully functional even
              without backend connectivity.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/signup" size="lg">
                Get Started
              </Button>
              <Button to="/dashboard" size="lg" variant="secondary">
                View Dashboard
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Card className="p-4">
                <div className="text-xs text-muted">Streak</div>
                <div className="mt-1 flex items-end gap-2">
                  <div className="text-2xl font-semibold text-text">{dashboardData.streakDays}</div>
                  <div className="text-xs text-muted">days</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-xs text-muted">Productivity</div>
                <div className="mt-2">
                  <Progress value={dashboardData.productivityScore} />
                  <div className="mt-2 text-xs text-muted">Score {dashboardData.productivityScore}%</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-xs text-muted">Today</div>
                <div className="mt-1 text-sm font-semibold text-text">4 tasks • 4 habits</div>
                <div className="mt-2 text-xs text-muted">UI-only demo</div>
              </Card>
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-12 grid gap-4 lg:grid-cols-12"
          >
            <motion.div variants={fadeUp} className="lg:col-span-5">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted">Current streak</div>
                    <div className="mt-2 flex items-center gap-2">
                      <Flame className="h-5 w-5 text-warning" />
                      <div className="text-2xl font-semibold text-text">{dashboardData.streakDays} days</div>
                    </div>
                  </div>
                  <Badge variant="success">On track</Badge>
                </div>

                <div className="mt-6 grid gap-3">
                  {dashboardData.habits.slice(0, 3).map((h) => (
                    <div key={h.id} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-text">{h.name}</div>
                        <div className="text-xs text-muted">{h.streak}d streak</div>
                      </div>
                      <div className="mt-3">
                        <Progress value={h.progress} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeUp} className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Card className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-muted">Productivity score</div>
                        <div className="mt-1 text-sm font-semibold text-text">
                          Weekly momentum
                        </div>
                      </div>
                      <CircularProgress value={dashboardData.productivityScore} size={76} />
                    </div>
                    <div className="mt-4 text-xs text-muted">
                      Smooth charts • glass cards • responsive layout
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Card className="p-6">
                    <div className="text-xs text-muted">Graph preview</div>
                    <div className="mt-2 h-28">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={dashboardData.weeklyFocus}>
                          <defs>
                            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="hsl(var(--accent2))" stopOpacity={0.55} />
                              <stop offset="100%" stopColor="hsl(var(--accent2))" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <Tooltip content={<GlassTooltip />} />
                          <Area
                            type="monotone"
                            dataKey="hours"
                            name="Focus (hrs)"
                            stroke="hsl(var(--accent2))"
                            fill="url(#g1)"
                            strokeWidth={2}
                            isAnimationActive
                            animationDuration={900}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-3 text-xs text-muted">
                      Focus hours across the week
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Card className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-muted">Habit tracker</div>
                        <div className="mt-1 text-sm font-semibold text-text">
                          Weekly consistency
                        </div>
                      </div>
                      <Sparkles className="h-5 w-5 text-accent" />
                    </div>
                    <div className="mt-4 grid grid-cols-7 gap-1">
                      {[1, 1, 0, 1, 1, 1, 0].map((v, i) => (
                        <div
                          key={i}
                          className={
                            v
                              ? 'h-8 rounded-xl bg-accent/25 ring-1 ring-accent/30'
                              : 'h-8 rounded-xl bg-white/5 ring-1 ring-white/10'
                          }
                        />
                      ))}
                    </div>
                    <div className="mt-3 text-xs text-muted">
                      Toggle UI + streak indicators
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Card className="p-6">
                    <div className="text-xs text-muted">Analytics preview</div>
                    <div className="mt-2 flex items-center gap-4">
                      <div className="h-20 w-20">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={previewPie}
                              dataKey="value"
                              innerRadius={24}
                              outerRadius={34}
                              paddingAngle={2}
                              stroke="rgba(255,255,255,0.10)"
                              isAnimationActive
                              animationDuration={900}
                            >
                                {previewPie.map((_, idx) => (
                                  <Cell
                                    key={`cell-${idx}`}
                                    fill={
                                      idx === 0
                                        ? 'hsl(var(--accent))'
                                        : 'hsl(var(--accent2))'
                                    }
                                    fillOpacity={0.85}
                                  />
                                ))}
                            </Pie>
                            <Tooltip content={<GlassTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="text-sm text-muted">
                        Bar • Pie • Line charts with smooth motion.
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-muted">
                      Recharts + Framer Motion
                    </div>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
        >
          <motion.div variants={fadeUp}>
            <h2 className="text-2xl font-semibold text-text md:text-3xl">
              Features built for consistency
            </h2>
            <p className="mt-2 max-w-2xl text-muted">
              Everything you need to demo a professional productivity product —
              with glass UI, gradients, rounded cards, and smooth navigation.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Timer,
                title: 'Study Tracker',
                desc: 'Tasks, categories, progress, and streak badges — UI-first.',
              },
              {
                icon: Sparkles,
                title: 'Habit Tracker',
                desc: 'Toggle completion, view weekly consistency bars, track streaks.',
              },
              {
                icon: BarChart3,
                title: 'Analytics',
                desc: 'Recharts dashboards with animated bar/pie/line charts.',
              },
              {
                icon: CalendarDays,
                title: 'Calendar Heatmap',
                desc: 'GitHub-style productivity calendar (green active days).',
              },
              {
                icon: Layers,
                title: 'Modern Dashboard',
                desc: 'Rounded cards, soft shadows, gradients, clean typography.',
              },
              {
                icon: Shield,
                title: 'Frontend-only',
                desc: 'No backend required — perfect for college presentations.',
              },
            ].map((f) => (
              <motion.div key={f.title} variants={fadeUp}>
                <Card className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                      <f.icon className="h-5 w-5 text-accent" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-text">
                        {f.title}
                      </div>
                      <div className="text-sm text-muted">{f.desc}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <Card className="overflow-hidden p-0">
          <div className="grid gap-6 p-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold text-text">
                Analytics that feels real
              </h3>
              <p className="mt-2 text-muted">
                Animated charts, smart-looking metrics, and polished UI cards —
                all powered by dummy data.
              </p>

              <div className="mt-6 grid gap-3">
                {[
                  'Weekly performance insights',
                  'Study distribution breakdown',
                  'Trends, heatmaps, and streaks',
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <span className="text-muted">{t}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <Button to="/analytics" variant="secondary">
                  <BarChart3 className="h-4 w-4" />
                  View Analytics
                </Button>
                <Button to="/dashboard">Open Dashboard</Button>
              </div>
            </div>

            <div className="h-64 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dashboardData.weeklyFocus}>
                  <defs>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip content={<GlassTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    name="Focus (hrs)"
                    stroke="hsl(var(--accent))"
                    fill="url(#g2)"
                    strokeWidth={2}
                    isAnimationActive
                    animationDuration={900}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-semibold text-text md:text-3xl">
          Loved by busy students
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Testimonials are dummy too — but the UI polish is real.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              name: 'Aanya',
              role: 'CSE Student',
              quote:
                'The dashboard design looks premium — perfect for project demos.',
            },
            {
              name: 'Rohan',
              role: 'DSA Learner',
              quote:
                'Charts + heatmap make it feel like a real productivity app.',
            },
            {
              name: 'Meera',
              role: 'Habit Builder',
              quote:
                'The habit cards and streak UI look super modern and smooth.',
            },
          ].map((t) => (
            <Card key={t.name} className="p-6">
              <div className="text-sm text-muted">“{t.quote}”</div>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-r from-accent/70 to-accent2/60 text-xs font-semibold text-black">
                  {t.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <div className="text-sm font-semibold text-text">{t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-semibold text-text md:text-3xl">FAQ</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Quick answers about this frontend-only demo.
        </p>

        <div className="mt-8 grid gap-3">
          {faqs.map((f, idx) => (
            <FaqItem
              key={f.q}
              open={openFaq === idx}
              onToggle={() => setOpenFaq((s) => (s === idx ? -1 : idx))}
              q={f.q}
              a={f.a}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
