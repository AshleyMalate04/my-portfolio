/** Usado enquanto não existe fotografia carregada no backoffice: só as iniciais, sem imitar uma pessoa. */
export function InitialsPortrait({ initials, label }: { initials: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} ${initials}`}
      className="flex h-full w-full items-end justify-center font-display text-[clamp(8rem,22vw,18rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-coffee-950"
    >
      <span aria-hidden="true">{initials}</span>
    </div>
  )
}
