import { Images } from 'lucide-react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, useState, type RefObject } from 'react'
import { useLocale } from '../../i18n/context'
import { interpolate } from '../../i18n/messages'
import { BrowserFrame } from '../ui/BrowserFrame'
import { Lightbox } from '../ui/Lightbox'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { Rings } from '../ui/Rings'
import { buttonStyles } from '../ui/styles'
import { Zoomable } from '../ui/Zoomable'
import type { ProjectImage } from './projectImages'

/** Mais do que isto alonga demasiado a página: as restantes vêem-se na imagem ampliada. */
const MAX_CARDS = 4

const tones = [
  'bg-coffee-950 text-mango-500 dark:bg-coffee-800',
  'bg-sand-300 text-coffee-950/35',
  'bg-mango-500 text-coffee-950/45',
]

/**
 * Imagens do projecto em cartões que se empilham: ao fazer scroll, cada um fica preso no topo
 * e o seguinte passa-lhe por cima. A primeira imagem já está na abertura da página.
 */
export function ProjectShots({ images }: { images: ProjectImage[] }) {
  const { t } = useLocale()
  const ref = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const cards = images.slice(1, MAX_CARDS + 1)
  if (cards.length === 0) return null

  return (
    <section aria-label={t.project.gallery}>
      <ul ref={ref} className="space-y-6">
        {cards.map((image, i) => (
          <ShotCard key={image.url} images={images} index={i + 1} list={ref} last={i === cards.length - 1} />
        ))}
      </ul>
      {images.length > cards.length + 1 && (
        <div className="mt-8 flex justify-center">
          <button type="button" className={buttonStyles.outline} onClick={() => setOpen(true)}>
            <Images aria-hidden="true" className="size-5" />
            {interpolate(t.project.allImages, { total: images.length })}
          </button>
        </div>
      )}
      {open && <Lightbox images={images} start={0} onClose={() => setOpen(false)} />}
    </section>
  )
}

function ShotCard({
  images,
  index,
  list,
  last,
}: {
  images: ProjectImage[]
  index: number
  list: RefObject<HTMLUListElement | null>
  last: boolean
}) {
  const { t } = useLocale()
  const reduce = useReducedMotion()
  const card = index - 1
  const { scrollY } = useScroll()
  // Quanto do cartão seguinte já passou por cima deste (0 a 1).
  const covered = useTransform(scrollY, () => {
    const items = list.current?.children
    const next = items?.[card + 1] as HTMLElement | undefined
    const own = items?.[card] as HTMLElement | undefined
    if (!next || !own) return 0
    const distance = next.getBoundingClientRect().top - own.getBoundingClientRect().top
    return Math.min(1, Math.max(0, 1 - distance / own.offsetHeight))
  })
  const scale = useTransform(covered, [0, 1], [1, 0.94])
  const shade = useTransform(covered, [0, 1], [0, 0.5])
  const image = images[index]
  if (!image) return null
  const still = reduce || last

  return (
    <li className="sticky" style={{ top: `calc(var(--stack-top, 6.5rem) + ${card * 0.75}rem)` }}>
      <m.div
        style={still ? undefined : { scale, transformOrigin: 'top' }}
        className={`on-band relative isolate overflow-hidden rounded-[1.5rem] px-4 py-8 sm:rounded-[2.5rem] sm:px-10 sm:py-12 ${tones[card % tones.length]}`}
      >
        <Rings className="top-1/2 left-1/2 -z-10 w-[140%] sm:w-full -translate-x-1/2 -translate-y-1/2" />
        {/* A largura também depende da altura do ecrã, para o cartão caber inteiro quando fica preso. */}
        <div className="mx-auto w-[min(100%,46rem,calc((100svh-18rem)*1.7))]">
          <BrowserFrame>
            <Zoomable images={images} index={index} label={image.caption ?? `${index + 1}`}>
              <ResponsiveImage
                media={image.media}
                alt={
                  image.alt ||
                  image.caption ||
                  interpolate(t.project.galleryImage, { index: index + 1, total: images.length })
                }
                sizes="(min-width: 800px) 46rem, 100vw"
                className="h-full w-full object-cover object-top"
              />
            </Zoomable>
          </BrowserFrame>
        </div>
        {!still && (
          <m.div
            aria-hidden="true"
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 z-20 bg-coffee-950"
          />
        )}
      </m.div>
    </li>
  )
}
