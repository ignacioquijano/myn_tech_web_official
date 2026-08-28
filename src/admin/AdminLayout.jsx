import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/Logo'

const tabs = [
  { to: '/admin', label: 'Productos', end: true },
  { to: '/admin/stock', label: 'Stock', end: false },
  { to: '/admin/combos', label: 'Combos', end: false },
  { to: '/admin/pedidos', label: 'Pedidos', end: false },
]

export default function AdminLayout() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Logo compact />
          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-xs text-text-dim">{user?.email}</span>
            <a href="/" target="_blank" rel="noopener noreferrer" className="text-sm text-text-dim hover:text-cyan transition-colors">
              Ver sitio
            </a>
            <button
              onClick={handleLogout}
              className="text-sm border border-border rounded-full px-4 py-2 hover:border-cyan/50 transition-colors"
            >
              Salir
            </button>
          </div>
        </div>
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-2 pb-3">
          {tabs.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                `text-sm font-medium px-4 py-2 rounded-full transition-colors ${
                  isActive ? 'bg-gradient-brand text-white' : 'text-text-dim hover:text-text'
                }`
              }
            >
              {t.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
