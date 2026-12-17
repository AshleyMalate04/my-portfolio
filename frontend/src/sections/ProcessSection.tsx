import { SectionHeader } from '../components/ui/SectionHeader'
import { useLocale } from '../i18n/context'
import type { ProcessStep } from '../lib/api/types'
import { sectionIds } from '../routes/paths'

/** Como trabalho: as etapas, pela ordem em que acontecem. */
export function ProcessSection({ steps }: { steps: ProcessStep[] }) {
  const { locale, t } = useLocale()

  return (
    <section
      id={sectionIds[locale].process}
      aria-labelledby="process-title"
      className="scroll-mt-12 bg-surface-alt py-20 sm:py-24"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeader title={t.process.title} id="process-title" />
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {steps.map((step) => (
            <li key={step.id}>
              <h3 className="text-xl leading-tight font-bold">{step.title}</h3>
              {step.description && <p className="mt-3 leading-relaxed text-ink-muted">{step.description}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
