/** Título das secções da página inicial. */
export function SectionHeader({ title, id, className = '' }: { title: string; id: string; className?: string }) {
  return (
    <h2
      id={id}
      className={`text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] font-extrabold tracking-[-0.025em] ${className}`}
    >
      {title}
    </h2>
  )
}
