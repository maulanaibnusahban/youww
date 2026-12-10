import { useRef } from 'react'
import { useInView } from 'motion/react'
import { journey } from '../data/journey.js'
import { AccentText } from './ui/Heading.jsx'

const { wish } = journey.hero
const petalAngles = [0, 72, 144, 216, 288]

function Blossom({ transform, strokeWidth }) {
  return (
    <g transform={transform} fill="var(--surface-paper)" strokeWidth={strokeWidth}>
      {petalAngles.map((angle) => (
        <path
          key={angle}
          d="M0-1C-5-3-9-10-8-16C-7-23 4-24 8-18C12-12 6-4 0-1Z"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r="4.5" />
      <circle r="1.5" fill="currentColor" stroke="none" />
    </g>
  )
}

export function BirthdayWish({ ready }) {
  const note = useRef(null)
  const inView = useInView(note, { amount: 0.5 })

  return (
    <figure
      ref={note}
      className="birthday-wish grid max-w-100 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-line pt-3 sm:gap-5"
      data-breeze={ready && inView}
      data-music-avoid
    >
      <figcaption lang="en" className="birthday-wish-copy font-display text-[clamp(1.65rem,4vw,2.5rem)] leading-[.98] font-medium tracking-tight">
        <AccentText text={wish.text} accent={wish.accent} />
      </figcaption>
      <svg
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none block w-[clamp(5.75rem,23vw,9rem)] text-muted"
        viewBox="0 0 148 112"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M48 104C63 102 86 102 102 104M63 109H87" stroke="var(--border-paper)" />
        <path d="M10 47Q18 43 26 46M107 26Q119 20 131 23M121 31Q131 28 139 30" strokeOpacity=".33" />
        <g className="birthday-wish-stem birthday-wish-stem-left">
          <path d="M71 102C62 88 55 74 39 61M55 78C51 60 44 43 30 30" />
          <path d="M53 76C43 77 34 73 29 66C39 66 48 70 53 76Z" fill="currentColor" fillOpacity=".08" />
          <Blossom transform="translate(30 30) rotate(-8) scale(.38)" strokeWidth="1.7" />
          <Blossom transform="translate(39 61) rotate(-14) scale(.64)" />
        </g>
        <g className="birthday-wish-stem">
          <path d="M74 103C74 82 81 52 75 31" />
          <path
            d="M76 79C65 77 56 68 56 58C66 62 73 70 76 79ZM78 68C81 56 90 50 98 49C95 59 88 66 78 68Z"
            fill="currentColor"
            fillOpacity=".08"
          />
          <Blossom transform="translate(75 31) rotate(13)" />
        </g>
        <g className="birthday-wish-stem birthday-wish-stem-right">
          <path d="M77 103C93 94 110 79 114 54M101 85C114 83 125 75 131 64" />
          <path
            d="M97 87C109 77 121 78 129 81C122 90 107 92 97 87ZM105 78C96 73 93 64 95 57C104 62 108 70 105 78Z"
            fill="currentColor"
            fillOpacity=".08"
          />
          <path d="M114 55C104 55 103 46 107 40C111 43 113 46 114 49C116 44 120 40 124 39C126 48 121 54 114 55Z" fill="currentColor" fillOpacity=".12" />
          <Blossom transform="translate(131 64) rotate(25) scale(.42)" strokeWidth="1.7" />
        </g>
      </svg>
    </figure>
  )
}
