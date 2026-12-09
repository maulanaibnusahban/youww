import { useLayoutEffect } from 'react'

export function useScrollLock(locked) {
  useLayoutEffect(() => {
    if (!locked) return

    const root = document.documentElement
    root.dataset.scrollLocked = ''

    return () => {
      delete root.dataset.scrollLocked
    }
  }, [locked])
}
