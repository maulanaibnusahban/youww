import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { duration, ease } from '../../lib/animation.js'

const flowers = [
  {
    x: 87, y: 96, petals: 5, size: 0.73, delay: 0.08,
    stem: 'M145 202C117 175 96 141 87 96',
    leaves: ['M107 152C83 155 63 139 58 126C82 126 100 137 107 152Z', 'M118 170C108 151 115 133 129 124C136 141 129 157 118 170Z'],
  },
  {
    x: 153, y: 57, petals: 7, size: 1, delay: 0,
    stem: 'M149 202C155 154 167 104 153 57',
    leaves: ['M157 150C130 147 113 129 108 110C133 114 151 130 157 150Z', 'M159 128C162 105 180 93 196 92C190 111 174 126 159 128Z'],
  },
  {
    x: 223, y: 89, petals: 6, size: 0.83, delay: 0.16,
    stem: 'M153 202C183 169 212 137 223 89',
    leaves: ['M184 168C203 151 224 150 242 155C232 171 205 177 184 168Z', 'M199 147C181 133 179 116 186 102C202 115 206 132 199 147Z'],
  },
]

function Flower({ flower, reduced }) {
  const { x, y, petals, size, stem, leaves, delay } = flower
  const stemVariants = {
    seed: { pathLength: 0, opacity: 0 },
    bloom: { pathLength: 1, opacity: 1, transition: { duration: reduced ? 0 : duration.reveal, delay, ease } },
  }
  const leavesVariants = {
    seed: { opacity: 0 },
    bloom: { opacity: 1, transition: { duration: reduced ? 0 : duration.quick, delay: duration.reveal * 0.48 + delay } },
  }
  const flowerVariants = {
    seed: { scale: 0.42, opacity: 0 },
    bloom: { scale: 1, opacity: 1, transition: { duration: reduced ? 0 : duration.reveal, delay: duration.reveal * 0.86 + delay, ease } },
  }

  return (
    <g>
      <m.path d={stem} variants={stemVariants} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <m.g variants={leavesVariants} fill="#2b2b2b" stroke="#bdbdbd" strokeWidth="1.05" strokeLinejoin="round">
        {leaves.map((leaf) => <path key={leaf} d={leaf} />)}
      </m.g>
      <g transform={`translate(${x} ${y}) scale(${size})`}>
        <m.g className="flower-blossom" variants={flowerVariants}>
          {Array.from({ length: petals }, (_, index) => (
            <path
              key={index}
              d="M0 0C-12-6-17-27-5-34C5-40 15-31 14-20C13-10 7-4 0 0Z"
              transform={`rotate(${index * (360 / petals)})`}
              fill={index % 2 === 0 ? '#333' : '#212121'}
              stroke="#dcdcdc"
              strokeWidth="1.1"
            />
          ))}
          <circle r="7" fill="#c4c4c4" stroke="#eee" strokeWidth="1" />
          <circle r="2.25" fill="#252525" />
        </m.g>
      </g>
    </g>
  )
}

export function BloomingFlowers() {
  const reduced = useReducedMotion()

  return (
    <m.svg
      aria-hidden="true"
      viewBox="0 0 310 216"
      fill="none"
      className="mx-auto block w-[min(70%,16rem)] text-silver sm:w-72"
      initial={reduced ? 'bloom' : 'seed'}
      whileInView="bloom"
      viewport={{ once: true, amount: 0.46 }}
    >
      <path d="M116 204h75M129 210h49" stroke="#515151" strokeWidth="1" strokeLinecap="round" />
      {flowers.map((flower) => <Flower key={flower.x} flower={flower} reduced={reduced} />)}
    </m.svg>
  )
}
