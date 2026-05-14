import { motion } from 'framer-motion'
import { Bell, Moon, Palette, Sun } from 'lucide-react'
import { useState } from 'react'
import { pageMotion } from '../animations/motion.js'
import { useTheme } from '../components/theme/ThemeProvider.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Toggle } from '../components/ui/Toggle.jsx'
import { cn } from '../utils/cn.js'

function AccentOption({ selected, onClick, label, swatchVar }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-center justify-between rounded-3xl px-4 py-4 text-left ring-1 transition',
        selected
          ? 'bg-white/10 text-text ring-white/20'
          : 'bg-white/5 text-muted ring-white/10 hover:bg-white/10 hover:text-text',
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className="h-3.5 w-3.5 rounded-full"
          style={{ background: `hsl(var(${swatchVar}))` }}
        />
        <div className="text-sm font-semibold">{label}</div>
      </div>
      {selected ? <Badge variant="success">Selected</Badge> : null}
    </button>
  )
}

export function Settings() {
  const { theme, setTheme, accent, setAccent } = useTheme()
  const [notify, setNotify] = useState({
    study: true,
    habits: true,
    weekly: false,
  })

  return (
    <motion.div {...pageMotion} className="grid gap-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-text sm:text-3xl">
            Settings
          </h1>
          <div className="mt-1 text-sm text-muted">
            Personalize theme and notifications (UI-only)
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-accent" />
            <div className="text-sm font-semibold text-text">Appearance</div>
          </div>
          <div className="mt-4 grid gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Toggle
                label="Dark mode"
                checked={theme === 'dark'}
                onChange={(next) => setTheme(next ? 'dark' : 'light')}
              />
              <Badge className="bg-white/5 text-muted ring-1 ring-white/10">
                {theme === 'dark' ? 'Dark' : 'Light'}
              </Badge>
            </div>

            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted">Theme preview</div>
                  <div className="mt-1 text-sm font-semibold text-text">
                    Accent palette
                  </div>
                </div>
                {theme === 'dark' ? (
                  <Moon className="h-5 w-5 text-accent2" />
                ) : (
                  <Sun className="h-5 w-5 text-warning" />
                )}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <AccentOption
                  selected={accent === 'purple'}
                  onClick={() => setAccent('purple')}
                  label="Purple ↔ Blue"
                  swatchVar="--brand-purple"
                />
                <AccentOption
                  selected={accent === 'blue'}
                  onClick={() => setAccent('blue')}
                  label="Blue ↔ Purple"
                  swatchVar="--brand-blue"
                />
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-accent2" />
            <div className="text-sm font-semibold text-text">
              Notifications
            </div>
          </div>
          <div className="mt-4 grid gap-3">
            <Toggle
              label="Study reminders"
              checked={notify.study}
              onChange={(v) => setNotify((p) => ({ ...p, study: v }))}
            />
            <Toggle
              label="Habit nudges"
              checked={notify.habits}
              onChange={(v) => setNotify((p) => ({ ...p, habits: v }))}
            />
            <Toggle
              label="Weekly report"
              checked={notify.weekly}
              onChange={(v) => setNotify((p) => ({ ...p, weekly: v }))}
            />
            <div className="rounded-3xl bg-white/5 p-5 text-sm text-muted ring-1 ring-white/10">
              These toggles are for UI demonstration only.
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
