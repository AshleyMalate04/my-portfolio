import { useEffect, useState } from 'react'

/** Id da secção que o visitante está a ler: a última cujo topo já passou o terço superior do ecrã. */
export function useActiveSection(ids: string[], enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    if (!enabled) return
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight / 3
      // A ordem do menu pode não ser a da página, por isso compara-se a posição real.
      const passed = key
        .split('|')
        .map((id) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? Infinity }))
        .filter((section) => section.top <= line)
        .sort((a, b) => b.top - a.top)
      setActive(passed[0]?.id ?? null)
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [key, enabled])

  return enabled ? active : null
}
