import { motion } from 'framer-motion'
import { Lock, Mail, User } from 'lucide-react'
import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { pageMotion } from '../animations/motion.js'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Input } from '../components/ui/Input.jsx'
import { Progress } from '../components/ui/Progress.jsx'

function strengthScore(password) {
  let score = 0
  if (password.length >= 8) score += 25
  if (/[A-Z]/.test(password)) score += 25
  if (/[0-9]/.test(password)) score += 25
  if (/[^A-Za-z0-9]/.test(password)) score += 25
  return score
}

function strengthLabel(score) {
  if (score >= 75) return 'Strong'
  if (score >= 50) return 'Good'
  if (score >= 25) return 'Weak'
  return 'Very weak'
}

export function Signup() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  const score = useMemo(() => strengthScore(password), [password])
  const label = useMemo(() => strengthLabel(score), [score])
  const mismatch = confirm.length > 0 && confirm !== password

  function onSubmit(e) {
    e.preventDefault()
    toast.success('Account created (demo)')
    navigate('/dashboard')
  }

  return (
    <motion.div {...pageMotion} className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-8">
          <div className="text-xl font-semibold text-text">Create account</div>
          <div className="mt-1 text-sm text-muted">
            Signup to start tracking study + habits (UI only).
          </div>

          <form onSubmit={onSubmit} className="mt-8 grid gap-4">
            <div className="group">
              <div className="mb-2 text-xs font-medium text-muted">Name</div>
              <div className="relative">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="pl-10"
                  required
                />
                <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent/0 to-accent2/0 opacity-0 blur transition group-focus-within:opacity-100 group-focus-within:from-accent/25 group-focus-within:to-accent2/20" />
              </div>
            </div>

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
                  placeholder="Create a strong password"
                  className="pl-10"
                  required
                />
                <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent/0 to-accent2/0 opacity-0 blur transition group-focus-within:opacity-100 group-focus-within:from-accent/25 group-focus-within:to-accent2/20" />
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="text-muted">Password strength</div>
                  <div className="font-medium text-text">{label}</div>
                </div>
                <div className="mt-2">
                  <Progress value={score} />
                </div>
              </div>
            </div>

            <div className="group">
              <div className="mb-2 text-xs font-medium text-muted">
                Confirm password
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  type="password"
                  placeholder="Repeat password"
                  className="pl-10"
                  required
                />
                <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent/0 to-accent2/0 opacity-0 blur transition group-focus-within:opacity-100 group-focus-within:from-accent/25 group-focus-within:to-accent2/20" />
              </div>
              {mismatch ? (
                <div className="mt-2 text-xs text-danger">Passwords do not match</div>
              ) : null}
            </div>

            <Button size="lg" className="w-full" type="submit">
              Signup
            </Button>

            <div className="text-center text-sm text-muted">
              Already have an account?{' '}
              <Link to="/login" className="text-text hover:underline">
                Login
              </Link>
            </div>
          </form>
        </Card>

        <Card className="relative overflow-hidden p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-accent2/15" />
          <div className="relative">
            <div className="text-sm font-semibold text-text">
              Demo-ready UI with modern polish
            </div>
            <p className="mt-2 text-sm text-muted">
              Glassmorphism, gradients, rounded cards, smooth transitions, and
              charts — built to impress.
            </p>

            <div className="mt-8 grid gap-4">
              <div className="glass rounded-3xl p-5">
                <div className="text-xs text-muted">What you’ll get</div>
                <div className="mt-3 grid gap-2 text-sm text-muted">
                  <div>• Dashboard with streak + score</div>
                  <div>• Study tracker + draggable tasks UI</div>
                  <div>• Habit tracker + weekly consistency</div>
                  <div>• Analytics charts + heatmaps</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-accent2/20 blur-3xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </Card>
      </div>
    </motion.div>
  )
}
