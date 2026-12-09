import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { duration, ease } from '../../lib/animation.js'

const viewport = { once: true, amount: 0.16 }

export function ScrollReveal({ as: Element = m.div, children, className, delay = 0, distance = 20 }) {
  const reduced = useReducedMotion()

  return (
    <Element
      className={className}
      initial={{ opacity: reduced ? 0.94 : 0.88, y: reduced ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: reduced ? duration.quick : duration.reveal, delay: reduced ? 0 : delay, ease }}
    >
      {children}
    </Element>
  )
}
