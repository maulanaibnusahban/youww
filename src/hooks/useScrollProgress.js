import { useScroll, useSpring } from 'motion/react'
import { scrollSpring } from '../lib/animation.js'

export function useScrollProgress(target, offset) {
  const { scrollYProgress } = useScroll({ target, offset })
  return useSpring(scrollYProgress, scrollSpring)
}
