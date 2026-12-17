import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { useLocale } from '../../i18n/context'
import { isSafeUrl, splitTitle } from '../../lib/format'
import type { ProjectSummary } from '../../lib/api/types'
import { paths } from '../../routes/paths'
import { ProjectArtwork } from '../ui/ProjectArtwork'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { StatusBadge } from '../ui/StatusBadge'
import { Zoomable } from '../ui/Zoomable'

interface ProjectCardProps {
  project: ProjectSummary
  /** Imagem e texto lado a lado, em toda a largura. */
  large?: boolean
  headingLevel?: 'h3' | 'h2'
}

/**
 * Projecto na lista. O nome é o link principal e cobre o bloco inteiro;
 * demonstração e repositório só aparecem quando existem, por cima dessa área.
 */
export function ProjectCard({ project, large = false, headingLevel = 'h3' }: ProjectCardProps) {
  const { locale, t } = useLocale()
  const Heading = headingLevel
  const { name, detail } = splitTitle(project.title)
  const links = [
    isSafeUrl(project.demo_url) && { href: project.demo_url, label: t.projects.demo },
    isSafeUrl(project.repository_url) && { href: project.repository_url, label: t.projects.repository },
  ].filter((link) => link !== false)

  return (
    <article className={`group relative ${large ? 'lg:grid lg:grid-cols-2 lg:items-center lg:gap-12' : ''}`}>
      <div className="aspect-video overflow-hidden rounded-card border border-line bg-surface-alt">
        {project.cover ? (
          <Zoomable images={[project.cover]} label={name}>
            <ResponsiveImage
              media={project.cover}
              alt=""
              sizes={large ? '(min-width: 1024px) 38rem, 100vw' : '(min-width: 640px) 50vw, 100vw'}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
            />
          </Zoomable>
        ) : (
          <ProjectArtwork title={project.title} className="h-full w-full" />
        )}
      </div>

      <div className={large ? 'mt-6 lg:mt-0' : 'mt-6'}>
        <Heading
          className={`leading-tight font-extrabold tracking-[-0.02em] ${large ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}
        >
          <Link
            to={paths.project(locale, project.slug)}
            viewTransition
            className="decoration-accent decoration-[3px] underline-offset-[6px] group-hover:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:rounded-card [&:focus-visible]:after:outline-3 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-focus"
          >
            {name}
          </Link>
        </Heading>
        {detail && <p className="mt-1.5 text-lg font-medium">{detail}</p>}
        {project.summary && <p className="mt-4 line-clamp-4 leading-relaxed text-ink-muted">{project.summary}</p>}

        {project.technologies.length > 0 && (
          <p className="mt-4 text-sm leading-relaxed">
            <span className="sr-only">{t.project.technologies}: </span>
            <span>{project.technologies.map((technology) => technology.name).join(', ')}</span>
          </p>
        )}

        <div className="mt-3 flex min-h-11 flex-wrap items-center gap-x-6 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex min-h-11 items-center gap-1 font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink"
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ))}
          <span className="text-ink-muted">
            <StatusBadge status={project.project_status} />
          </span>
        </div>
      </div>
    </article>
  )
}
