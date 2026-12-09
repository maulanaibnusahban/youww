import { useRef } from 'react'
import { useReducedMotion, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useScrollProgress } from '../../hooks/useScrollProgress.js'

export function Marquee({ text }) {
  const band = useRef(null)
  const reduced = useReducedMotion()
  const progress = useScrollProgress(band, ['start end', 'end start'])
  const x = useTransform(progress, [0, 1], ['-6%', '-27%'])

  return (
    <div ref={band} data-tone="night" className="overflow-clip border-y border-line-night bg-night py-4 text-white sm:py-5" aria-hidden="true">
      <m.div className="flex w-max items-center gap-7 whitespace-nowrap sm:gap-10" style={{ x: reduced ? '-6%' : x }}>
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} className="flex items-center gap-7 sm:gap-10">
            <span className="marquee-word font-display font-medium italic uppercase">{text}</span>
            <span className="size-1.5 rotate-45 border border-silver sm:size-2.5" />
          </span>
        ))}
      </m.div>
    </div>
  )
}
