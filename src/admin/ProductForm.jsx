import { useState } from 'react'
import { categories } from '../data'
import { fileToCompressedDataUrl } from '../utils/image'

const productCategories = categories.filter((c) => c.id !== 'todos' && c.id !== 'combos')

export default function ProductForm({ product, onClose, onSave }) {
  const [name, setName] = useState(product?.name ?? '')
  const [category, setCategory] = useState(product?.category ?? productCategories[0]?.id ?? '')
  const [price, setPrice] = useState(product?.price ?? '')
  const [oldPrice, setOldPrice] = useState(product?.oldPrice ?? '')
  const [badge, setBadge] = useState(product?.badge ?? 'NUEVO')
  const [stock, setStock] = useState(product?.stock ?? 0)
  const [caseType, setCaseType] = useState(product?.caseType ?? 'silicona')
  const [color, setColor] = useState(product?.color ?? '')
  const [imageUrl, setImageUrl] = useState(product?.imageUrl ?? '')
  const [saving, setSaving] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  async function handleFileChange(e) {
    const file = e.target.files?.[0] ?? null
    setError('')
    if (!file) return
    setProcessing(true)
    try {
      const dataUrl = await fileToCompressedDataUrl(file)
      setImageUrl(dataUrl)
    } catch (err) {
      setError(err.message)
    } finally {
      setProcessing(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onSave({
        name,
        category,
        price: Number(price),
        oldPrice: oldPrice ? Number(oldPrice) : null,
        badge,
        stock: Number(stock) || 0,
        caseType: category === 'fundas' ? caseType : null,
        color: category === 'fundas' ? color.trim() : '',
        imageUrl,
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
        <h2 className="font-display font-extrabold text-lg">{product ? 'Editar producto' : 'Nuevo producto'}</h2>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Nombre</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Categoría</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
          >
            {productCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-dim">Precio</label>
            <input
              required
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-dim">Precio anterior</label>
            <input
              type="number"
              min="0"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-dim">Etiqueta</label>
            <select
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
            >
              <option value="NUEVO">NUEVO</option>
              <option value="SELLADO">SELLADO</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-dim">Stock (unidades)</label>
            <input
              type="number"
              min="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
            />
          </div>
        </div>

        {category === 'fundas' && (
          <div className="grid grid-cols-2 gap-3 border border-border rounded-lg p-3 bg-bg-soft/50">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-text-dim">Tipo de funda</label>
              <select
                value={caseType}
                onChange={(e) => setCaseType(e.target.value)}
                className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
              >
                <option value="silicona">Silicona</option>
                <option value="transparente">Transparente</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-text-dim">Color</label>
              <input
                placeholder="Ej: Rojo, Negro, Celeste..."
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="bg-bg-soft border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-cyan/50"
              />
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-dim">Foto (desde tu celu o compu, opcional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="text-sm text-text-dim file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:bg-bg-soft file:text-text file:text-xs"
          />
          {processing && <p className="text-[11px] text-cyan">Procesando foto…</p>}
          {imageUrl && !processing && (
            <img src={imageUrl} alt="Vista previa" className="mt-1 w-24 h-24 rounded-lg object-cover border border-border" />
          )}
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving || processing}
            className="flex-1 bg-gradient-brand text-white text-sm font-semibold px-4 py-2.5 rounded-full disabled:opacity-60"
          >
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-border text-sm font-semibold px-4 py-2.5 rounded-full hover:border-cyan/50 transition-colors"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}
