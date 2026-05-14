import { motion } from 'framer-motion'
import {
  Award,
  Clock3,
  Flame,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { pageMotion } from '../animations/motion.js'
import { Badge } from '../components/ui/Badge.jsx'
import { Card } from '../components/ui/Card.jsx'
import { dummyUser } from '../dummyData/user.js'

export function Profile() {
  return (
    <motion.div {...pageMotion} className="grid gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">
            Profile
          </h1>
          <div className="mt-1 text-sm text-muted">Your progress snapshot</div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-4">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-white/5 text-lg font-semibold text-text ring-1 ring-white/10">
              {dummyUser.avatarInitials}
            </div>
            <div>
              <div className="text-lg font-semibold text-text">
                {dummyUser.name}
              </div>
              <div className="mt-1 text-sm text-muted">{dummyUser.tagline}</div>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge variant="success">Consistent</Badge>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-8">
          <div className="text-sm font-semibold text-text">Stats</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted">Study hours</div>
                <Clock3 className="h-4 w-4 text-accent" />
              </div>
              <div className="mt-2 text-2xl font-semibold text-text">
                {dummyUser.totalStudyHours}
              </div>
            </div>
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted">Score</div>
                <TrendingUp className="h-4 w-4 text-accent2" />
              </div>
              <div className="mt-2 text-2xl font-semibold text-text">
                {dummyUser.productivityScore}%
              </div>
            </div>
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted">Best streak</div>
                <Flame className="h-4 w-4 text-warning" />
              </div>
              <div className="mt-2 text-2xl font-semibold text-text">
                {dummyUser.bestStreak}d
              </div>
            </div>
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted">Consistency</div>
                <Sparkles className="h-4 w-4 text-accent" />
              </div>
              <div className="mt-2 text-2xl font-semibold text-text">
                {dummyUser.monthlyConsistency}%
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-12">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted">Achievements</div>
              <div className="mt-1 text-sm font-semibold text-text">
                Recent milestones
              </div>
            </div>
            <Award className="h-5 w-5 text-accent2" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dummyUser.achievements.map((a) => (
              <div
                key={a.id}
                className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <div className="text-sm font-semibold text-text">
                    {a.title}
                  </div>
                </div>
                <div className="mt-2 text-sm text-muted">{a.note}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
