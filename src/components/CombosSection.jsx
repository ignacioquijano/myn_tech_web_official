import { useEffect, useState } from 'react'
import ComboCard from './ComboCard'
import { subscribeToCombos } from '../services/combos'

export default function CombosSection() {
  const [combos, setCombos] = useState([])

  useEffect(() => subscribeToCombos(setCombos), [])

  if (!combos.length) return null

  return (
    <section id="combos" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="mb-8">
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-text">
          Nuestros <span className="text-gradient">Combos</span>
        </h2>
        <p className="text-text-dim mt-1">Todo lo que necesitás para cargar tus dispositivos al máximo</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {combos.map((combo) => (
          <ComboCard key={combo.id} combo={combo} />
        ))}
      </div>
    </section>
  )
}
