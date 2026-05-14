import { Reorder, motion } from 'framer-motion'
import { CheckCircle2, Clock3, GripVertical } from 'lucide-react'
import { useMemo, useState } from 'react'
import { pageMotion } from '../animations/motion.js'
import { Badge } from '../components/ui/Badge.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Progress } from '../components/ui/Progress.jsx'
import { cn } from '../utils/cn.js'
import { studyData } from '../dummyData/study.js'

export function StudyTracker() {
  const [taskById, setTaskById] = useState(() =>
    Object.fromEntries(studyData.tasks.map((t) => [t.id, t])),
  )
  const [order, setOrder] = useState(() => studyData.tasks.map((t) => t.id))

  const tasks = useMemo(() => order.map((id) => taskById[id]), [order, taskById])
  const completed = useMemo(
    () => tasks.filter((t) => t.done).length,
    [tasks],
  )
  const progress = useMemo(
    () => (tasks.length ? Math.round((completed / tasks.length) * 100) : 0),
    [completed, tasks.length],
  )

  function toggleTask(id) {
    setTaskById((prev) => ({
      ...prev,
      [id]: { ...prev[id], done: !prev[id].done },
    }))
  }

  return (
    <motion.div {...pageMotion} className="grid gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">
            Study Tracker
          </h1>
          <div className="mt-1 text-sm text-muted">
            Manage study tasks by category (UI-only)
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {studyData.streakBadges.map((b) => (
            <Badge key={b.id} className="bg-white/5 text-muted ring-1 ring-white/10">
              {b.label}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-8">
          <div className="text-sm font-semibold text-text">Categories</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {studyData.categories.map((c) => {
              const pct = Math.round((c.completed / c.total) * 100)
              return (
                <div
                  key={c.id}
                  className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-text">
                      {c.name}
                    </div>
                    <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
                      {c.completed}/{c.total}
                    </Badge>
                  </div>
                  <div className="mt-3">
                    <Progress value={pct} />
                  </div>
                  <div className="mt-2 text-xs text-muted">{pct}% complete</div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4">
          <div className="text-sm font-semibold text-text">Progress</div>
          <div className="mt-2 text-sm text-muted">
            Completed {completed} of {tasks.length} tasks
          </div>
          <div className="mt-4">
            <Progress value={progress} />
          </div>
          <div className="mt-6 grid gap-3">
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="text-xs text-muted">Completed</div>
              <div className="mt-1 text-2xl font-semibold text-text">
                {completed}
              </div>
            </div>
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="text-xs text-muted">Pending</div>
              <div className="mt-1 text-2xl font-semibold text-text">
                {tasks.length - completed}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-12">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted">Task list</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Draggable-style cards
              </div>
            </div>
            <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
              Drag to reorder
            </Badge>
          </div>

          <Reorder.Group
            axis="y"
            values={order}
            onReorder={setOrder}
            className="mt-5 grid gap-3"
          >
            {order.map((id) => {
              const t = taskById[id]
              return (
                <Reorder.Item
                  key={id}
                  value={id}
                  className={cn(
                    'rounded-3xl bg-white/5 p-5 ring-1 ring-white/10',
                    'cursor-grab active:cursor-grabbing',
                  )}
                  whileDrag={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-4">
                    <GripVertical className="mt-1 h-4 w-4 text-muted" />
                    <button
                      type="button"
                      onClick={() => toggleTask(id)}
                      className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-text transition hover:bg-white/10"
                      aria-label="Toggle complete"
                    >
                      <CheckCircle2
                        className={cn(
                          'h-4 w-4',
                          t.done ? 'text-success' : 'text-muted',
                        )}
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <div
                          className={cn(
                            'truncate text-sm font-semibold text-text',
                            t.done && 'line-through opacity-70',
                          )}
                        >
                          {t.title}
                        </div>
                        <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-muted ring-1 ring-white/10">
                          {t.category}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                        <Clock3 className="h-3.5 w-3.5" />
                        {t.duration}
                      </div>
                    </div>
                  </div>
                </Reorder.Item>
              )
            })}
          </Reorder.Group>
        </Card>
      </div>
    </motion.div>
  )
}
