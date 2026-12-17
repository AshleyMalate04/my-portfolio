import { Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { buttonStyles } from '../components/ui/styles'
import { useLocale } from '../i18n/context'
import { locales } from '../i18n/locales'
import type { SectionKey } from '../lib/api/types'
import { paths, translatePath } from '../routes/paths'
import { ThemeSwitcher } from '../theme/ThemeSwitcher'
import { BrandMark } from './Brand'
import type { BrandSettings } from './brandSettings'

export interface NavItem {
  key: SectionKey | 'top'
  label: string
  to: string
}

const pill = 'bg-coffee-950 text-cream-50 dark:bg-coffee-800'

/**
 * Cabeçalho numa cápsula escura que flutua sobre a página, com a secção actual assinalada.
 * Ocupa 5,5rem; a abertura da página inicial passa por baixo.
 */
export function SiteHeader({
  items,
  activeKey,
  ctaTo,
  ctaLabel,
  brand,
}: {
  items: NavItem[]
  activeKey: string | null
  ctaTo: string | null
  ctaLabel?: string | null
  brand: BrandSettings
}) {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  // Fecha o menu quando se escolhe um destino.
  const close = () => setOpen(false)

  // Escape fecha o menu e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Com dois idiomas, um único botão leva ao outro: mostra o código do idioma de destino.
  const other = locales[(locales.indexOf(locale) + 1) % locales.length] ?? locale

  return (
    <header className="on-band pointer-events-none sticky top-0 z-40 h-22 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="pointer-events-auto mx-auto max-w-[74rem]">
        <div className={`flex h-16 items-center justify-between gap-3 rounded-pill pr-2.5 pl-3 ${pill}`}>
          <Link
            to={paths.home(locale)}
            onClick={close}
            className="inline-flex min-h-11 items-center gap-2.5 font-display text-lg font-extrabold tracking-tight whitespace-nowrap"
          >
            <BrandMark brand={brand} />
          </Link>

          <nav aria-label={t.nav.primary} className="hidden lg:block">
            <ul className="flex items-center gap-2 text-[0.95rem]">
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    aria-current={item.key === activeKey ? 'true' : undefined}
                    className="inline-flex min-h-11 items-center px-3 font-medium decoration-2 underline-offset-8 transition-colors duration-fast hover:text-mango-500 aria-[current]:text-mango-500 aria-[current]:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              to={translatePath(pathname, locale, other)}
              onClick={close}
              lang={other}
              hrefLang={other}
              className="inline-flex size-11 items-center justify-center rounded-pill text-sm font-semibold uppercase transition-colors duration-fast hover:bg-cream-50/10"
            >
              <span className="sr-only">{t.languageSwitch[other]}</span>
              <span aria-hidden="true">{other}</span>
            </Link>
            <ThemeSwitcher className="bg-cream-50/10 text-cream-50 hover:bg-cream-50/20" />
            {ctaTo && (
              // Contentor próprio: "hidden" no mesmo elemento colidiria com o inline-flex do botão.
              <span className="hidden sm:block">
                <Link to={ctaTo} onClick={close} className={`${buttonStyles.light} min-h-11 px-5 text-[0.95rem]`}>
                  {ctaLabel || t.nav.cta}
                </Link>
              </span>
            )}
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-pill transition-colors duration-fast hover:bg-cream-50/10 lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
              {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </div>

        <div id={menuId} hidden={!open} className={`mt-2 rounded-[2rem] p-5 lg:hidden ${pill}`}>
          <nav aria-label={t.nav.primary}>
            <ul>
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    onClick={close}
                    aria-current={item.key === activeKey ? 'true' : undefined}
                    className="flex min-h-13 items-center px-3 font-display text-2xl font-bold aria-[current]:text-mango-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {ctaTo && (
              <Link to={ctaTo} onClick={close} className={`${buttonStyles.light} mt-4 w-full sm:hidden`}>
                {ctaLabel || t.nav.cta}
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
