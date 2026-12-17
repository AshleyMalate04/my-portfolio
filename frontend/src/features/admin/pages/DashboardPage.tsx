import { useQuery } from '@tanstack/react-query'
import { ArrowRight, FolderKanban, Images, Plus, UserRound } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'
import { LaptopFrame } from '../../../components/ui/LaptopFrame'
import { ProjectArtwork } from '../../../components/ui/ProjectArtwork'
import { ResponsiveImage } from '../../../components/ui/ResponsiveImage'
import { Rings } from '../../../components/ui/Rings'
import { Zoomable } from '../../../components/ui/Zoomable'
import { adminApi, adminKeys } from '../../../lib/api/admin'
import { publicApi } from '../../../lib/api/public'
import { queryKeys } from '../../../lib/api/queryKeys'
import { splitTitle } from '../../../lib/format'
import { Badge, ErrorBlock, LoadingBlock } from '../ui/Page'
import { cardStyle } from '../ui/styles'
import { useAdminSession } from '../useAdminSession'

const changeLinks: Record<string, { label: string; to: (id: number) => string }> = {
  project: { label: 'Projecto', to: (id) => `/admin/projectos/${id}` },
  service: { label: 'Serviço', to: () => '/admin/servicos' },
  skill: { label: 'Competência', to: () => '/admin/competencias' },
  education: { label: 'Formação', to: () => '/admin/percurso' },
  experience: { label: 'Experiência', to: () => '/admin/percurso' },
  certification: { label: 'Certificação', to: () => '/admin/percurso' },
  testimonial: { label: 'Testemunho', to: () => '/admin/testemunhos' },
  profile: { label: 'Perfil', to: () => '/admin/perfil' },
}

const dateTime = new Intl.DateTimeFormat('pt-PT', { dateStyle: 'medium', timeStyle: 'short' })

/** Painel com totais reais da base de dados. Sem estatísticas de tráfego (não há integração configurada). */
export function DashboardPage() {
  const session = useAdminSession()
  useEffect(() => {
    document.title = 'Painel · Backoffice'
  }, [])
  const summary = useQuery({ queryKey: adminKeys.dashboard, queryFn: adminApi.dashboard })

  return (
    <>
      <header className="on-accent relative isolate mb-8 overflow-hidden rounded-[2rem] bg-mango-200 px-6 py-9 text-coffee-950 sm:px-10 sm:py-12">
        <Rings className="top-full left-full -z-10 w-[22rem] sm:top-1/2 sm:left-[88%] sm:w-[34rem] -translate-x-1/2 -translate-y-1/2 text-mango-500" />
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-[-0.035em] sm:text-6xl">
          {`Olá${session.data ? `, ${session.data.name.split(' ')[0]}` : ''}.`}
        </h1>
        <p className="mt-4 max-w-md">Resumo do que está no site. Os números vêm directamente da base de dados.</p>
        <Link
          to="/admin/projectos/novo"
          className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-pill bg-coffee-950 px-6 font-semibold text-cream-50 transition-colors hover:bg-coffee-800"
        >
          <Plus aria-hidden="true" className="size-4" />
          Novo projecto
        </Link>
      </header>

      {summary.isPending ? (
        <LoadingBlock />
      ) : summary.isError ? (
        <ErrorBlock message={summary.error.message} onRetry={() => void summary.refetch()} />
      ) : (
        <div className="space-y-8">
          <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <Stat
              label="Projectos publicados"
              value={summary.data.projects.published}
              to="/admin/projectos?estado=published"
            />
            <Stat
              label="Projectos em rascunho"
              value={summary.data.projects.draft}
              to="/admin/projectos?estado=draft"
            />
            <Stat label="Ficheiros na biblioteca" value={summary.data.media.total} to="/admin/ficheiros" />
            <Stat
              label="Competências publicadas"
              value={summary.data.skills.published}
              to="/admin/competencias"
              note={`${summary.data.skills.total} registada(s)`}
            />
          </dl>

          <HomeProjects />

          <div>
            <Panel title="Alterações recentes">
              {summary.data.recent_changes.length === 0 ? (
                <p className="px-5 py-6 text-sm text-ink-muted">Sem conteúdos registados.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {summary.data.recent_changes.map((change) => {
                    const link = changeLinks[change.type]
                    return (
                      <li key={`${change.type}-${change.id}`}>
                        <Link
                          to={link?.to(change.id) ?? '/admin'}
                          className="flex items-center gap-3 px-5 py-3 hover:bg-ink/5"
                        >
                          <Badge tone="lavender">{link?.label ?? change.type}</Badge>
                          <span className="min-w-0 flex-1 truncate text-sm">{change.label || 'Sem título'}</span>
                          {change.updated_at && (
                            <time dateTime={change.updated_at} className="shrink-0 text-xs text-ink-muted">
                              {dateTime.format(new Date(change.updated_at))}
                            </time>
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </Panel>
          </div>

          <Panel title="Atalhos">
            <div className="grid gap-px bg-line sm:grid-cols-3">
              <Shortcut to="/admin/perfil" icon={<UserRound className="size-5" />} label="Editar perfil" />
              <Shortcut to="/admin/projectos" icon={<FolderKanban className="size-5" />} label="Gerir projectos" />
              <Shortcut to="/admin/ficheiros" icon={<Images className="size-5" />} label="Biblioteca de ficheiros" />
            </div>
          </Panel>
        </div>
      )}
    </>
  )
}

/** Os três projectos que o site mostra na página inicial, pela mesma ordem. */
function HomeProjects() {
  const home = useQuery({ queryKey: queryKeys.home('pt'), queryFn: () => publicApi.home('pt') })
  const projects = home.data?.projects.items.slice(0, 3) ?? []
  if (projects.length === 0) return null

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em]">Na página inicial</h2>
        <Link
          to="/admin/projectos"
          className="text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4"
        >
          Mudar a ordem
        </Link>
      </div>
      <ul className="grid gap-8 sm:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug}>
            <LaptopFrame>
              {project.cover ? (
                <Zoomable images={[project.cover]} label={project.title}>
                  <ResponsiveImage
                    media={project.cover}
                    alt=""
                    className="h-full w-full object-cover object-left-top"
                  />
                </Zoomable>
              ) : (
                <ProjectArtwork title={project.title} className="h-full w-full" />
              )}
            </LaptopFrame>
            <p className="mt-3 text-center font-medium">{splitTitle(project.title).name}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Stat({ label, value, to, note }: { label: string; value: number; to: string; note?: string }) {
  return (
    <Link to={to} className={`${cardStyle} group block p-5 transition-colors hover:border-ink/40`}>
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-5xl font-extrabold tracking-[-0.03em]">{value}</span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 text-ink-muted transition-transform group-hover:translate-x-1"
        />
      </dd>
      {note && <dd className="mt-1 text-xs text-ink-muted">{note}</dd>}
    </Link>
  )
}

function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className={`${cardStyle} overflow-hidden`}>
      <header className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="font-display text-xl font-extrabold">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  )
}

function Shortcut({ to, icon, label }: { to: string; icon: ReactNode; label: string }) {
  return (
    <Link to={to} className="flex items-center gap-3 bg-surface-raised px-5 py-4 text-sm font-medium hover:bg-surface">
      <span aria-hidden="true" className="text-accent-ink">
        {icon}
      </span>
      {label}
    </Link>
  )
}
