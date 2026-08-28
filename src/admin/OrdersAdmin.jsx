import { useEffect, useState } from 'react'
import { subscribeToOrders, setOrderStatus } from '../services/orders'

const statusLabel = { nuevo: 'Nuevo', visto: 'Visto', completado: 'Completado' }
const statusColor = {
  nuevo: 'bg-cyan/15 text-cyan',
  visto: 'bg-sky/15 text-sky',
  completado: 'bg-white/10 text-text-dim',
}

export default function OrdersAdmin() {
  const [orders, setOrders] = useState([])

  useEffect(() => subscribeToOrders(setOrders), [])

  return (
    <div>
      <h1 className="font-display font-extrabold text-xl mb-6">Pedidos</h1>

      {!orders.length && <p className="text-text-dim text-sm">Todavía no llegaron pedidos.</p>}

      <div className="flex flex-col gap-3">
        {orders.map((o) => (
          <div
            key={o.id}
            className="border border-border bg-surface rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between"
          >
            <div>
              <p className="text-sm font-medium">{o.items?.map((i) => i.name).join(', ')}</p>
              <p className="text-xs text-text-dim">
                {o.createdAt?.toDate ? o.createdAt.toDate().toLocaleString('es-AR') : 'Justo ahora'}
              </p>
              <p className="font-display font-bold mt-1">${Number(o.total ?? 0).toLocaleString('es-AR')}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor[o.status] ?? statusColor.nuevo}`}>
                {statusLabel[o.status] ?? 'Nuevo'}
              </span>
              <select
                value={o.status ?? 'nuevo'}
                onChange={(e) => setOrderStatus(o.id, e.target.value)}
                className="text-xs bg-bg-soft border border-border rounded-full px-2 py-1.5 outline-none"
              >
                <option value="nuevo">Nuevo</option>
                <option value="visto">Visto</option>
                <option value="completado">Completado</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
