import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import PublicSite from './pages/PublicSite'

const AdminApp = lazy(() => import('./admin/AdminApp'))

function AdminFallback() {
  return <div className="min-h-screen grid place-items-center bg-bg text-text-dim text-sm">Cargando panel…</div>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<AdminFallback />}>
            <AdminApp />
          </Suspense>
        }
      />
    </Routes>
  )
}
