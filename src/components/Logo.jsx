import Icon from './Icon'

export default function Logo({ compact = false }) {
  return (
    <a href="#top" className="flex items-center gap-3 shrink-0">
      <span className="relative grid place-items-center w-11 h-11 rounded-full ring-gradient p-[2px]">
        <span className="grid place-items-center w-full h-full rounded-full bg-bg-soft">
          <Icon name="bolt" className="w-5 h-5 text-cyan" />
        </span>
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-display font-extrabold text-lg tracking-wide text-text">MYN</span>
          <span className="block text-[10px] tracking-[0.25em] text-text-dim -mt-0.5">TECNOLOGÍA</span>
        </span>
      )}
    </a>
  )
}
