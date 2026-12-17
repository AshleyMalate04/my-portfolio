/** Faixa com as tecnologias que uso. Decorativa: a lista completa está em "Competências". */
export function TechMarquee({ items }: { items: string[] }) {
  if (items.length < 3) return null
  // Duas voltas completas por cópia garantem que a faixa cobre ecrãs largos.
  const loop = [...items, ...items]

  return (
    <div aria-hidden="true" className="marquee overflow-hidden bg-band py-4 text-band-ink">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {loop.map((name, i) => (
              <li
                key={`${name}-${i}`}
                className="flex items-center font-display text-lg font-bold whitespace-nowrap after:mx-7 after:size-2 after:rounded-full after:bg-accent after:content-['']"
              >
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
