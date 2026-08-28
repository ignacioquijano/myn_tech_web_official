import Icon from './Icon'
import { buildWhatsappLink } from '../config'
import { recordOrder } from '../services/orders'

export default function Hero() {
  const product = { name: 'Power Bank 5000mAh MagSafe', price: 20000 }

  async function handleOrder() {
    await recordOrder({ items: [{ name: product.name, price: product.price, qty: 1 }], total: product.price, source: 'hero' })
    window.open(buildWhatsappLink(`Hola! Quiero pedir el ${product.name} ($${product.price.toLocaleString('es-AR')}).`), '_blank', 'noopener')
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-brand p-5 sm:p-6 grid sm:grid-cols-[220px_1fr] gap-6 items-center">
        <div className="relative rounded-2xl bg-white/95 aspect-square grid place-items-center overflow-hidden">
          <Icon name="battery" className="w-20 h-20 text-blue-deep" />
        </div>

        <div className="flex flex-col gap-3 text-white">
          <span className="inline-flex w-fit items-center text-[11px] font-bold tracking-wide uppercase bg-white/20 px-3 py-1 rounded-full">
            Oferta del día
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">{product.name}</h1>
          <p className="text-white/80 text-sm">Precio único</p>

          <div className="flex items-end gap-3">
            <span className="font-display font-extrabold text-3xl">$20.000</span>
            <span className="text-white/70 line-through mb-1">$26.000</span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={handleOrder}
              className="inline-flex items-center gap-2 bg-white text-blue-deep font-semibold text-sm px-5 py-2.5 rounded-full hover:brightness-95 transition"
            >
              Agregar al pedido
            </button>
            <a
              href={buildWhatsappLink(`Hola! Quiero consultar por ${product.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/50 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-white/10 transition"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
