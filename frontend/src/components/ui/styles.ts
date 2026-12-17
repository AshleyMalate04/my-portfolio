/**
 * Classes partilhadas de botões, para que links e botões tenham o mesmo aspecto
 * sem duplicar estilos. Áreas de toque com pelo menos 44px de altura (WCAG 2.5.8).
 */
const buttonBase =
  'group inline-flex min-h-12 items-center justify-center gap-2 rounded-pill px-6 font-semibold transition-colors duration-fast disabled:pointer-events-none disabled:opacity-60'

export const buttonStyles = {
  base: buttonBase,
  /** Manga com texto café (contraste ≈ 9:1). */
  primary: `${buttonBase} bg-accent text-coffee-950 hover:bg-mango-400`,
  dark: `${buttonBase} bg-ink text-ink-inverse hover:bg-accent hover:text-coffee-950`,
  outline: `${buttonBase} border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-ink-inverse`,
  /** Sobre fundo escuro, igual nos dois temas. */
  light: `${buttonBase} bg-cream-50 text-coffee-950 hover:bg-mango-500`,
  /** Sobre fundo manga, igual nos dois temas. */
  onAccent: `${buttonBase} bg-coffee-950 text-cream-50 hover:bg-coffee-800`,
}
