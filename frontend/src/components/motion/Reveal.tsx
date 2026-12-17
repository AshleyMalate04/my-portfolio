import { m, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { motionDuration, motionEase } from './config'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article'
}

/**
 * Revela o conteúdo ao entrar no ecrã (uma vez). Com movimento reduzido, o conteúdo é
 * mostrado imediatamente: nada fica escondido à espera de uma animação.
 */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = as

  if (reduce) return <Tag className={className}>{children}</Tag>

  const Motion = m[as]

  return (
    <Motion
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: motionDuration.base, ease: motionEase, delay }}
    >
      {children}
    </Motion>
  )
}

/** Transição suave entre páginas. Não bloqueia a navegação nem o histórico. */
export function PageTransition({ children, id }: { children: ReactNode; id: string }) {
  const reduce = useReducedMotion()

  if (reduce) return <>{children}</>

  return (
    <m.div
      key={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: motionDuration.fast, ease: motionEase }}
    >
      {children}
    </m.div>
  )
}
