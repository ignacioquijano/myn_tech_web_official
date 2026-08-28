import Icon from './Icon'
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../config'

export default function About() {
  return (
    <section id="nosotros" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 text-center">
        <div className="absolute inset-0 bg-gradient-brand opacity-10" />
        <div className="relative flex flex-col items-center gap-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-text">
            Tecnología <span className="text-gradient">multimarca</span>
          </h2>
          <p className="text-text-dim max-w-lg">
            Apple · Samsung · Motorola. Accesorios originales y de alta calidad, con envíos a todo el país y stock
            nuevo cada semana.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border text-text text-sm font-semibold px-5 py-2.5 rounded-full hover:border-cyan/50 hover:text-cyan transition"
          >
            <Icon name="instagram" className="w-4 h-4" />
            {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
    </section>
  )
}
