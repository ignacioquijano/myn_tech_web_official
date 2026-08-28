import { useEffect, useState } from 'react'
import { subscribeToProductsAdmin } from '../services/products'
import { createProduct, updateProduct, deleteProduct } from '../services/productsAdmin'
import { categories } from '../data'
import ProductForm from './ProductForm'

export default function ProductsAdmin() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => subscribeToProductsAdmin(setProducts), [])

  function openNew() {
    setEditing(null)
    setShowForm(true)
  }

  function openEdit(p) {
    setEditing(p)
    setShowForm(true)
  }

  async function handleDelete(p) {
    if (!confirm(`¿Eliminar "${p.name}"?`)) return
    try {
      await deleteProduct(p.id)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleSave(data) {
    if (editing) await updateProduct(editing.id, data)
    else await createProduct(data)
    setShowForm(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-extrabold text-xl">Productos</h1>
        <button
          onClick={openNew}
          className="bg-gradient-brand text-white text-sm font-semibold px-4 py-2 rounded-full hover:brightness-110 transition"
        >
          + Nuevo producto
        </button>
      </div>

      {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

      {!products.length && <p className="text-text-dim text-sm">Todavía no cargaste productos.</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border border-border bg-surface rounded-2xl p-4 flex flex-col gap-2">
            <div className="aspect-video rounded-xl bg-bg-soft overflow-hidden grid place-items-center">
              {p.imageUrl ? (
                <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-text-dim text-xs">Sin imagen</span>
              )}
            </div>
            <h3 className="text-sm font-medium">{p.name}</h3>
            <p className="text-xs text-text-dim">
              {categories.find((c) => c.id === p.category)?.label ?? p.category}
              {p.color ? ` · ${p.color}` : ''}
            </p>
            <div className="flex items-center justify-between">
              <p className="font-display font-bold">${Number(p.price).toLocaleString('es-AR')}</p>
              <span className={`text-xs font-semibold ${(p.stock ?? 0) <= 0 ? 'text-red-400' : 'text-text-dim'}`}>
                {(p.stock ?? 0) <= 0 ? 'Sin stock' : `${p.stock} u.`}
              </span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => openEdit(p)}
                className="text-xs border border-border rounded-full px-3 py-1.5 hover:border-cyan/50 transition-colors"
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(p)}
                className="text-xs border border-border rounded-full px-3 py-1.5 text-red-400 hover:border-red-400/50 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && <ProductForm product={editing} onClose={() => setShowForm(false)} onSave={handleSave} />}
    </div>
  )
}
