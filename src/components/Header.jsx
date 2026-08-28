import { useState } from 'react'
import Logo from './Logo'
import Icon from './Icon'
import { buildWhatsappLink } from '../config'

const links = [
  { href: '#combos', label: 'Combos' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header id="top" className="sticky top-0 z-40 bg-bg/85 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Logo />

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-text-dim">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-cyan transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsappLink('Hola! Quiero hacer un pedido en MYN Tecnología.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-whatsapp hover:brightness-110 transition text-white text-sm font-semibold px-4 py-2 rounded-full"
          >
            <Icon name="whatsapp" className="w-4 h-4" />
            Hacer Pedido
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-border text-text"
            aria-label="Abrir menú"
          >
            <Icon name={open ? 'close' : 'menu'} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-bg px-4 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-text-dim hover:text-cyan">
              {l.label}
            </a>
          ))}
          <a
            href={buildWhatsappLink('Hola! Quiero hacer un pedido en MYN Tecnología.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-whatsapp text-white text-sm font-semibold px-4 py-2 rounded-full"
          >
            <Icon name="whatsapp" className="w-4 h-4" />
            Hacer Pedido
          </a>
        </div>
      )}
    </header>
  )
}
