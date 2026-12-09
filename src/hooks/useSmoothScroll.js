import { useEffect, useRef } from 'react'

export function useSmoothScroll(enabled) {
  const scroller = useRef(null)

  useEffect(() => {
    if (!enabled) return

    let cancelled = false
    let dispose

    Promise.all([import('lenis'), import('../lib/scrollEngine.js')]).then(
      ([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return

        const root = document.documentElement
        const lenis = new Lenis({ autoRaf: false, anchors: true, stopInertiaOnNavigate: true })
        scroller.current = lenis
        const update = (time) => lenis.raf(time * 1000)
        const syncLock = () => {
          if (root.hasAttribute('data-scroll-locked')) lenis.stop()
          else lenis.start()
        }
        const observer = new MutationObserver(syncLock)

        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add(update)
        observer.observe(root, { attributeFilter: ['data-scroll-locked'] })
        syncLock()

        dispose = () => {
          observer.disconnect()
          gsap.ticker.remove(update)
          lenis.destroy()
          scroller.current = null
        }
      },
      () => {},
    )

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [enabled])

  return scroller
}
