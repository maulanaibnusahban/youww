import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { domAnimation, LazyMotion, MotionConfig, useReducedMotion } from 'motion/react'
import { CurtainIntro } from './components/CurtainIntro.jsx'
import { Hero } from './components/Hero.jsx'
import { MusicPlayer } from './components/MusicPlayer.jsx'
import { AudioProvider } from './context/AudioProvider.jsx'
import { journey } from './data/journey.js'
import { useScrollLock } from './hooks/useScrollLock.js'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'

const JourneyChapters = lazy(() => import('./components/JourneyChapters.jsx'))
const MemoryChapters = lazy(() => import('./components/MemoryChapters.jsx'))
const dateLabel = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long',
  timeZone: journey.birthday.timeZone,
}).format(new Date(journey.birthday.date))

export default function App() {
  const [revealing, setRevealing] = useState(false)
  const [ready, setReady] = useState(false)
  const title = useRef(null)
  const reduced = useReducedMotion()
  const open = useCallback(() => setReady(true), [])
  const scroller = useSmoothScroll(ready && !reduced)

  useScrollLock(!ready)

  useEffect(() => {
    if (ready) title.current?.focus({ preventScroll: true })
  }, [ready])

  return (
    <AudioProvider>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          {!ready && <CurtainIntro onStart={() => setRevealing(true)} onOpen={open} dateLabel={dateLabel} />}
          <div inert={!ready}>
            <a href="#hero-title" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-40 focus:rounded-md focus:bg-ink focus:p-3 focus:text-white">
              {journey.navigation.skip}
            </a>
            <main>
              <Hero ready={revealing} titleRef={title} dateLabel={dateLabel} />
              <Suspense>
                <JourneyChapters ready={ready} scroller={scroller} />
              </Suspense>
              <Suspense>
                <MemoryChapters />
              </Suspense>
            </main>
            <MusicPlayer />
          </div>
        </LazyMotion>
      </MotionConfig>
    </AudioProvider>
  )
}
