import { useState } from 'react'

export default function ComboForm({ combo, onClose, onSave }) {
  const [title, setTitle] = useState(combo?.title ?? '')
  const [subtitle, setSubtitle] = useState(combo?.subtitle ?? 'Carga rápida, segura y original')
  const [items, setItems] = useState(combo?.items?.join(', ') ?? '')
  const [price, setPrice] = useState(combo?.price ?? '')
  const [tag, setTag] = useState(combo?.tag ?? 'PRECIO ESPECIAL')
  const [badges, setBadges] = useState(combo?.badges?.join(', ') ?? '100% ORIGINALES, CARGA RÁPIDA')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSave({
        title,
        subtitle,
        items: items.split(',').map((s) => s.trim()).filter(Boolean),
        price: Number(price),
        tag,
        badges: badges.split(',').map((s) => s.trim()).filter(Boolean),
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center px-4 py-8 overflow-y-auto" onClick={onClose}>
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 flex flex-col gap-3"
      >
        <h2 className="font-display font-extrabold text-lg">{combo ? 'Editar combo' : 'Nuevo combo'}</h2>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Título (ej: Combo #1)</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Subtítulo</label>
          <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Productos incluidos (separados por coma)</label>
          <input required value={items} onChange={(e) => setItems(e.target.value)} placeholder="Cargador Apple 20W, Cable USB-C a Lightning" className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Precio</label>
          <input required type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Etiqueta de precio</label>
          <input value={tag} onChange={(e) => setTag(e.target.value)} className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Badges (separados por coma)</label>
          <input value={badges} onChange={(e) => setBadges(e.target.value)} className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50" />
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="flex-1 bg-gradient-brand text-white text-sm font-semibold px-4 py-2.5 rounded-full disabled:opacity-60">
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
          <button type="button" onClick={onClose} className="flex-1 border border-border text-sm font-semibold px-4 py-2.5 rounded-full hover:border-cyan/50 transition-colors">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}
