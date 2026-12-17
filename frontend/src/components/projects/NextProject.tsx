import { useQuery } from '@tanstack/react-query'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { useLocale } from '../../i18n/context'
import { splitTitle } from '../../lib/format'
import { publicApi } from '../../lib/api/public'
import { queryKeys } from '../../lib/api/queryKeys'
import { paths } from '../../routes/paths'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { Rings } from '../ui/Rings'

const filters = { per_page: 50 }

/** Fecho da página de um projecto: leva ao seguinte, pela ordem do backoffice, e do último volta ao primeiro. */
export function NextProject({ slug }: { slug: string }) {
  const { locale, t } = useLocale()
  const { data } = useQuery({
    queryKey: queryKeys.projects(locale, filters),
    queryFn: () => publicApi.projects(locale, filters),
  })

  const projects = data?.data ?? []
  const next = projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length]
  if (!next || next.slug === slug) return null

  const { name, detail } = splitTitle(next.title)

  return (
    <Link
      to={paths.project(locale, next.slug)}
      className="group relative isolate mt-24 block overflow-hidden bg-accent text-coffee-950 focus-visible:outline-offset-[-6px] focus-visible:outline-coffee-950"
    >
      <Rings className="top-1/2 left-[78%] -z-10 hidden w-[52rem] -translate-x-1/2 -translate-y-1/2 text-coffee-950/30 md:block" />
      <span className="mx-auto grid max-w-content items-center gap-x-16 px-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <span className="block py-14 sm:py-20">
          <span className="block text-lg">{t.project.next}</span>
          <span className="mt-3 block font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-6xl">
            {/* A seta acompanha a última palavra, também em nomes que ocupam duas linhas. */}
            {name}
            {'\u2060'}
            <ArrowRight
              aria-hidden="true"
              className="ml-4 inline size-[0.8em] align-[-0.08em] transition-transform duration-base ease-out-expo group-hover:translate-x-2"
            />
          </span>
          {detail && <span className="mt-4 block max-w-[32rem] text-lg">{detail}</span>}
        </span>
        {next.cover && (
          <span className="hidden self-end overflow-hidden rounded-t-card border border-b-0 border-coffee-950/20 transition-transform duration-base ease-out-expo group-hover:-translate-y-1 md:block">
            <ResponsiveImage
              media={next.cover}
              alt=""
              sizes="26rem"
              className="aspect-video w-full object-cover object-left-top"
            />
          </span>
        )}
      </span>
    </Link>
  )
}
