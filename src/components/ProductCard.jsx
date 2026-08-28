import Icon from './Icon'
import { buildWhatsappLink } from '../config'
import { recordOrder } from '../services/orders'

const money = (n) => `$${Number(n).toLocaleString('es-AR')}`

export default function ProductCard({ product }) {
  const message = `Hola! Quiero consultar por ${product.name} (${money(product.price)}).`

  function handleOrderClick() {
    recordOrder({
      items: [{ name: product.name, price: product.price, qty: 1 }],
      total: product.price,
      source: 'catalogo',
    })
  }

  return (
    <div className="group rounded-2xl border border-border bg-surface overflow-hidden flex flex-col hover:border-cyan/40 transition-colors">
      <div className="relative aspect-square bg-bg-soft grid place-items-center overflow-hidden">
        {product.badge && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-wide text-bg bg-sky px-2 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <Icon name={product.icon ?? 'grid'} className="w-14 h-14 text-text-dim group-hover:text-cyan transition-colors" />
        )}
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-medium text-text leading-snug line-clamp-2">{product.name}</h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div>
            <span className="block font-display font-bold text-lg text-text">{money(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-text-dim line-through">{money(product.oldPrice)}</span>
            )}
          </div>
          <a
            href={buildWhatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOrderClick}
            className="grid place-items-center w-9 h-9 rounded-full bg-whatsapp text-white shrink-0 hover:brightness-110 transition"
            aria-label={`Consultar ${product.name} por WhatsApp`}
          >
            <Icon name="whatsapp" className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  )
}
