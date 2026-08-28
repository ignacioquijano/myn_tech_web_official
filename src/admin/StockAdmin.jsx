import { useEffect, useState } from 'react'
import { subscribeToProductsAdmin } from '../services/products'
import { categories } from '../data'

const COLOR_HEX = {
  rojo: '#ef4444',
  azul: '#3b82f6',
  celeste: '#38bdf8',
  negro: '#111827',
  blanco: '#f9fafb',
  rosa: '#ec4899',
  verde: '#22c55e',
  amarillo: '#eab308',
  morado: '#a855f7',
  violeta: '#a855f7',
  gris: '#6b7280',
  dorado: '#d4af37',
  plateado: '#c0c0c0',
  naranja: '#f97316',
  marron: '#92400e',
  beige: '#e7d3b0',
}

function swatchHex(colorName = '') {
  const key = colorName.trim().toLowerCase()
  if (!key || key.includes('transparente')) return null
  for (const [name, hex] of Object.entries(COLOR_HEX)) {
    if (key.includes(name)) return hex
  }
  return '#9aa5c3'
}

function ColorSwatch({ color }) {
  const hex = swatchHex(color)
  if (hex === null) {
    return (
      <span
        className="w-4 h-4 rounded-full border border-border shrink-0"
        style={{ background: 'repeating-conic-gradient(#2a3350 0% 25%, transparent 0% 50%) 0 0/8px 8px' }}
      />
    )
  }
  return <span className="w-4 h-4 rounded-full border border-border shrink-0" style={{ backgroundColor: hex }} />
}

function stockTone(stock) {
  if (stock <= 0) return 'text-red-400'
  if (stock <= 2) return 'text-sky'
  return 'text-text-dim'
}

function stockLabel(stock) {
  return stock <= 0 ? 'Sin stock' : `${stock} u.`
}

function FundaGroup({ title, items }) {
  return (
    <div>
      <h2 className="font-display font-bold text-lg mb-3">{title}</h2>
      {!items.length && <p className="text-text-dim text-sm">Todavía no cargaste ninguna.</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((p) => {
          const stock = p.stock ?? 0
          return (
            <div key={p.id} className="border border-border bg-surface rounded-xl p-4 flex items-center gap-3">
              <ColorSwatch color={p.color} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{p.color || 'Sin color especificado'}</p>
                <p className="text-xs text-text-dim truncate">{p.name}</p>
              </div>
              <span className={`text-sm font-bold shrink-0 ${stockTone(stock)}`}>{stockLabel(stock)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function StockAdmin() {
  const [products, setProducts] = useState([])

  useEffect(() => subscribeToProductsAdmin(setProducts), [])

  const fundas = products.filter((p) => p.category === 'fundas')
  const silicona = fundas.filter((p) => p.caseType === 'silicona')
  const transparente = fundas.filter((p) => p.caseType === 'transparente')
  const otrasFundas = fundas.filter((p) => p.caseType !== 'silicona' && p.caseType !== 'transparente')
  const otros = products.filter((p) => p.category !== 'fundas')

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="font-display font-extrabold text-xl">Stock</h1>
        <p className="text-text-dim text-sm mt-1">Colores y cantidades disponibles de cada producto.</p>
      </div>

      <FundaGroup title="Fundas de silicona" items={silicona} />
      <FundaGroup title="Fundas transparentes" items={transparente} />
      {otrasFundas.length > 0 && <FundaGroup title="Otras fundas" items={otrasFundas} />}

      <div>
        <h2 className="font-display font-bold text-lg mb-3">Resto del catálogo</h2>
        {!otros.length && <p className="text-text-dim text-sm">No hay más productos cargados.</p>}
        <div className="border border-border rounded-2xl overflow-hidden">
          {otros.map((p, i) => {
            const stock = p.stock ?? 0
            return (
              <div
                key={p.id}
                className={`flex items-center justify-between px-4 py-3 text-sm ${i % 2 ? 'bg-surface' : 'bg-bg-soft'}`}
              >
                <div>
                  <span className="text-text">{p.name}</span>
                  <span className="text-text-dim ml-2 text-xs">
                    {categories.find((c) => c.id === p.category)?.label ?? p.category}
                  </span>
                </div>
                <span className={`font-semibold ${stockTone(stock)}`}>{stockLabel(stock)}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
