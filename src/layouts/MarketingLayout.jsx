import { Outlet } from 'react-router-dom'
import { MarketingNavbar } from '../components/layout/MarketingNavbar.jsx'

export function MarketingLayout() {
  return (
    <div className="min-h-screen">
      <MarketingNavbar />
      <Outlet />
    </div>
  )
}
