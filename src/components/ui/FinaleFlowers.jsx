import { useEffect, useId, useRef, useState } from 'react'
import { clamp } from 'motion/react'
import * as m from 'motion/react-m'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { duration, ease } from '../../lib/animation.js'

const hoverQuery = '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const fieldWidth = 240
const fieldHeight = 440
const edgeInset = 14
const repulsionRadius = 100
const particleShapes = ['petal', 'dot', 'bloom', 'petal', 'spark', 'dot', 'bloom']
const particlePositions = [
  [83, 43], [134, 35], [172, 66], [105, 76], [43, 77], [145, 96],
  [66, 112], [203, 111], [108, 126], [158, 142], [53, 149], [199, 164],
  [82, 175], [145, 178], [179, 197], [45, 208], [101, 216], [151, 228],
  [195, 239], [28, 248], [69, 239], [102, 259], [136, 265], [199, 278],
  [49, 300], [160, 301], [92, 314], [189, 320], [136, 342], [39, 360],
  [107, 372], [66, 395], [157, 386], [188, 361],
]

const petalDrops = [
  { inset: 18, top: 14, size: 19, delay: 0.05, drift: 27, angle: -48, shape: 'petal' },
  { inset: 63, top: 22, size: 24, delay: 0.21, drift: -19, angle: 20, shape: 'petal' },
  { inset: 36, top: 10, size: 15, delay: 0.36, drift: 18, angle: -32, shape: 'bloom' },
  { inset: 76, top: 35, size: 19, delay: 0.13, drift: 28, angle: 54, shape: 'petal' },
  { inset: 12, top: 43, size: 21, delay: 0.28, drift: 16, angle: -22, shape: 'petal' },
  { inset: 48, top: 51, size: 15, delay: 0.43, drift: -24, angle: 28, shape: 'bloom' },
  { inset: 84, top: 17, size: 17, delay: 0.48, drift: -21, angle: -62, shape: 'petal' },
  { inset: 29, top: 31, size: 17, delay: 0.16, drift: 31, angle: 16, shape: 'bloom' },
  { inset: 58, top: 41, size: 23, delay: 0.55, drift: -26, angle: 65, shape: 'petal' },
]

