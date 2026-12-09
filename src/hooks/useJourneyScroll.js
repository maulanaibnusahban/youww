import { useLayoutEffect, useRef, useState } from 'react'
import { duration } from '../lib/animation.js'

const photoHeightLimit = '--journey-photo-max-height'

function scrollDistance(element) {
  return Math.max(0, element.scrollWidth - element.clientWidth)
}

function scrollPageTo(pin, progress, scroller, options) {
  const top = pin.start + (pin.end - pin.start) * progress

  if (scroller) scroller.scrollTo(top, options)
  else window.scrollTo({ top, behavior: options.immediate ? 'instant' : 'smooth' })
}

export function useJourneyScroll({ enabled, panel, content, header, track, viewport, segments, scroller, onProgress }) {
  const trigger = useRef(null)
  const scrollEngine = useRef(null)
  const queuedMonth = useRef(null)
  const [pinned, setPinned] = useState(false)

  useLayoutEffect(() => {
    const rail = viewport.current
    const panelElement = panel.current
    const contentElement = content.current
    const headerElement = header.current
    const trackElement = track.current
    const photo = rail.querySelector('.station-figure')
    const wideLayout = window.matchMedia('(min-width: 640px)')
    let cancelled = false
    let frame = 0
    let lastWrittenLeft = null
    let pinnedOffset
    let pinnedDistance
    let settledMonth = 0

    function syncFromPage(pin) {
      const distance = scrollDistance(rail)
      const left = Math.round(pin.progress * distance)
      const nearest = Math.round(pin.progress * segments)
      if (Math.abs(pin.progress - nearest / segments) * distance <= 2) settledMonth = nearest

      const difference = Math.abs(left - rail.scrollLeft)

      if (difference > 1 || (difference > 0 && (pin.progress === 0 || pin.progress === 1))) {
        rail.scrollLeft = left
        lastWrittenLeft = rail.scrollLeft
      }

      onProgress(pin.progress)
    }

    function syncFromRail() {
      if (rail.scrollLeft === lastWrittenLeft) return
      lastWrittenLeft = null

      const distance = scrollDistance(rail)
      const progress = distance > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / distance)) : 0
      onProgress(progress)

      if (trigger.current) scrollPageTo(trigger.current, progress, scroller.current, { immediate: true })
    }

    function settleOnMonth() {
      const pin = trigger.current
      if (!pin) return

      if (queuedMonth.current !== null) {
        const progress = queuedMonth.current
        queuedMonth.current = null
        scrollPageTo(pin, progress, scroller.current, { duration: duration.reveal })
        return
      }
      if (!pin.isActive) return

      const position = pin.progress * segments
      const nearest = Math.round(position)
      const slideWidth = scrollDistance(rail) / segments
      if (Math.abs(position - nearest) * slideWidth <= 2) return

      // Finish in the direction the visitor moved from the last aligned card.
      const month = position > settledMonth ? Math.ceil(position) : Math.floor(position)
      scrollPageTo(pin, month / segments, scroller.current, { duration: duration.quick })
    }

    function releasePin() {
      trigger.current?.kill()
      trigger.current = null
      delete panelElement.dataset.journeyPinned
      lastWrittenLeft = null
      setPinned(false)

      if (queuedMonth.current !== null && !cancelled) {
        rail.scrollTo({ left: queuedMonth.current * scrollDistance(rail), behavior: 'smooth' })
      }
      queuedMonth.current = null
    }

    function viewportHeight() {
      const smallViewportHeight = Number.parseFloat(getComputedStyle(panelElement).minHeight)
      return Math.min(window.innerHeight, smallViewportHeight || window.innerHeight)
    }

    function fitMobilePhoto(availableHeight) {
      if (wideLayout.matches || !photo) {
        panelElement.style.removeProperty(photoHeightLimit)
        return
      }

      // Equal-height slides let the track height account for the longest copy and the navigation.
      const photoBounds = photo.getBoundingClientRect()
      const remainingHeight = Math.floor(availableHeight - trackElement.getBoundingClientRect().height + photoBounds.height)
      const minimumPhotoHeight = 80
      const maximumPhotoHeight = Math.max(minimumPhotoHeight, remainingHeight - 16)

      if (remainingHeight < minimumPhotoHeight || maximumPhotoHeight >= photoBounds.width) {
        panelElement.style.removeProperty(photoHeightLimit)
      } else {
        panelElement.style.setProperty(photoHeightLimit, `${maximumPhotoHeight}px`)
      }
    }

    function getPinOffset(availableHeight = viewportHeight()) {
      const railBounds = rail.getBoundingClientRect()
      const freeSpace = availableHeight - trackElement.getBoundingClientRect().height
      if (freeSpace < 0) return null

      const headingSpace = railBounds.top - headerElement.getBoundingClientRect().top
      const headingFits = headingSpace <= freeSpace
      if (!headingFits && wideLayout.matches) return null

      // Center the cards within the space that leaves the heading and month controls in view.
      const minimumTop = headingFits ? headingSpace : 0
      const inset = Math.min(12, (freeSpace - minimumTop) / 2)
      const centeredTop = (availableHeight - railBounds.height) / 2
      const targetTop = Math.max(minimumTop + inset, Math.min(centeredTop, freeSpace - inset))
      const railTopInPanel = railBounds.top - panelElement.getBoundingClientRect().top
      return Math.max(0, Math.round(railTopInPanel - targetTop))
    }

    function fitPanel() {
      frame = 0
      const engine = scrollEngine.current
      if (!engine) return

      const availableHeight = viewportHeight()
      fitMobilePhoto(availableHeight)
      const distance = scrollDistance(rail)
      const offset = getPinOffset(availableHeight)

      if (offset === null || distance <= 0) {
        if (trigger.current) releasePin()
        return
      }

      if (trigger.current) {
        if (offset !== pinnedOffset || distance !== pinnedDistance) {
          pinnedOffset = offset
          pinnedDistance = distance
          trigger.current.refresh()
        }
        return
      }

      const progress = rail.scrollLeft / distance
      const { top, bottom } = panelElement.getBoundingClientRect()
      settledMonth = Math.round(progress * segments)
      pinnedOffset = offset
      pinnedDistance = distance
      panelElement.dataset.journeyPinned = ''
      const pin = engine.create({
        trigger: panelElement,
        start: () => `top ${-(getPinOffset() ?? 0)}px`,
        end: () => `+=${Math.max(1, scrollDistance(rail) * 0.63)}`,
        pin: true,
        onUpdate: syncFromPage,
        onRefresh: syncFromPage,
      })
      trigger.current = pin
      setPinned(true)

      if (progress > 0 && top < window.innerHeight && bottom > 0) scrollPageTo(pin, progress, scroller.current, { immediate: true })
    }

    function scheduleFit() {
      if (!frame) frame = window.requestAnimationFrame(fitPanel)
    }

    rail.addEventListener('scroll', syncFromRail, { passive: true })
    syncFromRail()

    const resizeObserver = new ResizeObserver(scheduleFit)
    if (enabled) {
      resizeObserver.observe(contentElement)
      resizeObserver.observe(trackElement)
      window.addEventListener('resize', scheduleFit)

      import('../lib/scrollEngine.js').then(({ ScrollTrigger }) => {
        if (cancelled) return
        scrollEngine.current = ScrollTrigger
        ScrollTrigger.addEventListener('scrollEnd', settleOnMonth)
        scheduleFit()
      }, () => {})
    }

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', scheduleFit)
      resizeObserver.disconnect()
      rail.removeEventListener('scroll', syncFromRail)
      scrollEngine.current?.removeEventListener('scrollEnd', settleOnMonth)
      scrollEngine.current = null
      if (trigger.current) releasePin()
      panelElement.style.removeProperty(photoHeightLimit)
    }
  }, [enabled, panel, content, header, track, viewport, segments, scroller, onProgress])

  function goTo(progress, immediate) {
    if (trigger.current) {
      // Wait for a native swipe to settle before jumping to a selected month.
      if (!immediate && scrollEngine.current?.isScrolling() && scroller.current?.isScrolling !== 'smooth') {
        queuedMonth.current = progress
        return
      }

      queuedMonth.current = null
      scrollPageTo(trigger.current, progress, scroller.current, { immediate })
      return
    }

    const rail = viewport.current
    rail.scrollTo({
      left: progress * scrollDistance(rail),
      behavior: immediate ? 'instant' : 'smooth',
    })
  }

  return { pinned: enabled && pinned, goTo }
}
