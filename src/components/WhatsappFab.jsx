import Icon from './Icon'
import { buildWhatsappLink } from '../config'

export default function WhatsappFab() {
  return (
    <a
      href={buildWhatsappLink('Hola! Quiero hacer una consulta en MYN Tecnología.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid place-items-center w-14 h-14 rounded-full bg-whatsapp text-white shadow-lg shadow-black/30 hover:brightness-110 transition"
    >
      <Icon name="whatsapp" className="w-7 h-7" />
    </a>
  )
}
