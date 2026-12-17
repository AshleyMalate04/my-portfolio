import { ArrowLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useSeo } from '../components/seo/useSeo'
import { buttonStyles } from '../components/ui/styles'
import { useLocale } from '../i18n/context'
import { locales, type Locale } from '../i18n/locales'
import { paths } from '../routes/paths'

/** Página 404 (também usada para projectos inexistentes ou não publicados). Não indexável. */
export function NotFoundPage({ title, body }: { title?: string; body?: string }) {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const heading = title ?? t.notFound.title

  useSeo({
    title: heading,
    locale,
    alternates: Object.fromEntries(locales.map((code) => [code, pathname])) as Record<Locale, string>,
    noindex: true,
  })

  return (
    <section className="mx-auto max-w-content px-4 py-20 sm:px-6 sm:py-32">
      <h1 className="max-w-[14ch] text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] font-extrabold tracking-[-0.035em]">
        {heading}
      </h1>
      <p className="mt-6 max-w-lg text-lg text-ink-muted">{body ?? t.notFound.body}</p>
      <Link to={paths.home(locale)} className={`${buttonStyles.dark} mt-10`}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t.notFound.back}
      </Link>
    </section>
  )
}
