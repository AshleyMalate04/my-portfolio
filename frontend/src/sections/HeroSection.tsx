import { ArrowDown, MessageCircle } from 'lucide-react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motionDuration, motionEase } from '../components/motion/config'
import { InitialsPortrait } from '../components/ui/InitialsPortrait'
import { ResponsiveImage } from '../components/ui/ResponsiveImage'
import { buttonStyles } from '../components/ui/styles'
import { useLocale } from '../i18n/context'
import { initialsOf, whatsappUrl } from '../lib/format'
import type { Profile } from '../lib/api/types'
import { paths, sectionIds } from '../routes/paths'

interface HeroSectionProps {
  profile: Profile
  hasProjects: boolean
  showContact: boolean
}

/** Contorno livre do painel (coordenadas de 0 a 1): sai pelo topo e pela direita do ecrã. */
const edge =
  'M0.17 0 C0.22 0.1 0.15 0.19 0.08 0.29 C-0.02 0.43 -0.01 0.6 0.13 0.67 C0.25 0.73 0.27 0.78 0.34 0.87 C0.46 1.02 0.76 1.03 1 0.86'

/**
 * Abertura: uma frase, uma explicação curta e o contacto directo.
 * A frase é a primeira de "Frases do hero" no backoffice; sem nenhuma, aparece o nome.
 *
 * Ecrãs largos: a fotografia fica numa forma livre de cor, com dois traços a acompanhar o contorno.
 * Ecrãs estreitos: a fotografia é o fundo. Ao fazer scroll, o texto e a camada escura desvanecem e a
 * fotografia fica limpa, parada no ecrã, enquanto a secção passa por cima como uma janela.
 */
export function HeroSection({ profile, hasProjects, showContact }: HeroSectionProps) {
  const { locale, t } = useLocale()
  const reduce = useReducedMotion()
  const narrow = useIsNarrow()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.24], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.24], [0, -48])
  const overlayOpacity = useTransform(scrollYProgress, [0.06, 0.4], [1, 0])
  const pinned = narrow && !reduce

  const phrase = profile.hero_phrases.find(Boolean)
  const portrait = profile.hero_image ?? profile.photo
  const whatsapp = profile.whatsapp ? whatsappUrl(profile.whatsapp) : null
  const initials = <InitialsPortrait initials={initialsOf(profile.full_name)} label={t.hero.portraitInitials} />

  return (
    <section
      ref={ref}
      id={sectionIds[locale].top}
      aria-labelledby="hero-title"
      className="hero relative isolate -mt-22 overflow-hidden"
    >
      {narrow ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 overflow-hidden bg-accent"
          style={pinned ? { clipPath: 'inset(0)' } : undefined}
        >
          <div className={`bg-accent ${pinned ? 'fixed top-0 left-0 h-[100svh] w-full' : 'absolute inset-0'}`}>
            {portrait ? (
              <ResponsiveImage
                media={portrait}
                alt=""
                priority
                sizes="100vw"
                className="h-full w-full object-cover object-[18%_0%]"
              />
            ) : (
              initials
            )}
          </div>
          <m.div className="hero-overlay absolute inset-0" style={pinned ? { opacity: overlayOpacity } : undefined} />
        </div>
      ) : (
        <div className="hero-shape absolute top-0 right-0 -z-10">
          <svg width="0" height="0" aria-hidden="true" className="absolute">
            <clipPath id="hero-edge" clipPathUnits="objectBoundingBox">
              <path d={`${edge} L1 0 Z`} />
            </clipPath>
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            className="hero-strokes absolute inset-0 h-full w-full overflow-visible"
          >
            <path d={edge} transform="translate(-0.04 0.028)" vectorEffect="non-scaling-stroke" />
            <path d={edge} transform="translate(-0.078 0.05)" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute inset-0 bg-accent" style={{ clipPath: 'url(#hero-edge)' }}>
            <m.div
              className="absolute top-[7%] right-0 w-[87%]"
              {...(reduce
                ? {}
                : {
                    initial: { y: 40 },
                    animate: { y: 0 },
                    transition: { duration: motionDuration.slow, ease: motionEase },
                  })}
            >
              {portrait ? (
                <ResponsiveImage
                  media={portrait}
                  priority
                  alt={portrait.alt ?? profile.display_name}
                  sizes="50vw"
                  className="h-auto w-full"
                />
              ) : (
                initials
              )}
            </m.div>
          </div>
        </div>
      )}

      <m.div
        className="mx-auto flex min-h-[inherit] w-full max-w-content flex-col justify-end px-4 pt-32 pb-12 text-cream-50 sm:px-6 lg:justify-center lg:pt-28 lg:pb-16 lg:text-ink"
        style={pinned ? { opacity: contentOpacity, y: contentY } : undefined}
      >
        <h1
          id="hero-title"
          className="max-w-[11ch] text-[clamp(2.9rem,5.4vw,5.25rem)] leading-[0.98] font-extrabold tracking-[-0.035em]"
        >
          {phrase ?? profile.display_name}
        </h1>

        {(profile.short_bio || profile.headline) && (
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-cream-50/90 lg:max-w-[27rem] lg:text-xl lg:text-ink-muted">
            {profile.short_bio ?? profile.headline}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {showContact &&
            (whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonStyles.primary} lg:bg-ink lg:text-ink-inverse lg:hover:bg-accent lg:hover:text-coffee-950`}
              >
                <MessageCircle aria-hidden="true" className="size-5" />
                {t.hero.whatsapp}
              </a>
            ) : (
              <Link to={paths.section(locale, 'contact')} className={buttonStyles.primary}>
                {t.hero.contactMe}
              </Link>
            ))}
          {hasProjects && (
            <Link
              to={paths.section(locale, 'projects')}
              className={`${buttonStyles.base} border border-current/50 hover:border-current hover:bg-current/10`}
            >
              {t.hero.exploreProjects}
              <ArrowDown aria-hidden="true" className="size-4" />
            </Link>
          )}
        </div>

        {profile.availability && (
          <p className="mt-7 text-sm">
            {profile.availability.note ?? t.hero.availability[profile.availability.status]}
          </p>
        )}
      </m.div>
    </section>
  )
}

const narrowQuery = '(max-width: 1023px)'

function useIsNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia(narrowQuery).matches)

  useEffect(() => {
    const query = window.matchMedia(narrowQuery)
    const update = () => setNarrow(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return narrow
}
