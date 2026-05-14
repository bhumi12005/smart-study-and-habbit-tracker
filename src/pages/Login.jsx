import { motion } from 'framer-motion'
import { GitBranch, Globe, Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { pageMotion } from '../animations/motion.js'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Input } from '../components/ui/Input.jsx'

export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)

  function onSubmit(e) {
    e.preventDefault()
    toast.success('Logged in (demo)')
    navigate('/dashboard')
  }

  return (
    <motion.div {...pageMotion} className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-8">
          <div className="inline-flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <Lock className="h-5 w-5 text-accent" />
            </span>
            <div>
              <div className="text-xl font-semibold text-text">Welcome back</div>
              <div className="text-sm text-muted">Login to your dashboard</div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-8 grid gap-4">
            <div className="group">
              <div className="mb-2 text-xs font-medium text-muted">Email</div>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="student@example.com"
                  className="pl-10"
                  required
                />
                <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent/0 to-accent2/0 opacity-0 blur transition group-focus-within:opacity-100 group-focus-within:from-accent/25 group-focus-within:to-accent2/20" />
              </div>
            </div>

            <div className="group">
              <div className="mb-2 text-xs font-medium text-muted">Password</div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  required
                />
                <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent/0 to-accent2/0 opacity-0 blur transition group-focus-within:opacity-100 group-focus-within:from-accent/25 group-focus-within:to-accent2/20" />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm text-muted">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 bg-white/10"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => toast('Password reset UI only')}
                className="text-sm text-muted hover:text-text"
              >
                Forgot password?
              </button>
            </div>

            <Button size="lg" className="w-full" type="submit">
              Login
            </Button>

            <div className="relative my-2">
              <div className="h-px bg-white/10" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-bg px-3 text-xs text-muted">
                or
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => toast('Google login (UI only)')}
              >
                <Globe className="h-4 w-4" />
                Google
              </Button>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => toast('GitHub login (UI only)')}
              >
                <GitBranch className="h-4 w-4" />
                GitHub
              </Button>
            </div>

            <div className="text-center text-sm text-muted">
              New here?{' '}
              <Link to="/signup" className="text-text hover:underline">
                Create an account
              </Link>
            </div>
          </form>
        </Card>

        <Card className="relative overflow-hidden p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-accent2/15" />
          <div className="relative">
            <div className="text-sm font-semibold text-text">
              Your dashboard, beautifully organized.
            </div>
            <div className="mt-2 text-sm text-muted">
              Smooth navigation, modern charts, and glass UI — ready for
              presentations.
            </div>

            <div className="mt-8 grid gap-4">
              <div className="glass rounded-3xl p-5">
                <div className="text-xs text-muted">Today’s focus</div>
                <div className="mt-1 text-2xl font-semibold text-text">
                  3h 40m
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div className="h-2 w-[72%] rounded-full bg-gradient-to-r from-accent to-accent2" />
                </div>
              </div>

              <div className="glass rounded-3xl p-5">
                <div className="text-xs text-muted">Streak</div>
                <div className="mt-1 text-2xl font-semibold text-text">12 days</div>
                <div className="mt-2 text-sm text-muted">
                  Keep it going — consistency wins.
                </div>
              </div>
            </div>
          </div>

          <motion.div
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent/20 blur-3xl"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-accent2/20 blur-3xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />
        </Card>
      </div>
    </motion.div>
  )
}
