// TODO: reemplazar por el número real de WhatsApp de MYN (formato: código país + área + número, sin + ni espacios)
export const WHATSAPP_NUMBER = '5491100000000'
export const INSTAGRAM_HANDLE = '@my.n.oficial'
export const INSTAGRAM_URL = 'https://instagram.com/my.n.oficial'
export const SITE_NAME = 'MYN Tecnología'

export function buildWhatsappLink(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
