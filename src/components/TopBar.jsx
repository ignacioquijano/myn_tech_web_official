const items = ['Envíos a todo el país', 'Transferencia / Efectivo', 'Nuevo stock cada semana']

export default function TopBar() {
  const loop = [...items, ...items]
  return (
    <div className="bg-bg-soft border-b border-border overflow-hidden">
      <div className="flex whitespace-nowrap py-1.5 animate-marquee w-max">
        {loop.map((text, i) => (
          <span key={i} className="text-[11px] tracking-wide text-text-dim px-6">
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
