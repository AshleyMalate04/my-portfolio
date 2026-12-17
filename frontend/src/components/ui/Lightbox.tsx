import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useLocale } from '../../i18n/context'
import { interpolate } from '../../i18n/messages'

export interface LightboxImage {
  url: string
  alt?: string | null
  caption?: string | null
}

/**
 * Imagens em tamanho grande, por cima da página. Usa o <dialog> nativo: o foco fica preso no interior,
 * Escape fecha e o foco regressa à imagem que a abriu. As setas do teclado mudam de imagem.
 */
export function Lightbox({ images, start, onClose }: { images: LightboxImage[]; start: number; onClose: () => void }) {
  const { t } = useLocale()
  const ref = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(start)
  const image = images[index]
  const several = images.length > 1

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  const go = (step: number) => setIndex((current) => (current + step + images.length) % images.length)
  const onKeyDown = (event: KeyboardEvent) => {
    // Aberta por cima de uma janela do backoffice, Escape fecha só a imagem.
    if (event.key === 'Escape') event.stopPropagation()
    if (!several) return
    if (event.key === 'ArrowLeft') go(-1)
    if (event.key === 'ArrowRight') go(1)
  }

  if (!image) return null

  const position = interpolate(t.project.galleryImage, { index: index + 1, total: images.length })
  const button =
    'inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-cream-50/10 transition-colors duration-fast hover:bg-mango-500 hover:text-coffee-950'

  return (
    <dialog
      ref={ref}
      aria-label={t.project.gallery}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={onKeyDown}
      // Um clique fora da imagem e dos botões fecha.
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest('img, button')) onClose()
      }}
      className="on-band m-0 h-dvh max-h-none w-screen max-w-none bg-coffee-950/95 text-cream-50 backdrop:bg-transparent"
    >
      <div className="flex h-full flex-col gap-3 p-3 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p aria-live="polite" className="min-w-0 truncate text-sm sm:text-base">
            <span className="sr-only">{position}</span>
            {several && (
              <span aria-hidden="true" className="mr-4 font-semibold tabular-nums">
                {index + 1} / {images.length}
              </span>
            )}
            {image.caption}
          </p>
          <button type="button" className={button} onClick={onClose}>
            <span className="sr-only">{t.project.close}</span>
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <img
            key={image.url}
            src={image.url}
            alt={image.alt || image.caption || position}
            className="max-h-full max-w-full rounded-lg object-contain"
          />
        </div>
        {several && (
          <div className="flex justify-center gap-3">
            <button type="button" className={button} onClick={() => go(-1)}>
              <span className="sr-only">{t.project.previousImage}</span>
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" className={button} onClick={() => go(1)}>
              <span className="sr-only">{t.project.nextImage}</span>
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}
