import type { BrandSettings } from './brandSettings'

/** Logótipo do backoffice ou, sem ele, o monograma na cor da marca seguido do nome. */
export function BrandMark({ brand, className = 'h-8 w-auto' }: { brand: BrandSettings; className?: string }) {
  if (brand.logo) {
    return (
      <img
        src={brand.logo.url}
        alt={brand.siteName}
        width={brand.logo.width ?? undefined}
        height={brand.logo.height ?? undefined}
        className={className}
      />
    )
  }

  return (
    <>
      <Monogram className="size-10 sm:size-11" />
      {/* No telemóvel fica só o monograma; o nome continua disponível para leitores de ecrã. */}
      <span className="sr-only sm:not-sr-only">{brand.wordmark}</span>
    </>
  )
}

export function Monogram({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={`shrink-0 ${className}`}>
      <circle cx="24" cy="24" r="24" className="fill-mango-500" />
      <path d="M12.5 35 22 12h4.4l9.1 23h-6l-1.7-4.6h-9L17 35Zm7.9-9.3h5.8l-2.9-8.1Z" className="fill-coffee-950" />
    </svg>
  )
}
