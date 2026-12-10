import { useEffect, useRef, useState } from 'react'
import { Wind } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { journey } from '../data/journey.js'
import { useAudioControls } from '../hooks/useAudioPlayer.js'
import { duration, ease } from '../lib/animation.js'
import { Candle } from './Candle.jsx'
import { FinaleFlowers } from './ui/FinaleFlowers.jsx'
import { Heading } from './ui/Heading.jsx'
import { Container, Section } from './ui/Layout.jsx'
import { Magnetic } from './ui/Magnetic.jsx'
import { RailMark } from './ui/RailMark.jsx'
import { ScrollReveal } from './ui/ScrollReveal.jsx'

const { finale, navigation } = journey

export function Finale() {
  const [blownOut, setBlownOut] = useState(false)
  const [wishVisible, setWishVisible] = useState(false)
  const finaleArea = useRef(null)
  const reduced = useReducedMotion()
  const audio = useAudioControls()

  useEffect(() => {
    if (!blownOut) return

    const timer = window.setTimeout(() => setWishVisible(true), duration.quick * 1000)
    return () => window.clearTimeout(timer)
  }, [blownOut])

  function blowOut() {
    if (blownOut) return

    audio.duckFor((reduced ? duration.quick * 2 : duration.petalFall) * 1000)
    setBlownOut(true)
  }

  return (
    <Section id="penutup" labelledBy="finale-title" className="overflow-clip">
      <Container ref={finaleArea} className="relative isolate py-section text-center">
        <m.div
          initial={{ opacity: reduced ? 0.94 : 0.3, scale: reduced ? 1 : 0.92, y: reduced ? 0 : 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.24 }}
          transition={{ duration: reduced ? duration.quick : duration.reveal, ease }}
        >
          <Candle blownOut={blownOut} />
        </m.div>
        <ScrollReveal className="mt-5 sm:mt-7" delay={0.08}>
          <Heading id="finale-title" text={finale.title} accent={finale.accent} className="mx-auto max-w-[14ch]" />
          <p className="mx-auto mt-5 max-w-[38ch] text-base leading-relaxed text-muted sm:text-lg">{finale.wish}</p>
        </ScrollReveal>

        <Magnetic className="mt-7 sm:mt-9">
          <button
            type="button"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-ink bg-ink px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-quick hover:bg-paper hover:text-ink aria-disabled:border-line aria-disabled:bg-transparent aria-disabled:text-muted"
            aria-disabled={blownOut}
            data-music-avoid
            onClick={blowOut}
          >
            <Wind size={19} strokeWidth={1.5} aria-hidden="true" />
            {finale.button}
          </button>
        </Magnetic>

        <div className="mt-3 min-h-12" aria-live="polite" aria-atomic="true">
          {wishVisible && (
            <m.p
              className="text-sm font-medium text-muted"
              initial={{ opacity: 0, y: reduced ? 0 : 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.quick, ease }}
            >
              {finale.success}
            </m.p>
          )}
        </div>
        <FinaleFlowers areaRef={finaleArea} showPetals={blownOut && !reduced} />
      </Container>

      <Container as="footer">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-t border-line pt-4 pb-17 lg:pb-5 lg:pr-18">
          <span className="flex items-center gap-2 font-display text-xl font-semibold sm:text-2xl">
            <RailMark className="size-6 shrink-0" />
            {journey.title}
          </span>
          <a href="#awal" data-music-avoid className="line-link inline-flex min-h-11 items-center text-sm font-semibold">{navigation.back}</a>
        </div>
      </Container>
    </Section>
  )
}
