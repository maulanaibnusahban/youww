import * as m from 'motion/react-m'
import { useReducedMotion } from 'motion/react'
import { duration, ease } from '../../lib/animation.js'

export function WordReveal({ text, shown, delay = 0 }) {
  const reduced = useReducedMotion()
  const words = text.split(' ')

  return words.map((word, index) => (
    <span key={`${index}-${word}`} className="inline-block overflow-hidden align-top pb-[.12em]">
      <m.span
        className="inline-block"
        initial={false}
        animate={{ y: shown || reduced ? 0 : '106%', opacity: shown || !reduced ? 1 : 0.91 }}
        transition={{ duration: reduced ? duration.quick : duration.reveal, delay: reduced ? 0 : delay + index * 0.075, ease }}
      >
        {word}
      </m.span>
      {index < words.length - 1 && <span className="whitespace-pre"> </span>}
    </span>
  ))
}
