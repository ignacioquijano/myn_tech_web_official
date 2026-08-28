import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isFirebaseConfigured } from '../firebase'
import Logo from '../components/Logo'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/admin')
    } catch {
      setError('Email o contraseña incorrectos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text grid place-items-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-surface border border-border rounded-2xl p-8 flex flex-col gap-4"
      >
        <div className="flex justify-center mb-2">
          <Logo />
        </div>
        <h1 className="font-display font-extrabold text-lg text-center">Panel de administración</h1>

        {!isFirebaseConfigured && (
          <p className="text-xs text-sky bg-sky/10 border border-sky/20 rounded-lg p-3 leading-relaxed">
            Firebase todavía no está configurado. Completá las variables <code>VITE_FIREBASE_*</code> en{' '}
            <code>.env.local</code> y creá un usuario en Firebase Authentication para poder ingresar.
          </p>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-bg-soft border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-cyan/50"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Contraseña</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-bg-soft border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-cyan/50"
          />
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-gradient-brand text-white font-semibold text-sm px-4 py-2.5 rounded-full disabled:opacity-60"
        >
          {loading ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}
