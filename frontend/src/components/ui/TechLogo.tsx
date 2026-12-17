import { techLogos } from './techLogos'

/** Logótipo de uma tecnologia, na cor da marca. Sem logótipo conhecido, não desenha nada. */
export function TechLogo({ slug, className = '' }: { slug: string | undefined; className?: string }) {
  const path = slug ? techLogos[slug] : undefined
  return path ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 fill-accent ${className}`}>
      <path d={path} />
    </svg>
  ) : null
}
