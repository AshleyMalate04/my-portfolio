import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { NextProject } from '../../components/projects/NextProject'
import { projectImages } from '../../components/projects/projectImages'
import { ProjectShots } from '../../components/projects/ProjectShots'
import { QueryState } from '../../components/QueryState'
import { useSeo } from '../../components/seo/useSeo'
import { BrowserFrame } from '../../components/ui/BrowserFrame'
import { LaptopFrame } from '../../components/ui/LaptopFrame'
import { ResponsiveImage } from '../../components/ui/ResponsiveImage'
import { Rings } from '../../components/ui/Rings'
import { TechLogo } from '../../components/ui/TechLogo'
import { Zoomable } from '../../components/ui/Zoomable'
import { buttonStyles } from '../../components/ui/styles'
import { useLocale } from '../../i18n/context'
import { locales, type Locale } from '../../i18n/locales'
import { isSafeUrl, splitTitle } from '../../lib/format'
import { publicApi } from '../../lib/api/public'
import { queryKeys } from '../../lib/api/queryKeys'
import type { Project } from '../../lib/api/types'
import { paths } from '../../routes/paths'
import { NotFoundPage } from '../NotFoundPage'

export function ProjectPage() {
  const { slug = '' } = useParams()
  const { locale, t } = useLocale()
  const project = useQuery({
    queryKey: queryKeys.project(locale, slug),
    queryFn: () => publicApi.project(locale, slug),
  })

  return (
    <QueryState query={project} empty={<NotFoundPage title={t.project.notFoundTitle} body={t.project.notFoundBody} />}>
      {(data) => <PublicProjectDetail project={data} />}
    </QueryState>
  )
}

/** Detalhe público: conteúdo + metadados SEO da página. */
function PublicProjectDetail({ project }: { project: Project }) {
  const { locale } = useLocale()

  useSeo({
    title: `${project.seo.title ?? project.title} | Ashley Malate`,
    description: project.seo.description,
    locale,
    alternates: Object.fromEntries(locales.map((code) => [code, paths.project(code, project.slug)])) as Record<
      Locale,
      string
    >,
    image: project.cover?.url,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.summary ?? undefined,
      image: project.cover?.url,
      dateCreated: project.started_at ?? undefined,
      dateModified: project.updated_at ?? undefined,
      keywords: project.technologies.map((tech) => tech.name).join(', ') || undefined,
      creator: { '@type': 'Person', name: 'Ashley da Amena Mario Malate' },
    },
  })

  return <ProjectDetail project={project} />
}

const MAX_FEATURES = 6
const VISIBLE_PARAGRAPHS = 2

/**
 * Conteúdo da página de um projecto: o essencial numa leitura curta. Também usado na pré-visualização
 * do backoffice (modo "preview"), onde não há ligações para fora do painel.
 */
