import Icon from './Icon'
import { buildWhatsappLink } from '../config'
import { recordOrder } from '../services/orders'

const money = (n) => `$${Number(n).toLocaleString('es-AR')}`

export default function ComboCard({ combo }) {
  const message = `Hola! Quiero pedir el ${combo.title} (${combo.items.join(' + ')}) por ${money(combo.price)}.`

  function handleOrderClick() {
    recordOrder({
      items: combo.items.map((name) => ({ name, price: null, qty: 1 })),
      total: combo.price,
      source: `combo:${combo.title}`,
    })
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface flex flex-col">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-brand" />

      <div className="p-5 pb-3">
        <h3 className="font-display font-extrabold text-lg text-gradient">{combo.title}</h3>
        <p className="text-xs text-text-dim mt-1">{combo.subtitle}</p>
      </div>

      <div className="px-5 flex items-center gap-2">
        {combo.items.map((item, i) => (
          <div key={item} className="flex items-center gap-2">
            <div className="w-16 h-16 rounded-xl bg-bg-soft border border-border grid place-items-center text-text-dim">
              <Icon name={i === 0 ? 'plug' : 'cable'} className="w-7 h-7" />
            </div>
            {i < combo.items.length - 1 && <span className="text-cyan font-bold text-lg">+</span>}
          </div>
        ))}
      </div>

      <div className="px-5 pt-3 text-xs text-text-dim space-y-0.5">
        {combo.items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>

      <div className="px-5 pt-4 flex flex-wrap gap-1.5">
        {combo.badges.map((b) => (
          <span key={b} className="text-[10px] font-semibold tracking-wide text-cyan bg-cyan/10 border border-cyan/20 px-2 py-1 rounded-full">
            {b}
          </span>
        ))}
      </div>

      <div className="mt-auto p-5 pt-4 flex items-end justify-between gap-3">
        <div>
          <span className="block text-[10px] font-semibold tracking-wide text-sky uppercase">{combo.tag}</span>
          <span className="font-display font-extrabold text-2xl text-text">{money(combo.price)}</span>
        </div>
        <a
          href={buildWhatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleOrderClick}
          className="inline-flex items-center gap-1.5 bg-gradient-brand text-white text-xs font-semibold px-3.5 py-2 rounded-full hover:brightness-110 transition shrink-0"
        >
          <Icon name="whatsapp" className="w-3.5 h-3.5" />
          Pedir
        </a>
      </div>
    </div>
  )
}
