import { ResponsiveImage } from '../components/ui/ResponsiveImage'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useLocale } from '../i18n/context'
import type { Testimonial } from '../lib/api/types'
import { sectionIds } from '../routes/paths'

/** Só é renderizada quando a API devolve testemunhos publicados e autorizados. */
export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const { locale, t } = useLocale()

  return (
    <section
      id={sectionIds[locale].testimonials}
      aria-labelledby="testimonials-title"
      className="scroll-mt-12 bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeader title={t.testimonials.title} id="testimonials-title" />
        <ul className={`mt-12 grid gap-x-16 gap-y-12 ${testimonials.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {testimonials.map((item) => (
            <li key={item.id}>
              <figure>
                <blockquote className="font-display text-2xl leading-snug font-bold">“{item.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  {item.author_photo && (
                    <ResponsiveImage media={item.author_photo} alt="" className="size-12 rounded-full object-cover" />
                  )}
                  <span>
                    <span className="block font-semibold">{item.author_name}</span>
                    {(item.author_role || item.author_organization) && (
                      <span className="block text-sm text-ink-muted">
                        {[item.author_role, item.author_organization].filter(Boolean).join(', ')}
                      </span>
                    )}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
