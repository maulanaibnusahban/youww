import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { duration, ease } from '../lib/animation.js'

const particles = Array.from({ length: 20 }, (_, index) => {
  const angle = (index * Math.PI) / 9.5
  const distance = 55 + ((index * 27) % 71)

  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 21,
    rotation: (index % 2 ? 1 : -1) * (90 + index * 8),
    size: 3 + (index % 3),
  }
})

export function Candle({ blownOut }) {
  const reduced = useReducedMotion()

  return (
    <div className="relative mx-auto w-52 max-w-full sm:w-62" aria-hidden="true">
      <svg viewBox="0 0 248 222" className="w-full" fill="none">
        <circle cx="124" cy="111" r="97" stroke="#d5d5d5" />
        <circle cx="124" cy="111" r="87" stroke="#dfdfdf" strokeDasharray="1 5" strokeLinecap="round" />
        <path d="M124 10v8m0 186v8M22 111h8m188 0h8" stroke="#b2b2b2" />

        <path d="M70 178h108M85 178l6 9h66l6-9" stroke="#252525" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M92 176v-22c0-3 3-6 6-6h52c3 0 6 3 6 6v22" fill="#f4f4f4" stroke="#252525" strokeWidth="1.5" />
        <path d="M92 159c6 0 6 4 12 4s6-4 12-4 6 4 12 4 6-4 12-4 6 4 12 4h4" stroke="#777" strokeWidth="1.2" />
        <path d="M118 147v-44c0-2 1-3 3-3h6c2 0 3 1 3 3v44z" fill="#f4f4f4" stroke="#252525" strokeWidth="1.4" />
        <path d="m118 118 12-7m-12 19 12-7m-12 19 12-7" stroke="#808080" strokeWidth="1.2" />
        <path d="M124 101v-9" stroke="#252525" strokeWidth="1.5" strokeLinecap="round" />

        <m.g
          className="candle-flame"
          initial={false}
          animate={{ opacity: blownOut ? 0 : 1, scaleY: blownOut && !reduced ? 0.25 : 1 }}
          transition={{ duration: duration.quick, ease }}
        >
          <path className="candle-flicker" d="M124 94c-6 0-9-4-9-9 0-7 6-13 9-21 1 7 9 14 9 21 0 5-3 9-9 9Z" fill="#202020" />
          <path d="M124 92c-2 0-3-2-3-4 0-3 2-6 3-8 1 3 4 5 4 8 0 2-2 4-4 4Z" fill="#f4f4f4" />
          <path d="M104 80l-5-2m45 2 5-2m-39-12-3-4m31 4 3-4" stroke="#777" strokeWidth="1.15" strokeLinecap="round" />
        </m.g>

        {blownOut && !reduced && (
          <m.path
            d="M124 91c-6-10 7-11 1-20-5-7-1-12 4-15"
            stroke="#777"
            strokeWidth="1.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 0.85, 0], y: [0, -5, -16] }}
            transition={{ duration: duration.celebration, times: [0, 0.48, 1], ease }}
          />
        )}
      </svg>

      {blownOut && !reduced && (
        <div className="pointer-events-none absolute top-[37%] left-1/2">
          {particles.map(({ x, y, rotation, size }, index) => (
            <m.span
              key={index}
              className={`absolute border border-ink ${index % 3 === 0 ? 'rounded-full' : ''} ${index % 2 === 0 ? 'bg-ink' : 'bg-white'}`}
              style={{ width: size, height: size }}
              initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
              animate={{ x, y: [0, y, y + 21], opacity: [0, 1, 0], rotate: rotation }}
              transition={{ duration: duration.celebration, delay: (index % 4) * 0.015, ease }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
