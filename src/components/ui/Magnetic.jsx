import * as m from 'motion/react-m'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export function Magnetic({ children, className = '' }) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 290, damping: 22 })
  const springY = useSpring(y, { stiffness: 290, damping: 22 })

  function move(event) {
    if (reduced || event.pointerType !== 'mouse') return

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - left - width / 2) * 0.13)
    y.set((event.clientY - top - height / 2) * 0.19)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <span className={`inline-flex ${className}`} onPointerMove={move} onPointerLeave={reset}>
      <m.span className="inline-flex" style={reduced ? undefined : { x: springX, y: springY }}>
        {children}
      </m.span>
    </span>
  )
}
