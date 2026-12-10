import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { clamp, useReducedMotion, useSpring, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { journey } from '../data/journey.js'
import { useScrollProgress } from '../hooks/useScrollProgress.js'
import { duration, ease, scrollSpring } from '../lib/animation.js'
import { BirthdayWish } from './BirthdayWish.jsx'
import { TicketCard } from './TicketCard.jsx'
import { Container, Section } from './ui/Layout.jsx'
import { Magnetic } from './ui/Magnetic.jsx'
import { Photo } from './ui/Photo.jsx'
import { RailMark } from './ui/RailMark.jsx'
import { WordReveal } from './ui/WordReveal.jsx'

const { hero, recipient, birthday, navigation } = journey
const [firstName, ...remainingNames] = recipient.fullName.trim().split(/\s+/)

function HeroArtwork({ progress, reduced }) {
  const pointerX = useSpring(0, scrollSpring)
  const pointerY = useSpring(0, scrollSpring)
  const { orbitX, photoX, ageX, ticketX, photoTiltY, ticketRotate } = useTransform(pointerX, [-1, 1], {
    orbitX: [6, -6],
    photoX: [-10, 10],
    ageX: [14, -14],
    ticketX: [-22, 22],
    photoTiltY: [-3, 3],
    ticketRotate: [-1.5, 1.5],
  })

  const orbitY = useTransform(() => progress.get() * 36 - pointerY.get() * 5)
  const photoY = useTransform(() => progress.get() * -28 + pointerY.get() * 8)
  const ageY = useTransform(() => progress.get() * -58 - pointerY.get() * 10)
  const ticketY = useTransform(() => progress.get() * 24 + pointerY.get() * 16)
  const photoTiltX = useTransform(pointerY, [-1, 1], [2, -2])
  const photoScale = useTransform(progress, [0, 1], [1, 0.96])

  function move(event) {
    if (reduced || event.pointerType !== 'mouse') return

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    pointerX.set(clamp(-1, 1, (event.clientX - left) / width * 2 - 1))
    pointerY.set(clamp(-1, 1, (event.clientY - top) / height * 2 - 1))
  }

  function reset() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <div
      className="hero-artwork relative isolate mx-auto w-full min-w-0 max-w-140 lg:mx-0 lg:max-w-none"
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <m.div className="hero-orbit pointer-events-none absolute rounded-full border border-line" style={reduced ? undefined : { x: orbitX, y: orbitY }} aria-hidden="true">
        <div className="absolute inset-[10%] rounded-full border border-dashed border-line" />
        <div className="absolute inset-x-0 top-1/2 border-t border-line" />
        <div className="absolute inset-y-0 left-1/2 border-l border-line" />
      </m.div>

      <m.figure
        className="hero-print absolute border border-line bg-white p-1.5 sm:p-2.5"
        style={reduced ? undefined : {
          x: photoX,
          y: photoY,
          scale: photoScale,
          rotateX: photoTiltX,
          rotateY: photoTiltY,
          transformPerspective: 1100,
        }}
      >
        <Photo
          photo={hero.photo}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1440px) 460px, (min-width: 1024px) 34vw, (min-width: 640px) 410px, 67vw"
          className="size-full"
          imageClassName="hero-print-image"
        />
      </m.figure>

      <m.span className="hero-age pointer-events-none absolute font-display text-white select-none" style={reduced ? undefined : { x: ageX, y: ageY }} aria-hidden="true">
        {birthday.age}
      </m.span>

      <m.div className="hero-ticket absolute" style={reduced ? undefined : { x: ticketX, y: ticketY, rotate: ticketRotate }}>
        <TicketCard className="-rotate-4 sm:-rotate-6" />
      </m.div>
    </div>
  )
}

export function Hero({ ready, titleRef, dateLabel }) {
  const section = useRef(null)
  const reduced = useReducedMotion()
  const scrollProgress = useScrollProgress(section, ['start start', 'end start'])

  return (
    <Section id="awal" labelledBy="hero-title" className="hero-section min-h-svh overflow-clip" ref={section}>
      <Container as="header" className="hero-header">
        <div className="grid min-h-18 grid-cols-[1fr_auto] items-center gap-3 border-b border-line py-3 sm:min-h-21 md:grid-cols-[1fr_auto_1fr]">
          <a href="#awal" className="flex min-h-11 w-fit items-center gap-2 font-display text-xl font-semibold sm:text-2xl">
            <RailMark className="size-6 shrink-0 sm:size-7" />
            {journey.title}
          </a>
          <nav aria-label={navigation.label} className="hidden items-center gap-5 md:flex">
            {navigation.links.map(({ href, text }) => (
              <a key={href} className="line-link flex min-h-11 min-w-11 items-center justify-center px-1 text-sm font-medium" href={href}>{text}</a>
            ))}
          </nav>
          <time className="text-meta justify-self-end text-muted text-right" dateTime={birthday.date}>{dateLabel}</time>
        </div>
      </Container>

      <Container className="hero-grid grid grid-cols-1 items-center gap-x-8 gap-y-9 py-[clamp(2.25rem,6svh,5rem)] lg:grid-cols-[1.04fr_1fr] xl:gap-x-12">
        <div className="min-w-0">
          <h1
            id="hero-title"
            ref={titleRef}
            tabIndex={-1}
            className="hero-heading font-display font-medium"
            aria-label={`${hero.greeting}, ${recipient.fullName}`}
          >
            <span aria-hidden="true" className="text-meta mb-3 block font-body text-muted sm:mb-5">
              <WordReveal text={hero.greeting} shown={ready} />
            </span>
            <span aria-hidden="true" className="hero-first block">
              <WordReveal text={firstName} shown={ready} delay={0.09} />
            </span>
            <span aria-hidden="true" className="hero-last block italic">
              <WordReveal text={remainingNames.join(' ')} shown={ready} delay={0.19} />
            </span>
          </h1>

          <m.div
            initial={false}
            animate={{ opacity: ready ? 1 : 0.91, y: ready || reduced ? 0 : 12 }}
            transition={{ duration: reduced ? duration.quick : duration.reveal, delay: reduced ? 0 : 0.22, ease }}
            className="mt-4 space-y-6 sm:mt-5 sm:space-y-7"
          >
            <p className="max-w-85 text-base leading-relaxed text-muted sm:text-lg">{hero.introduction}</p>
            <BirthdayWish ready={ready} />
          </m.div>
        </div>

        <HeroArtwork progress={scrollProgress} reduced={reduced} />

        <div className="lg:col-span-2">
          <Magnetic>
            <a href="#perjalanan" data-music-avoid className="line-link group inline-flex min-h-11 items-center gap-3 text-sm font-semibold">
              <span className="grid size-11 place-items-center rounded-full border border-line transition-colors duration-quick group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                <ChevronDown size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span>{hero.cta}</span>
            </a>
          </Magnetic>
        </div>
      </Container>
    </Section>
  )
}
