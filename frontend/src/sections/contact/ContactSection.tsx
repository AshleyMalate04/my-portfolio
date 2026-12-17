import { MessageCircle } from 'lucide-react'
import { buttonStyles } from '../../components/ui/styles'
import { useLocale } from '../../i18n/context'
import type { Messages } from '../../i18n/messages'
import { formatPhone, isSafeUrl, whatsappUrl } from '../../lib/format'
import type { Profile, SiteSettings, SocialLink } from '../../lib/api/types'
import { sectionIds } from '../../routes/paths'

interface ContactSectionProps {
  profile: Profile | null
  socialLinks: SocialLink[]
  settings: SiteSettings
}

interface Channel {
  key: string
  label: string
  value: string
  href: string
  external: boolean
}

const order = ['whatsapp', 'email', 'phone', 'linkedin', 'github']

/** Endereço legível: sem protocolo, "www.", parâmetros nem barra final (ex.: linkedin.com/in/nome). */
function handleOf(url: string): string {
  return url
    .replace(/^(https?:\/\/|mailto:)/, '')
    .replace(/^www\./, '')
    .replace(/[?#].*$/, '')
    .replace(/\/$/, '')
}

/** Junta os contactos do perfil e as redes sociais publicadas, sem duplicar plataformas. */
function buildChannels(profile: Profile | null, socialLinks: SocialLink[], t: Messages['contact']): Channel[] {
  const channels: Channel[] = []
  const add = (key: string, label: string, value: string, href: string, external: boolean) => {
    if (!channels.some((channel) => channel.key === key) && isSafeUrl(href)) {
      channels.push({ key, label, value, href, external })
    }
  }

  const whatsapp = profile?.whatsapp ? whatsappUrl(profile.whatsapp) : null
  if (profile?.whatsapp && whatsapp) add('whatsapp', t.whatsapp, formatPhone(profile.whatsapp), whatsapp, true)
  if (profile?.public_email) add('email', t.email, profile.public_email, `mailto:${profile.public_email}`, false)
  if (profile?.phone)
    add('phone', t.phone, formatPhone(profile.phone), `tel:${profile.phone.replace(/\s/g, '')}`, false)

  const known: Record<string, string> = {
    whatsapp: t.whatsapp,
    linkedin: t.linkedin,
    github: t.github,
    email: t.email,
    website: t.website,
  }
  for (const link of socialLinks) {
    const key = known[link.platform] ? link.platform : `${link.platform}-${link.url}`
    add(
      key,
      link.label ?? known[link.platform] ?? link.platform,
      handleOf(link.url),
      link.url,
      !link.url.startsWith('mailto:'),
    )
  }

  const rank = (key: string) => (order.indexOf(key) === -1 ? order.length : order.indexOf(key))
  return channels.sort((a, b) => rank(a.key) - rank(b.key))
}

/**
 * Última secção do site: o convite, o WhatsApp como caminho mais curto e,
 * ao lado, os restantes contactos e o CV.
 */
export function ContactSection({ profile, socialLinks, settings }: ContactSectionProps) {
  const { locale, t } = useLocale()
  const [main, ...others] = buildChannels(profile, socialLinks, t.contact)
  const headline = settings.contact_headline || t.contact.headlineFallback
  const cvUrl = isSafeUrl(profile?.cv_url) ? profile.cv_url : null

  return (
    <section
      id={sectionIds[locale].contact}
      aria-labelledby="contact-title"
      className="on-accent scroll-mt-12 bg-accent pt-20 pb-10 text-coffee-950 sm:pt-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2
              id="contact-title"
              className="max-w-[12ch] text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.035em]"
            >
              {headline}
            </h2>
            {main ? (
              <a href={main.href} {...newTab(main)} className={`${buttonStyles.onAccent} mt-10 min-h-14 px-7 text-lg`}>
                {main.key === 'whatsapp' && <MessageCircle aria-hidden="true" className="size-5" />}
                {main.key === 'whatsapp' ? t.contact.writeOnWhatsapp : main.label}
              </a>
            ) : (
              !cvUrl && <p className="mt-10 text-lg">{t.contact.noChannels}</p>
            )}
          </div>

          {(others.length > 0 || cvUrl) && (
            <div className="self-end">
              <h3 className="sr-only">{t.contact.channels}</h3>
              <ul className="border-b border-coffee-950/30">
                {others.map((channel) => (
                  <li key={channel.key} className="border-t border-coffee-950/30">
                    <a href={channel.href} {...newTab(channel)} className={rowStyle}>
                      <span>{channel.label}</span>
                      <span className="truncate font-semibold group-hover:underline">{channel.value}</span>
                    </a>
                  </li>
                ))}
                {cvUrl && (
                  <li className="border-t border-coffee-950/30">
                    <a href={cvUrl} download className={rowStyle}>
                      <span>CV</span>
                      <span className="font-semibold group-hover:underline">{t.contact.cv}</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {profile && (
          <p className="mt-20 text-sm sm:mt-28">{[profile.full_name, profile.location].filter(Boolean).join(', ')}</p>
        )}
      </div>
    </section>
  )
}

const rowStyle =
  'group grid min-h-14 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4 py-3 underline-offset-4 sm:grid-cols-[8rem_minmax(0,1fr)]'

function newTab(channel: Channel) {
  return channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
