import { Plus } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Outlet } from 'react-router-dom'
import { AppSidebar } from '../components/layout/AppSidebar.jsx'
import { AppTopbar } from '../components/layout/AppTopbar.jsx'

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-72">
        <AppTopbar onOpenSidebar={() => setSidebarOpen(true)} />

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <Outlet />
        </main>

        <button
          type="button"
          onClick={() => toast.success('Quick add (UI demo)')}
          className="fixed bottom-6 right-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-accent to-accent2 text-black shadow-soft transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          aria-label="Quick add"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
