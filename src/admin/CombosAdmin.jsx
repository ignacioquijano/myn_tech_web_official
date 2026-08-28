import { useEffect, useState } from 'react'
import { subscribeToCombosAdmin, createCombo, updateCombo, deleteCombo } from '../services/combos'
import ComboForm from './ComboForm'

export default function CombosAdmin() {
  const [combos, setCombos] = useState([])
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => subscribeToCombosAdmin(setCombos), [])

  function openNew() {
    setEditing(null)
    setShowForm(true)
  }

  function openEdit(c) {
    setEditing(c)
    setShowForm(true)
  }

  async function handleDelete(c) {
    if (!confirm(`¿Eliminar "${c.title}"?`)) return
    try {
      await deleteCombo(c.id)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleSave(data) {
    if (editing) await updateCombo(editing.id, data)
    else await createCombo(data)
    setShowForm(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-extrabold text-xl">Combos</h1>
        <button
          onClick={openNew}
          className="bg-gradient-brand text-white text-sm font-semibold px-4 py-2 rounded-full hover:brightness-110 transition"
        >
          + Nuevo combo
        </button>
      </div>

      {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

      {!combos.length && <p className="text-text-dim text-sm">Todavía no cargaste combos.</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {combos.map((c) => (
          <div key={c.id} className="border border-border bg-surface rounded-2xl p-4 flex flex-col gap-2">
            <h3 className="font-display font-extrabold text-gradient">{c.title}</h3>
            <p className="text-xs text-text-dim">{c.items?.join(' + ')}</p>
            <p className="font-display font-bold">${Number(c.price).toLocaleString('es-AR')}</p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => openEdit(c)}
                className="text-xs border border-border rounded-full px-3 py-1.5 hover:border-cyan/50 transition-colors"
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(c)}
                className="text-xs border border-border rounded-full px-3 py-1.5 text-red-400 hover:border-red-400/50 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && <ComboForm combo={editing} onClose={() => setShowForm(false)} onSave={handleSave} />}
    </div>
  )
}