export function ProjectDetail({ project, preview = false }: { project: Project; preview?: boolean }) {
  const { locale, t } = useLocale()
  const { name, detail } = splitTitle(project.title)
  const links = [
    isSafeUrl(project.demo_url) && { href: project.demo_url, label: t.projects.demo },
    isSafeUrl(project.repository_url) && { href: project.repository_url, label: t.projects.repository },
  ].filter((link) => link !== false)
  const about = project.description ?? project.solution ?? project.problem
  const features = project.features.slice(0, MAX_FEATURES)

  const images = projectImages(project)
  const [first, second] = images

  return (
    <article>
      <div className="mx-auto max-w-[94rem] px-3 pt-2 sm:px-6">
        <header className="on-accent relative isolate overflow-hidden rounded-[1.75rem] bg-mango-200 text-coffee-950 sm:rounded-[2.75rem]">
          {!first && (
            <Rings className="top-1/2 left-[88%] -z-10 w-[40rem] -translate-x-1/2 -translate-y-1/2 text-mango-500" />
          )}
          <div
            className={`mx-auto grid max-w-content items-center gap-x-12 gap-y-12 px-5 py-8 sm:px-10 sm:py-12 lg:py-14 ${first ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]' : 'lg:min-h-[26rem]'}`}
          >
            <div>
              {!preview && (
                <Link
                  to={paths.projects(locale)}
                  className="mb-6 inline-flex min-h-11 items-center gap-2 font-medium hover:underline lg:mb-10"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  {t.project.back}
                </Link>
              )}
              <h1 className="text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.035em]">
                {name}
              </h1>
              {detail && <p className="mt-4 max-w-[32rem] text-xl leading-snug font-semibold">{detail}</p>}
              {project.summary && <p className="mt-4 max-w-[27rem] leading-relaxed">{project.summary}</p>}
              {links.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-3">
                  {links.map((link, i) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          i === 0
                            ? buttonStyles.onAccent
                            : `${buttonStyles.base} border border-coffee-950/40 hover:border-coffee-950`
                        }
                      >
                        {link.label}
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {first && (
              <div className={`relative mx-auto w-full max-w-[38rem] ${second ? 'pt-[13%]' : ''}`}>
                <Rings className="top-1/2 left-1/2 -z-10 w-[136%] -translate-x-1/2 -translate-y-1/2 text-mango-500" />
                {second && (
                  <div aria-hidden="true" className="absolute top-0 left-0 w-[64%] -rotate-6">
                    <BrowserFrame>
                      <ResponsiveImage
                        media={second.media}
                        alt=""
                        sizes="24rem"
                        className="h-full w-full object-cover object-top"
                      />
                    </BrowserFrame>
                  </div>
                )}
                <div className={`relative ${second ? 'ml-auto w-[90%]' : ''}`}>
                  <LaptopFrame>
                    <Zoomable images={images} label={name}>
                      <ResponsiveImage
                        media={first.media}
                        priority
                        alt={first.alt || first.caption || name}
                        sizes="(min-width: 1024px) 36rem, 90vw"
                        className="h-full w-full object-cover object-top"
                      />
                    </Zoomable>
                  </LaptopFrame>
                </div>
              </div>
            )}
          </div>
        </header>
      </div>

      <div className="mx-auto mt-14 grid max-w-content gap-x-16 gap-y-10 px-4 sm:mt-20 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {about && (
          <section>
            <h2 className={headingStyle}>{t.project.overview}</h2>
            <About key={project.slug} text={about} />
          </section>
        )}
        <dl className="grid grid-cols-2 content-start gap-x-8 gap-y-6">
          {project.project_status && <Meta label={t.project.status}>{t.projects.status[project.project_status]}</Meta>}
          {project.category && <Meta label={t.project.category}>{project.category.name}</Meta>}
          {project.technologies.length > 0 && (
            <Meta wide label={t.project.technologies}>
              <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
                {project.technologies.map((tech) => (
                  <li key={tech.slug} className="inline-flex items-center gap-2">
                    <TechLogo slug={tech.slug} className="size-5" />
                    {tech.name}
                  </li>
                ))}
              </ul>
            </Meta>
          )}
        </dl>
      </div>

      {images.length > 1 && (
        <div className="mx-auto mt-14 max-w-content px-3 sm:mt-20 sm:px-6">
          <ProjectShots images={images} />
        </div>
      )}

      {features.length > 0 && (
        <section className="mx-auto mt-16 sm:mt-24 max-w-content px-4 sm:px-6">
          <h2 className={headingStyle}>{t.project.features}</h2>
          <ul className="mt-6 flex flex-wrap gap-px overflow-hidden rounded-[1.5rem]">
            {features.map((feature) => (
              <li
                key={feature}
                className={`flex grow basis-full items-center bg-surface-alt px-5 py-4 font-display text-lg leading-snug font-bold sm:min-h-32 sm:basis-[40%] sm:items-end sm:p-6 sm:text-xl ${
                  // Quatro itens ficam dois a dois; os outros casos, três por linha. A última linha preenche a largura.
                  features.length === 4 ? '' : 'lg:basis-[30%]'
                }`}
              >
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}

      {preview ? <div className="h-16" /> : <NextProject slug={project.slug} />}
    </article>
  )
}

const headingStyle = 'text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl'

/** Os primeiros parágrafos; o resto abre a pedido. */
function About({ text }: { text: string }) {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const paragraphs = text.split(/\n{2,}/).filter(Boolean)
  const shown = open ? paragraphs : paragraphs.slice(0, VISIBLE_PARAGRAPHS)

  return (
    <div className="mt-4 max-w-[46rem] space-y-4 text-lg leading-relaxed text-ink-muted">
      {shown.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      {paragraphs.length > VISIBLE_PARAGRAPHS && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="min-h-11 font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
        >
          {open ? t.project.readLess : t.project.readMore}
        </button>
      )}
    </div>
  )
}

function Meta({ label, wide = false, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`border-t border-line pt-3 ${wide ? 'col-span-2' : ''}`}>
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mt-1 leading-relaxed font-medium">{children}</dd>
    </div>
  )
}
