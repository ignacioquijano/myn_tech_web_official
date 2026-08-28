import Logo from './Logo'
import Icon from './Icon'
import { INSTAGRAM_URL, buildWhatsappLink } from '../config'

export default function Footer() {
  return (
    <footer id="contacto" className="border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col items-center gap-4 text-center">
        <Logo />
        <p className="text-text-dim text-sm">Tecnología multimarca · Apple · Samsung · Motorola</p>
        <div className="flex items-center gap-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text-dim hover:text-cyan transition-colors"
          >
            <Icon name="instagram" className="w-4 h-4" />
            Instagram
          </a>
          <a
            href={buildWhatsappLink('Hola! Quiero hacer una consulta.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text-dim hover:text-whatsapp transition-colors"
          >
            <Icon name="whatsapp" className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
        <p className="text-xs text-text-dim/70">© {new Date().getFullYear()} MYN Tecnología. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
