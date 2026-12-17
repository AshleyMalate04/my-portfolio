import type { ReactNode } from 'react'

/** Janela de navegador desenhada em CSS, para mostrar o ecrã de um projecto. */
export function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-cream-50/15 bg-coffee-800 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.55)]">
      <div aria-hidden="true" className="flex h-6 items-center gap-1.5 px-3 sm:h-8 sm:px-4">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-cream-50/25" />
        ))}
      </div>
      <div className="aspect-video overflow-hidden bg-surface-alt">{children}</div>
    </div>
  )
}
