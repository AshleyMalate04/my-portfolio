import { Link } from 'react-router'
import { SectionHeader } from '../components/ui/SectionHeader'
import { buttonStyles } from '../components/ui/styles'
import { useLocale } from '../i18n/context'
import type { Service } from '../lib/api/types'
import { paths, sectionIds } from '../routes/paths'

/** Serviços publicados. Sem preços nem prazos; a acção leva à secção de contacto. */
export function ServicesSection({ services, showContact }: { services: Service[]; showContact: boolean }) {
  const { locale, t } = useLocale()

  return (
    <section
      id={sectionIds[locale].services}
      aria-labelledby="services-title"
      className="scroll-mt-12 bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-content gap-x-16 gap-y-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div>
          <SectionHeader title={t.services.title} id="services-title" />
          {showContact && (
            <Link to={paths.section(locale, 'contact')} className={`${buttonStyles.dark} mt-8`}>
              {t.services.cta}
            </Link>
          )}
        </div>
        <ul className="border-b border-line">
          {services.map((service) => (
            <li key={service.slug} className="border-t border-line py-5">
              <h3 className="text-xl leading-snug font-bold sm:text-2xl">{service.title}</h3>
              {service.summary && <p className="mt-2 text-ink-muted">{service.summary}</p>}
              {service.description && <p className="mt-2 leading-relaxed text-ink-muted">{service.description}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