function FlowerField({ side, id }) {
  const mirrored = side === 'right'

  return (
    <svg
      className="finale-flower-field"
      data-flower-field={side}
      viewBox={`0 0 ${fieldWidth} ${fieldHeight}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      <defs>
        <g id={`${id}-bloom`} strokeWidth=".8">
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse key={angle} cy="-5" rx="2.7" ry="3.3" transform={`rotate(${angle})`} fill="currentColor" fillOpacity=".08" />
          ))}
          <circle r="1.7" fill="currentColor" stroke="none" />
        </g>
        <g id={`${id}-petal`} strokeWidth=".9">
          <path d="M-4.5 2.4C-5.9-2.7-.1-5.5 5.1-4.4C5 1.5.1 5.8-4.5 2.4Z" fill="currentColor" fillOpacity=".13" />
          <path d="M-3.8 1.6 2.8-2.6" strokeOpacity=".7" />
        </g>
        <circle id={`${id}-dot`} r="1.5" fill="currentColor" stroke="none" />
        <path id={`${id}-spark`} d="M0-4.3Q.6-.6 4.3 0Q.6.6 0 4.3Q-.6.6-4.3 0Q-.6-.6 0-4.3Z" strokeWidth=".8" />
      </defs>

      <g transform={mirrored ? 'translate(240 -25) scale(-1 1)' : undefined} opacity=".72">
        <path d="M47 402c34-29 63-65 76-111 10-35 11-71 1-104m-19 150c-10-35-30-61-56-73m72 33c26-16 42-36 51-61" strokeWidth=".85" vectorEffect="non-scaling-stroke" />
        <path d="M78 366c-21-4-36-18-40-34 18 3 36 14 40 34ZM94 350c6-22 22-36 39-41-4 18-20 35-39 41ZM115 307c-19-11-26-29-23-46 15 10 24 27 23 46ZM130 251c11-19 29-29 45-26-8 16-27 26-45 26ZM76 288c-16 4-33-3-43-15 17-4 33 2 43 15Z" strokeWidth=".7" vectorEffect="non-scaling-stroke" />
        <use href={`#${id}-bloom`} transform="translate(123 180) rotate(-12) scale(1.7)" />
        <use href={`#${id}-bloom`} transform="translate(47 261) rotate(-24) scale(1.12)" />
        <use href={`#${id}-bloom`} transform="translate(173 231) rotate(15) scale(.85)" />
        <path d="M28 418c21-6 54-9 77-7m-55 15c10-2 27-4 41-3" strokeWidth=".7" vectorEffect="non-scaling-stroke" opacity=".53" />
      </g>

      {particlePositions.map(([leftX, leftY], index) => {
        const x = mirrored ? fieldWidth - leftX + (index % 3 - 1) * 7 : leftX
        const y = mirrored ? leftY + (index % 4 - 1.5) * 10 : leftY
        const shape = particleShapes[index % particleShapes.length]
        const size = .63 + ((index * 7) % 11) * .075
        const angle = index * 29 % 160 - 80

        return (
          <g key={`${leftX},${leftY}`} transform={`translate(${x} ${y})`}>
            <g className="finale-flower-particle" data-x={x} data-y={y}>
              <use href={`#${id}-${shape}`} transform={`rotate(${angle}) scale(${size})`} opacity={.38 + index % 5 * .075} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}

function FallingPetals({ symbols }) {
  const [finished, setFinished] = useState(false)
  if (finished) return null

  return (
    <m.div
      className="finale-petal-shower absolute inset-0 overflow-clip"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: duration.petalFall, times: [0, 0.8, 1], ease }}
      onAnimationComplete={() => setFinished(true)}
    >
      {['left', 'right'].map((side) => {
        const mirrored = side === 'right'
        const direction = mirrored ? -1 : 1

        return (
          <div key={side} className="absolute inset-y-0 w-[clamp(2.75rem,12vw,5rem)] sm:w-1/5 lg:w-[28%]" style={{ [side]: 0 }}>
            {petalDrops.map(({ inset, top, size, delay, drift, angle, shape }) => {
              const start = delay + (mirrored ? 0.11 : 0)
              return (
                <svg
                  key={inset}
                  className="finale-falling-petal absolute"
                  viewBox="-9 -9 18 18"
                  stroke="currentColor"
                  fill="none"
                  strokeLinecap="round"
                  focusable="false"
                  style={{
                    [side]: `${inset}%`,
                    top: `${top + (mirrored ? 5 : 0)}%`,
                    width: size,
                    height: size,
                    '--petal-delay': `${start}s`,
                    '--petal-time': `${duration.petalFall - start}s`,
                    '--petal-drift': `${direction * drift}px`,
                    '--petal-angle': `${direction * angle}deg`,
                    '--petal-spin': `${direction * 155}deg`,
                  }}
                >
                  <use href={`#${symbols}-${shape}`} />
                </svg>
              )
            })}
          </div>
        )
      })}
    </m.div>
  )
}

function spreadParticles(particles, bounds, pointer) {
  if (!bounds.width || !bounds.height) return

  const scaleX = bounds.width / fieldWidth
  const scaleY = bounds.height / fieldHeight

  for (const { element, x, y } of particles) {
    const dx = bounds.left + x * scaleX - pointer.x
    const dy = bounds.top + y * scaleY - pointer.y
    const distance = Math.hypot(dx, dy)

    if (distance >= repulsionRadius) {
      element.style.removeProperty('transform')
      continue
    }

    const proximity = 1 - distance / repulsionRadius
    const travel = 54 * proximity ** 2
    const directionX = distance ? dx / distance : (x < fieldWidth / 2 ? 1 : -1)
    const directionY = dy / (distance || 1)
    const offsetX = clamp(edgeInset - x, fieldWidth - edgeInset - x, directionX * travel / scaleX)
    const offsetY = clamp(edgeInset - y, fieldHeight - edgeInset - y, directionY * travel / scaleY)
    element.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${directionX * proximity * 15}deg)`
  }
}

export function FinaleFlowers({ areaRef, showPetals }) {
  const id = useId()
  const leftSymbols = `${id}-left`
  const artwork = useRef(null)
  const interactive = useMediaQuery(hoverQuery)

  useEffect(() => {
    if (!interactive || !areaRef.current || !artwork.current) return

    const area = areaRef.current
    const fields = Array.from(artwork.current.querySelectorAll('[data-flower-field]'), (svg) => ({
      svg,
      particles: Array.from(svg.querySelectorAll('.finale-flower-particle'), (element) => ({
        element,
        x: Number(element.dataset.x),
        y: Number(element.dataset.y),
      })),
    }))
    let pointer
    let frame = 0

    function draw() {
      frame = 0
      const bounds = fields.map(({ svg }) => svg.getBoundingClientRect())
      fields.forEach(({ particles }, index) => spreadParticles(particles, bounds[index], pointer))
    }

    function reset() {
      if (!pointer) return
      pointer = undefined
      window.cancelAnimationFrame(frame)
      frame = 0
      for (const { particles } of fields) {
        for (const { element } of particles) element.style.removeProperty('transform')
      }
    }

    function move(event) {
      if (event.pointerType !== 'mouse') return
      pointer = { x: event.clientX, y: event.clientY }
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    area.addEventListener('pointermove', move, { passive: true })
    area.addEventListener('pointerleave', reset)
    area.addEventListener('pointercancel', reset)
    window.addEventListener('blur', reset)
    window.addEventListener('scroll', reset, { passive: true })

    return () => {
      reset()
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', reset)
      area.removeEventListener('pointercancel', reset)
      window.removeEventListener('blur', reset)
      window.removeEventListener('scroll', reset)
    }
  }, [areaRef, interactive])

  return (
    <div ref={artwork} className="finale-flowers pointer-events-none absolute inset-0 -z-10 text-muted" data-interactive={interactive} aria-hidden="true">
      <FlowerField side="left" id={leftSymbols} />
      <FlowerField side="right" id={`${id}-right`} />
      {showPetals && <FallingPetals symbols={leftSymbols} />}
    </div>
  )
}
