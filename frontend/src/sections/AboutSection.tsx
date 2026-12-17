import { Download } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '../components/motion/Reveal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useLocale } from '../i18n/context'
import { isSafeUrl } from '../lib/format'
import type { Education, Profile } from '../lib/api/types'
import { sectionIds } from '../routes/paths'

/** Sobre mim: a biografia e, ao lado, os factos (formação, local, CV). Só o que está preenchido. */
export function AboutSection({ profile, education }: { profile: Profile; education: Education[] }) {
  const { locale, t } = useLocale()
  const paragraphs = profile.long_bio?.split(/\n{2,}/).filter(Boolean) ?? []
  const cvUrl = isSafeUrl(profile.cv_url) ? profile.cv_url : null

  return (
    <section
      aria-labelledby="about-title"
      className="scroll-mt-12 bg-band py-20 text-band-ink sm:py-28"
      id={sectionIds[locale].about}
    >
      <div className="mx-auto grid max-w-content gap-x-16 gap-y-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <div>
          <SectionHeader title={t.about.title} id="about-title" />
          <Reveal className="mt-8 space-y-6">
            {paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'text-xl leading-relaxed sm:text-2xl sm:leading-[1.5]'
                    : 'max-w-[42rem] text-lg leading-relaxed text-band-muted'
                }
              >
                {paragraph}
              </p>
            ))}
            {paragraphs.length === 0 && profile.interests.length > 0 && (
              <p className="text-xl leading-relaxed sm:text-2xl">{profile.interests.join(', ')}.</p>
            )}
          </Reveal>
        </div>

        <dl className="grid content-start gap-8 lg:pt-3">
          {education.length > 0 && (
            <Fact label={t.about.education}>
              {education.map((item) => (
                <div key={item.id} className="mt-1 space-y-1">
                  <p className="font-display text-xl leading-snug font-bold">{item.degree}</p>
                  {item.specialization && <p>{item.specialization}</p>}
                  <p className="text-band-muted">
                    {item.institution}
                    {item.is_current && `, ${t.about.current}`}
                  </p>
                </div>
              ))}
            </Fact>
          )}
          {profile.approach && <Fact label={t.about.approach}>{profile.approach}</Fact>}
          {profile.goals && <Fact label={t.about.goals}>{profile.goals}</Fact>}
          {profile.location && <Fact label={t.about.location}>{profile.location}</Fact>}
          {cvUrl && (
            <Fact label={t.about.cv}>
              <a
                href={cvUrl}
                download
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                <Download aria-hidden="true" className="size-4" />
                {t.contact.cv}
              </a>
            </Fact>
          )}
        </dl>
      </div>
    </section>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-band-line pt-4">
      <dt className="text-sm text-band-muted">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  )
}
