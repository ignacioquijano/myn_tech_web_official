import { useEffect, useMemo, useState } from 'react'
import CategoryFilter from './CategoryFilter'
import ProductCard from './ProductCard'
import { subscribeToProducts } from '../services/products'

export default function ProductsSection() {
  const [active, setActive] = useState('todos')
  const [products, setProducts] = useState([])

  useEffect(() => subscribeToProducts(setProducts), [])

  const filtered = useMemo(() => {
    if (active === 'todos') return products
    return products.filter((p) => p.category === active)
  }, [active, products])

  function handleChange(id) {
    if (id === 'combos') {
      document.getElementById('combos')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    setActive(id)
  }

  return (
    <section id="catalogo" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-text">
            Más <span className="text-gradient">vendidos</span>
          </h2>
          <p className="text-text-dim mt-1">Stock real, actualizado cada semana</p>
        </div>
        <span className="text-sm text-text-dim">{filtered.length} productos con stock</span>
      </div>

      <div className="mb-8">
        <CategoryFilter active={active} onChange={handleChange} products={products} />
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="text-text-dim text-center py-16">Todavía no hay productos en esta categoría.</p>
      )}
    </section>
  )
}
