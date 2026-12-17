import { Maximize2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useLocale } from '../../i18n/context'
import { Lightbox, type LightboxImage } from './Lightbox'

/** Torna uma imagem clicável para a ver ampliada, com as restantes do mesmo conjunto. */
export function Zoomable({
  images,
  index = 0,
  label,
  className = 'h-full w-full',
  children,
}: {
  images: LightboxImage[]
  index?: number
  /** Distingue o botão quando há vários na página. */
  label?: string
  className?: string
  children: ReactNode
}) {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        aria-label={label ? `${t.project.zoom}: ${label}` : t.project.zoom}
        onClick={() => setOpen(true)}
        className={`group/zoom relative z-10 block cursor-zoom-in overflow-hidden focus-visible:outline-offset-[-4px] ${className}`}
      >
        {children}
        <span
          aria-hidden="true"
          className="absolute right-[4%] bottom-[6%] flex size-8 items-center justify-center rounded-full bg-coffee-950/75 text-cream-50 transition-opacity duration-fast group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100 lg:opacity-0"
        >
          <Maximize2 className="size-4" />
        </span>
      </button>
      {open && <Lightbox images={images} start={index} onClose={() => setOpen(false)} />}
    </>
  )
}
