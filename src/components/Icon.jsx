const paths = {
  sparkle: 'M12 2l1.8 5.8L20 10l-6.2 2.2L12 18l-1.8-5.8L4 10l6.2-2.2L12 2z',
  gift: 'M20 8h-2.2a3 3 0 0 0-4.8-3.4A3 3 0 0 0 8.2 8H6a2 2 0 0 0-2 2v1h16v-1a2 2 0 0 0-2-2zM4 12v7a2 2 0 0 0 2 2h5v-9H4zm9 9h5a2 2 0 0 0 2-2v-7h-7v9zM10 8h1.5V6a1.5 1.5 0 1 0-1.5 1.5V8zm4 0h-1.5V6A1.5 1.5 0 1 1 14 7.5V8z',
  plug: 'M8 2v6M16 2v6M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v4M9 22h6',
  cable: 'M6 3v5a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v7M6 3H4v0a2 2 0 0 0 2 2h0zM6 3h2M18 21h2a2 2 0 0 0 0-4h0a2 2 0 0 0-2 2v2z',
  battery: 'M3 9h13a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM18 11h1a1.5 1.5 0 0 1 0 3h-1M10 10.5 8 13h2.5L9 15.5',
  case: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 5h4',
  headphones: 'M4 13v-1a8 8 0 0 1 16 0v1M4 13a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H4zM20 13a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1z',
  grid: 'M4 4h6v6H4V4zM14 4h6v6h-6V4zM4 14h6v6H4v-6zM14 14h6v6h-6v-6z',
  check: 'M20 6 9 17l-5-5',
  whatsapp:
    'M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 6.9 12.1l.3.9-.9-.3A8 8 0 1 1 12 4Zm-3.2 3.9c-.2 0-.5 0-.7.4-.2.4-.9 1-.9 2.3 0 1.3 1 2.6 1.1 2.8.1.2 2 3.1 4.8 4.2 2.4 1 2.9.8 3.4.7.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.4-.3-.2-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5C9.9 9 9.4 7.9 9.1 7.9Z',
  instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.2A4.8 4.8 0 1 1 7.2 12 4.8 4.8 0 0 1 12 7.2Zm0 2A2.8 2.8 0 1 0 14.8 12 2.8 2.8 0 0 0 12 9.2ZM17.5 6a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z',
  bolt: 'M13 2 4 14h6l-1 8 9-12h-6l1-8z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M18 6 6 18M6 6l12 12',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35',
}

const strokeIcons = new Set(['plug', 'cable', 'battery', 'case', 'headphones', 'menu', 'close', 'search'])

export default function Icon({ name, className = 'w-5 h-5' }) {
  const d = paths[name]
  if (!d) return null
  const isStroke = strokeIcons.has(name)
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={isStroke ? 'none' : 'currentColor'}
      stroke={isStroke ? 'currentColor' : 'none'}
      strokeWidth={isStroke ? 1.8 : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  )
}
