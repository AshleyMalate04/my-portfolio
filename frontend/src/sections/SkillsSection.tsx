import { useState } from 'react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TechLogo } from '../components/ui/TechLogo'
import { useLocale } from '../i18n/context'
import type { SkillCategory } from '../lib/api/types'
import { sectionIds } from '../routes/paths'

/**
 * Todas as tecnologias à vista, com o logótipo. Escolher uma área destaca as que lhe pertencem,
 * sem esconder as outras. Sem barras nem percentagens.
 */
export function SkillsSection({ categories }: { categories: SkillCategory[] }) {
  const { locale, t } = useLocale()
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <section
      id={sectionIds[locale].skills}
      aria-labelledby="skills-title"
      className="scroll-mt-12 bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeader title={t.skills.title} id="skills-title" />

        {categories.length > 1 && (
          <div role="group" aria-label={t.skills.filter} className="mt-8 flex flex-wrap gap-x-7 gap-y-1">
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                aria-pressed={selected === category.slug}
                onClick={() => setSelected(selected === category.slug ? null : category.slug)}
                className="min-h-11 text-lg text-ink-muted decoration-accent decoration-[3px] underline-offset-8 transition-colors duration-fast hover:text-ink aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:underline"
              >
                {category.name}
              </button>
            ))}
          </div>
        )}

        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-4 sm:gap-x-11 sm:gap-y-6">
          {categories.flatMap((category) =>
            category.skills.map((skill) => {
              const dimmed = selected !== null && selected !== category.slug
              return (
                <li
                  key={`${category.slug}-${skill.name}`}
                  className={`flex items-center gap-2.5 font-display text-[clamp(1.15rem,2vw,1.6rem)] leading-tight font-bold tracking-[-0.02em] transition-opacity duration-base ${dimmed ? 'opacity-20' : ''}`}
                >
                  <TechLogo slug={skill.technology?.slug} className="size-[0.95em]" />
                  <span>{skill.name}</span>
                </li>
              )
            }),
          )}
        </ul>
      </div>
    </section>
  )
}
