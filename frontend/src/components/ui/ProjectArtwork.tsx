import { splitTitle } from '../../lib/format'

/** Capa tipográfica para projectos ainda sem imagem: o nome do projecto, em grande. */
export function ProjectArtwork({ title, className = '' }: { title: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`@container flex items-end bg-accent p-[6%] text-coffee-950 ${className}`}>
      <span className="font-display text-[16cqw] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance">
        {splitTitle(title).name}
      </span>
    </div>
  )
}
