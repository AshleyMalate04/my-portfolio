const circles = Array.from({ length: 16 }, (_, i) => ({
  cx: 400 + Math.cos(i * 0.4) * 26,
  cy: 400 + Math.sin(i * 0.4) * 26,
  r: 270 + i * 6,
}))

/** Fundo dos painéis com imagens: um disco suave e linhas circulares desencontradas, na cor do texto. */
export function Rings({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 800" className={`pointer-events-none absolute ${className}`}>
      <circle cx="400" cy="400" r="270" fill="currentColor" opacity="0.18" />
      {circles.map((circle) => (
        <circle key={circle.r} {...circle} fill="none" stroke="currentColor" strokeWidth="1.2" />
      ))}
    </svg>
  )
}
