import { useEffect, useRef, useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { journey } from '../data/journey.js'
import { useAudioControls } from '../hooks/useAudioPlayer.js'
import { curtainEase, duration, ease } from '../lib/animation.js'
import { Container } from './ui/Layout.jsx'
import { Magnetic } from './ui/Magnetic.jsx'
import { RailMark } from './ui/RailMark.jsx'

export function CurtainIntro({ onStart, onOpen, dateLabel }) {
  const { hints, dedication, action } = journey.curtain
  const [hint, setHint] = useState(0)
  const [opening, setOpening] = useState(false)
  const button = useRef(null)
  const reduced = useReducedMotion()
  const audio = useAudioControls()

  useEffect(() => {
    button.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (opening) return

    const timer = window.setInterval(() => setHint((index) => (index + 1) % hints.length), duration.hint * 1000)
    return () => window.clearInterval(timer)
  }, [hints.length, opening])

  function openCurtain() {
    if (opening) return

    audio.start()
    setOpening(true)
    onStart()

    if (document.fullscreenEnabled && !document.fullscreenElement && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    }
  }

  const panelMotion = {
    closed: { x: '0%', skewY: 0, opacity: 1 },
    open: (direction) => reduced
      ? { opacity: 0 }
      : { x: `${direction * 105}%`, skewY: direction * 2, opacity: 1 },
  }
  const state = opening ? 'open' : 'closed'

  return (
    <div className="curtain fixed inset-0 z-50 isolate flex flex-col text-white" role="dialog" aria-modal="true" aria-labelledby="curtain-title">
      {[-1, 1].map((direction) => (
        <m.div
          key={direction}
          aria-hidden="true"
          className={`curtain-panel absolute inset-y-0 w-1/2 ${direction < 0 ? 'left-0' : 'curtain-panel-right right-0'}`}
          initial={false}
          variants={panelMotion}
          custom={direction}
          animate={state}
          transition={{ duration: reduced ? duration.quick : duration.curtain, ease: reduced ? ease : curtainEase }}
          onAnimationComplete={direction === 1 ? (variant) => variant === 'open' && onOpen() : undefined}
        />
      ))}

      <m.div
        className="relative flex min-h-svh flex-1 flex-col justify-between"
        initial={false}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: reduced ? duration.quick : duration.reveal * 0.7, ease }}
      >
        <div className="curtain-frame absolute pointer-events-none" aria-hidden="true" />
        <Container className="relative flex items-center justify-between gap-3 py-5 sm:py-10">
          <span className="flex items-center gap-2 font-display text-lg font-semibold sm:text-2xl">
            <RailMark className="size-6 shrink-0 sm:size-7" />
            {journey.title}
          </span>
          <time className="text-meta text-silver text-right" dateTime={journey.birthday.date}>{dateLabel}</time>
        </Container>

        <div className="curtain-center relative mx-auto w-full px-gutter py-5 text-center">
          <div className="curtain-orbit pointer-events-none absolute left-1/2 top-1/2 aspect-square -translate-1/2 rounded-full" aria-hidden="true" />
          <p className="text-meta relative text-silver" lang="en">{dedication}</p>
          <h2 id="curtain-title" className="curtain-title relative my-3 font-display font-medium sm:my-5">
            {journey.title.split(' ').slice(0, -1).join(' ')}{' '}
            <em className="font-medium">{journey.title.split(' ').at(-1)}</em>
          </h2>

          <Magnetic className="relative">
            <button
              ref={button}
              type="button"
              aria-disabled={opening}
              className="curtain-open group inline-flex min-h-11 flex-col items-center gap-3 px-3 py-2"
              onClick={openCurtain}
            >
              <span className="curtain-action relative inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white bg-white px-5 text-sm font-semibold text-ink transition-colors duration-quick group-hover:bg-night group-hover:text-white">
                <ChevronsLeftRight size={19} strokeWidth={1.5} aria-hidden="true" />
                {action}
              </span>
              <span className="relative flex min-w-47 justify-center text-sm text-silver" aria-hidden="true">
                <AnimatePresence initial={false} mode="wait">
                  <m.span
                    key={hint}
                    initial={{ opacity: 0, y: reduced ? 0 : 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduced ? 0 : -4 }}
                    transition={{ duration: duration.quick }}
                  >
                    {hints[hint]}
                  </m.span>
                </AnimatePresence>
              </span>
            </button>
          </Magnetic>
        </div>

        <Container className="relative flex items-center justify-end py-5 sm:py-10">
          <span className="text-meta tabular-nums text-silver">
            {journey.birthday.birthYear}–{journey.birthday.date.slice(0, 4)}
          </span>
        </Container>
      </m.div>
    </div>
  )
}
