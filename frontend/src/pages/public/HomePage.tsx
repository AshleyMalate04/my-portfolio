import { QueryState } from '../../components/QueryState'
import { useSeo } from '../../components/seo/useSeo'
import { TechMarquee } from '../../components/ui/TechMarquee'
import { visibleSections, useHomeData } from '../../hooks/useHomeData'
import { useLocale } from '../../i18n/context'
import { locales, type Locale } from '../../i18n/locales'
import type { HomeData } from '../../lib/api/types'
import { paths } from '../../routes/paths'
import { AboutSection } from '../../sections/AboutSection'
import { ContactSection } from '../../sections/contact/ContactSection'
import { HeroSection } from '../../sections/HeroSection'
// import { JourneySection } from '../../sections/JourneySection' // Percurso oculto por agora
import { ProcessSection } from '../../sections/ProcessSection'
import { ProjectsSection } from '../../sections/ProjectsSection'
import { ServicesSection } from '../../sections/ServicesSection'
import { SkillsSection } from '../../sections/SkillsSection'
import { TestimonialsSection } from '../../sections/TestimonialsSection'

export function HomePage() {
  const home = useHomeData()

  return (
    <QueryState query={home} loading={<HomeSkeleton />}>
      {(data) => <HomeContent data={data} />}
    </QueryState>
  )
}

function HomeContent({ data }: { data: HomeData }) {
  const { locale } = useLocale()
  const visible = visibleSections(data)
  const { profile, settings } = data

  useSeo({
    title: settings.seo_title ?? profile?.full_name ?? 'Portfólio',
    description: settings.seo_description ?? profile?.short_bio,
    locale,
    alternates: Object.fromEntries(locales.map((code) => [code, paths.home(code)])) as Record<Locale, string>,
    image: settings.og_image?.url ?? profile?.photo?.url,
    type: 'profile',
    jsonLd: profile
      ? {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.full_name,
          jobTitle: profile.headline ?? undefined,
          description: profile.short_bio ?? undefined,
          image: profile.photo?.url,
          email: profile.public_email ? `mailto:${profile.public_email}` : undefined,
          address: profile.location ? { '@type': 'PostalAddress', addressLocality: profile.location } : undefined,
          alumniOf: data.journey.education.map((item) => ({ '@type': 'CollegeOrUniversity', name: item.institution })),
          knowsAbout: data.skills.flatMap((category) => category.skills.map((skill) => skill.name)),
          sameAs: data.social_links.map((link) => link.url).filter((url) => url.startsWith('http')),
        }
      : null,
  })

  return (
    <>
      {profile && <HeroSection profile={profile} hasProjects={visible.projects} showContact={visible.contact} />}
      {visible.skills && (
        <TechMarquee items={data.skills.flatMap((category) => category.skills.map((skill) => skill.name))} />
      )}
      {visible.projects && <ProjectsSection data={data} />}
      {visible.about && profile && <AboutSection profile={profile} education={data.journey.education} />}
      {visible.services && <ServicesSection services={data.services} showContact={visible.contact} />}
      {visible.skills && <SkillsSection categories={data.skills} />}
      {/* Percurso: oculto por agora. Para voltar a mostrar, descomente esta linha e o import no topo
          (e a entrada "journey" do menu em layouts/PublicLayout.tsx).
      {visible.journey && <JourneySection journey={data.journey} />}
      */}
      {visible.process && <ProcessSection steps={data.process_steps} />}
      {visible.testimonials && <TestimonialsSection testimonials={data.testimonials} />}
      {visible.contact && <ContactSection profile={profile} socialLinks={data.social_links} settings={settings} />}
    </>
  )
}

/** Esqueleto com as proporções da abertura, para evitar saltos de layout enquanto os dados chegam. */
function HomeSkeleton() {
  const { t } = useLocale()

  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{t.states.loading}</span>
      <div aria-hidden="true" className="hero -mt-22 bg-accent lg:bg-transparent">
        <div className="mx-auto flex min-h-[inherit] max-w-content flex-col justify-end gap-6 px-4 pb-12 sm:px-6 lg:justify-center lg:pb-0">
          <div className="h-48 max-w-lg rounded-card bg-ink/5 sm:h-64" />
          <div className="h-16 max-w-md rounded-card bg-ink/5" />
        </div>
      </div>
    </div>
  )
}
