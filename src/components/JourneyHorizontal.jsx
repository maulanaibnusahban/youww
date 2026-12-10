import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Quote } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { journey } from '../data/journey.js'
import { useJourneyScroll } from '../hooks/useJourneyScroll.js'
import { useMediaQuery } from '../hooks/useMediaQuery.js'
import { pinnedJourneyQuery } from '../lib/animation.js'
import { Heading } from './ui/Heading.jsx'
import { Container, Section } from './ui/Layout.jsx'
import { Photo } from './ui/Photo.jsx'

const { route, months } = journey
const segments = Math.max(1, months.length - 1)
const points = months.map((_, index) => (index + 0.5) * 1200 / months.length)
const routePath = points.slice(1).reduce((path, x, index) => {
  const previousX = points[index]
  const mid = (previousX + x) / 2
  const bend = index % 2 ? 28 : 4
  return `${path} C${mid} ${bend} ${mid} ${bend} ${x} 18`
}, `M${points[0]} 18`)

function MonthCard({ chapter, touchColor }) {
  const headingId = `month-${chapter.number}`

  return (
    <article aria-labelledby={headingId} className="station-card grid">
      <figure className="station-figure relative overflow-hidden bg-placeholder">
        <Photo
          photo={chapter.photo}
          revealColor
          colorToggleLabel={touchColor ? `Warna foto ${chapter.month}` : undefined}
          sizes="(min-width: 1280px) 480px, (min-width: 640px) 44vw, 92vw"
          className="absolute inset-0 size-full"
          imageClassName="station-photo"
        />
        <span className="station-photo-number pointer-events-none absolute bottom-3 left-4 font-display sm:bottom-5 sm:left-6" aria-hidden="true">
          {chapter.number}
        </span>
      </figure>
      <div className="station-text flex min-w-0 flex-col justify-center border border-line-night bg-night p-4 sm:px-6 sm:py-5 lg:px-8 xl:px-12">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-meta text-silver sm:mb-3">
          <span>{route.chapterLabel} {chapter.number}</span>
          <span>{chapter.month}</span>
        </div>
        <h3 id={headingId} className="station-title font-display font-semibold text-balance">{chapter.title}</h3>
        <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-silver xl:mt-4">{chapter.story}</p>
        <blockquote className="mt-4 flex max-w-[45ch] items-start gap-2.5 border-t border-line-night pt-3 font-display text-[clamp(1.18rem,2.4vw,1.55rem)] leading-tight font-medium italic text-white xl:mt-5 xl:pt-4">
          <Quote className="mt-0.5 size-4 shrink-0 text-silver" strokeWidth={1.35} aria-hidden="true" />
          <p>{chapter.note}</p>
        </blockquote>
      </div>
    </article>
  )
}

export function JourneyHorizontal({ ready, scroller }) {
  const pinAllowed = useMediaQuery(pinnedJourneyQuery)
  const touchColor = useMediaQuery('(hover: none)')
  const reduced = useReducedMotion()
  const scrollLinked = ready && pinAllowed
  const panel = useRef(null)
  const content = useRef(null)
  const header = useRef(null)
  const track = useRef(null)
  const viewport = useRef(null)
  const fill = useRef(null)
  const meter = useRef(null)
  const navigation = useRef(null)
  const monthIndex = useRef(0)
  const [active, setActive] = useState(0)

  const syncProgress = useCallback((progress) => {
    const position = Math.min(1, Math.max(0, progress))
    fill.current?.setAttribute('stroke-dashoffset', String(1 - position))
    meter.current?.style.setProperty('--route-progress', String(position))

    const index = Math.round(position * (months.length - 1))
    if (monthIndex.current !== index) {
      monthIndex.current = index
      setActive(index)
    }
  }, [])

  const { pinned, goTo } = useJourneyScroll({
    enabled: scrollLinked,
    panel,
    content,
    header,
    track,
    viewport,
    segments,
    scroller,
    onProgress: syncProgress,
  })

  useLayoutEffect(() => {
    const rail = navigation.current
    const month = rail.querySelector('[aria-current="step"]')
    const left = month.offsetLeft
    const right = left + month.offsetWidth

    if (left < rail.scrollLeft || right > rail.scrollLeft + rail.clientWidth) {
      rail.scrollTo({
        left: left + (month.offsetWidth - rail.clientWidth) / 2,
        behavior: reduced ? 'instant' : 'smooth',
      })
    }
  }, [active, reduced])

  return (
    <Section id="perjalanan" tone="night" labelledBy="journey-title">
      <div ref={panel} className={scrollLinked ? 'journey-panel journey-scroll-linked flex min-h-svh flex-col justify-center' : 'journey-panel'}>
        <Container ref={content} className="journey-container">
          <header ref={header} className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-7">
            <div>
              <p className="text-meta mb-2 text-silver" lang="en">{route.edition}</p>
              <Heading id="journey-title" text={route.title} accent={route.accent} className="journey-heading" />
            </div>
            <p className="text-sm text-silver">{pinned ? route.pinnedHint : route.swipeHint}</p>
          </header>

          <div ref={track} className="journey-track">
            <div
              ref={viewport}
              className="journey-window"
              role="region"
              aria-label={route.title}
              tabIndex={0}
              data-lenis-prevent-horizontal
            >
              <ol className="relative flex">
                {months.map((chapter) => (
                  <li key={chapter.number} className="min-w-0 basis-full shrink-0 snap-start">
                    <MonthCard chapter={chapter} touchColor={touchColor} />
                  </li>
                ))}
              </ol>
            </div>

            <nav ref={navigation} className="month-navigation mt-4 sm:mt-5" data-lenis-prevent-horizontal data-music-avoid aria-label={route.navigationLabel}>
              <div className="relative" style={{ minWidth: months.length * 48 }}>
                <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-8 w-full" fill="none" aria-hidden="true">
                  <path d={routePath} className="stroke-line-night" strokeWidth="1" />
                  <path ref={fill} d={routePath} className="stroke-silver" pathLength="1" strokeDasharray="1" strokeDashoffset="1" strokeWidth="1.25" />
                </svg>
                <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${months.length}, minmax(0, 1fr))` }}>
                  {months.map((chapter, index) => (
                    <li key={chapter.number}>
                      <button
                        type="button"
                        aria-current={active === index ? 'step' : undefined}
                        aria-label={`${chapter.shortMonth}${chapter.shortMonth === chapter.month ? '' : `, ${chapter.month}`}, ${chapter.title}`}
                        className="route-stop group flex min-h-12 w-full flex-col items-center pt-[.875rem] text-xs font-medium transition-colors duration-quick hover:text-white sm:text-sm"
                        onClick={() => goTo(index / segments, reduced)}
                      >
                        <span className="route-dot mb-1.5 size-2 rounded-full border border-silver transition-colors duration-quick group-hover:bg-white" aria-hidden="true" />
                        {chapter.shortMonth}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
            <div className="mt-2 h-px overflow-hidden bg-line-night" aria-hidden="true">
              <div ref={meter} className="route-meter h-full bg-white" />
            </div>
          </div>
        </Container>
      </div>
    </Section>
  )
}
