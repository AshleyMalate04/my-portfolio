import type { ReactNode } from 'react'

/** Portátil desenhado em CSS, para mostrar o ecrã de um projecto no seu contexto. */
export function LaptopFrame({ children }: { children: ReactNode }) {
  return (
    <div className="px-[5%]">
      <div className="rounded-t-[1.1rem] border border-coffee-950/20 bg-coffee-950 p-[2%] pb-[2.4%] dark:border-cream-50/20">
        <div className="aspect-video overflow-hidden rounded-[0.3rem] bg-surface-alt">{children}</div>
      </div>
      <div className="relative -mx-[5.5%] h-3 rounded-b-[0.9rem] bg-linear-to-b from-[#d9d2c6] to-[#a59b8d] sm:h-4">
        <div className="mx-auto h-1/2 w-[15%] rounded-b-md bg-[#8d8374]" />
      </div>
    </div>
  )
}
