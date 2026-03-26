import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

interface AnimateInProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'section' | 'article' | 'p' | 'span'
}

const ease = [0.22, 1, 0.36, 1] as const

export default function AnimateIn({
  children,
  className = '',
  delay = 0,
  y = 24,
  as = 'div',
}: AnimateInProps) {
  const prefersReduced = useReducedMotion()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const MotionEl = motion[as]

  if (prefersReduced) {
    const El = as
    return <El className={className}>{children}</El>
  }

  return (
    <MotionEl
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </MotionEl>
  )
}
