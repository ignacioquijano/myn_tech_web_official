import Icon from './Icon'
import { categories } from '../data'

function countFor(products, id) {
  if (id === 'todos') return products.length
  if (id === 'combos') return null
  return products.filter((p) => p.category === id).length
}

export default function CategoryFilter({ active, onChange, products }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-3">
      {categories.map((c) => {
        const isActive = active === c.id
        const count = countFor(products, c.id)
        return (
          <button
            key={c.id}
            onClick={() => onChange(c.id)}
            className={`flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center transition-colors ${
              isActive
                ? 'bg-gradient-brand border-transparent text-white'
                : 'border-border bg-surface text-text-dim hover:text-text hover:border-cyan/50'
            }`}
          >
            <span
              className={`grid place-items-center w-11 h-11 rounded-full ${
                isActive ? 'bg-white/15' : 'bg-bg-soft'
              }`}
            >
              <Icon name={c.icon} className="w-5 h-5" />
            </span>
            <span className="text-xs font-semibold leading-tight">{c.label}</span>
            {count !== null && (
              <span className={`text-[11px] ${isActive ? 'text-white/80' : 'text-text-dim/70'}`}>{count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
