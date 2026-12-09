import { useRef, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { useReducedMotion, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { journey } from '../data/journey.js'
import { useScrollProgress } from '../hooks/useScrollProgress.js'
import { duration, ease } from '../lib/animation.js'
import { Lightbox } from './Lightbox.jsx'
import { Heading } from './ui/Heading.jsx'
import { Container, Section } from './ui/Layout.jsx'
import { Photo } from './ui/Photo.jsx'
import { ScrollReveal } from './ui/ScrollReveal.jsx'

const { gallery } = journey
const photoSlots = [
  { className: 'col-span-2 sm:col-span-7 sm:col-start-1', distance: 6.5 },
  { className: 'col-span-1 sm:col-span-4 sm:col-start-9 sm:mt-12', distance: -4.5 },
  { className: 'col-span-1 sm:col-span-4 sm:col-start-2', distance: 3.5 },
  { className: 'col-span-2 sm:col-span-7 sm:col-start-6 sm:mt-12', distance: -5.5 },
  { className: 'col-span-2 sm:col-span-7 sm:col-start-1', distance: 4.5 },
  { className: 'col-span-1 sm:col-span-4 sm:col-start-9 sm:mt-12', distance: -6.5 },
  { className: 'col-span-1 sm:col-span-4 sm:col-start-2', distance: 5.5 },
  { className: 'col-span-2 sm:col-span-7 sm:col-start-6 sm:mt-12', distance: -3.5 },
]

function GalleryPhoto({ photo, index, onOpen }) {
  const tile = useRef(null)
  const reduced = useReducedMotion()
  const slot = photoSlots[index % photoSlots.length]
  const progress = useScrollProgress(tile, ['start end', 'end start'])
  const y = useTransform(progress, [0, 1], [`${-slot.distance}%`, `${slot.distance}%`])

  return (
    <m.li
      ref={tile}
      className={slot.className}
      initial="covered"
      whileInView="uncovered"
      viewport={{ once: true, amount: 0.14 }}
    >
      <button
        type="button"
        aria-label={`${gallery.open}: ${photo.alt}`}
        className="gallery-photo group relative block w-full overflow-hidden rounded-photo bg-placeholder text-left"
        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
        onClick={(event) => onOpen(index, event.currentTarget)}
      >
        <span className="absolute inset-0 block transition-transform duration-reveal ease-reveal motion-safe:group-hover:scale-105">
          <m.span
            className={`absolute inset-x-0 block ${reduced ? 'inset-y-0' : '-inset-y-[9%]'}`}
            style={reduced ? undefined : { y }}
          >
            <Photo photo={photo} revealColor className="size-full" />
          </m.span>
        </span>
        {!reduced && (
          <m.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-bottom bg-paper"
            variants={{ covered: { scaleY: 1 }, uncovered: { scaleY: 0 } }}
            transition={{ duration: duration.reveal, delay: (index % 2) * 0.09, ease }}
          />
        )}
        <span className="pointer-events-none absolute right-2 bottom-2 grid size-10 place-items-center rounded-full border border-white/45 bg-night/80 text-white transition-colors duration-quick group-hover:bg-white group-hover:text-ink sm:right-4 sm:bottom-4" aria-hidden="true">
          <Maximize2 size={15} strokeWidth={1.45} />
        </span>
      </button>
    </m.li>
  )
}

export function Gallery() {
  const [viewer, setViewer] = useState(null)

  function open(index, opener) {
    setViewer({ index, opener })
  }

  function navigate(step) {
    setViewer(({ index, opener }) => ({
      index: (index + step + gallery.photos.length) % gallery.photos.length,
      opener,
    }))
  }

  return (
    <Section id="galeri" tone="white" labelledBy="gallery-title">
      <Container className="py-section">
        <ScrollReveal as={m.header} className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-12">
          <div>
            <p className="text-meta mb-2 text-muted">{gallery.label}</p>
            <Heading id="gallery-title" text={gallery.title} accent={gallery.accent} />
          </div>
          <p className="max-w-[35ch] text-base leading-relaxed text-muted">{gallery.description}</p>
        </ScrollReveal>

        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-x-5 sm:gap-y-8 lg:gap-x-7 lg:gap-y-12">
          {gallery.photos.map((photo, index) => (
            <GalleryPhoto key={`${index}-${photo.url}`} photo={photo} index={index} onOpen={open} />
          ))}
        </ol>

        {viewer && (
          <Lightbox index={viewer.index} opener={viewer.opener} onClose={() => setViewer(null)} onNavigate={navigate} />
        )}
      </Container>
    </Section>
  )
}
