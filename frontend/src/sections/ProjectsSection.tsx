import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { Reveal } from '../components/motion/Reveal'
import { ProjectCard } from '../components/projects/ProjectCard'
import { LaptopFrame } from '../components/ui/LaptopFrame'
import { ProjectArtwork } from '../components/ui/ProjectArtwork'
import { ResponsiveImage } from '../components/ui/ResponsiveImage'
import { SectionHeader } from '../components/ui/SectionHeader'
import { buttonStyles } from '../components/ui/styles'
import { Zoomable } from '../components/ui/Zoomable'
import { useLocale } from '../i18n/context'
import { isSafeUrl, splitTitle } from '../lib/format'
import type { HomeData, ProjectSummary } from '../lib/api/types'
import { paths, sectionIds } from '../routes/paths'

const HOME_LIMIT = 3

/** Três projectos na página inicial, ligados por uma linha que se desenha com o scroll, e a ligação para todos. */
export function ProjectsSection({ data }: { data: HomeData }) {
  const { locale, t } = useLocale()
  const { items, total } = data.projects
  const shown = items.slice(0, HOME_LIMIT)

  return (
    <section
      id={sectionIds[locale].projects}
      aria-labelledby="projects-title"
      className="scroll-mt-12 overflow-hidden bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeader title={t.projects.title} id="projects-title" className="mb-12 lg:mb-16" />

        <div className="relative isolate">
          {shown.length > 1 && <Trail />}
          <ul className="grid gap-y-16 lg:gap-y-24">
            {shown.map((project, i) => (
              <Reveal as="li" key={project.slug}>
                <FeaturedProject project={project} flipped={i % 2 === 1} />
              </Reveal>
            ))}
          </ul>
        </div>

        {total > shown.length && (
          <div className="mt-16 flex justify-center lg:mt-24">
            <Link to={paths.projects(locale)} className={`${buttonStyles.dark} min-h-14 px-8 text-lg`}>
              {t.projects.viewAll}
              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

/** Passa por trás das imagens e cruza a página nos intervalos entre projectos, sem tocar no texto. */
const trailPath = 'M74 0 L74 12 C74 36 26 27 26 50 C26 73 74 64 74 88 C74 103 50 100 50 112'

function Trail() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  // A linha desce sempre, por isso basta destapá-la de cima para baixo para parecer que está a ser desenhada.
  const clipPath = useTransform(scrollYProgress, (value) => `inset(0 -10% ${(1 - value) * 100}% -10%)`)

  const line = (className: string) => (
    <svg viewBox="0 0 100 112" preserveAspectRatio="none" className="h-full w-full" fill="none">
      <path d={trailPath} vectorEffect="non-scaling-stroke" className={className} />
    </svg>
  )

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-x-0 top-0 -bottom-24 -z-10 hidden lg:block">
      <div className="absolute inset-0">{line('stroke-surface-alt stroke-[90px]')}</div>
      <m.div className="absolute inset-0" style={reduce ? undefined : { clipPath }}>
        {line('stroke-accent stroke-[3px]')}
      </m.div>
    </div>
  )
}

function FeaturedProject({ project, flipped }: { project: ProjectSummary; flipped: boolean }) {
  const { locale, t } = useLocale()
  const { name, detail } = splitTitle(project.title)
  const url = paths.project(locale, project.slug)

  return (
    <article className="group relative grid items-center gap-x-20 gap-y-8 lg:grid-cols-12">
      <div className={`mx-auto w-full max-w-[34rem] lg:col-span-6 ${flipped ? '' : 'lg:order-2'}`}>
        <LaptopFrame>
          {project.cover ? (
            <Zoomable images={[project.cover]} label={name}>
              <ResponsiveImage
                media={project.cover}
                alt=""
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="h-full w-full object-cover object-left-top"
              />
            </Zoomable>
          ) : (
            <ProjectArtwork title={project.title} className="h-full w-full" />
          )}
        </LaptopFrame>
      </div>

      <div className="lg:col-span-6">
        <h3 className="text-3xl leading-[1.05] font-extrabold tracking-[-0.025em] sm:text-4xl">
          <Link
            to={url}
            viewTransition
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:rounded-card [&:focus-visible]:after:outline-3 [&:focus-visible]:after:outline-offset-8 [&:focus-visible]:after:outline-focus"
          >
            {name}
          </Link>
        </h3>
        {detail && <p className="mt-2 text-lg font-medium">{detail}</p>}
        {project.summary && <p className="mt-4 line-clamp-4 leading-relaxed text-ink-muted">{project.summary}</p>}
        <p className="mt-4 text-sm">
          <StatusText project={project} />
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 font-semibold">
          <span aria-hidden="true" className="inline-flex min-h-11 items-center gap-3">
            {t.projects.viewProject}
            <span className="inline-flex size-11 items-center justify-center rounded-full border-2 border-ink transition-colors duration-fast group-hover:border-accent group-hover:bg-accent group-hover:text-coffee-950">
              <ArrowRight className="size-5" />
            </span>
          </span>
          {isSafeUrl(project.demo_url) && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex min-h-11 items-center gap-1 underline decoration-accent decoration-2 underline-offset-4"
            >
              {t.projects.demo}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

/** Estado real e as primeiras tecnologias, numa linha. */
function StatusText({ project }: { project: ProjectSummary }) {
  const { t } = useLocale()
  const technologies = project.technologies.slice(0, 4).map((technology) => technology.name)
  return (
    <>
      {project.project_status && (
        <span className="mr-4 font-semibold">{t.projects.status[project.project_status]}</span>
      )}
      <span className="text-ink-muted">{technologies.join(', ')}</span>
    </>
  )
}

/** Duas colunas. Com um número ímpar, o primeiro projecto ocupa toda a largura e nunca sobra um espaço vazio. */
export function ProjectGrid({
  projects,
  headingLevel = 'h3',
}: {
  projects: ProjectSummary[]
  headingLevel?: 'h2' | 'h3'
}) {
  const leads = projects.length % 2 === 1

  return (
    <ul className="grid gap-x-10 gap-y-16 sm:grid-cols-2 sm:gap-y-20">
      {projects.map((project, i) => {
        const large = leads && i === 0
        return (
          <Reveal as="li" key={project.slug} className={large ? 'sm:col-span-2' : ''}>
            <ProjectCard project={project} large={large} headingLevel={headingLevel} />
          </Reveal>
        )
      })}
    </ul>
  )
}
