import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout.jsx'
import { MarketingLayout } from '../layouts/MarketingLayout.jsx'
import { Analytics } from '../pages/Analytics.jsx'
import { Calendar } from '../pages/Calendar.jsx'
import { Dashboard } from '../pages/Dashboard.jsx'
import { HabitTracker } from '../pages/HabitTracker.jsx'
import { Landing } from '../pages/Landing.jsx'
import { Login } from '../pages/Login.jsx'
import { NotFound } from '../pages/NotFound.jsx'
import { Profile } from '../pages/Profile.jsx'
import { Settings } from '../pages/Settings.jsx'
import { Signup } from '../pages/Signup.jsx'
import { StudyTracker } from '../pages/StudyTracker.jsx'

export function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/study-tracker" element={<StudyTracker />} />
          <Route path="/habit-tracker" element={<HabitTracker />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}
