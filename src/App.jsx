import { Toaster } from 'react-hot-toast'
import { AppRoutes } from './routes/AppRoutes.jsx'

export default function App() {
  return (
    <>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2800,
          style: {
            background: 'rgba(15, 16, 25, 0.85)',
            color: 'rgba(255,255,255,0.92)',
            border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(10px)',
          },
        }}
      />
    </>
  )
}
