import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX, X } from 'lucide-react'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { journey } from '../data/journey.js'
import { useAudioPlayer } from '../hooks/useAudioPlayer.js'
import { useMediaQuery } from '../hooks/useMediaQuery.js'
import { duration, ease } from '../lib/animation.js'

const labels = journey.musicUi

function formatTime(seconds) {
  const wholeSeconds = Math.floor(seconds)
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`
}

function Equalizer({ playing }) {
  return (
    <span className="music-equalizer" data-moving={playing} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

function Range({ label, max, step, value, valueText, disabled, onChange }) {
  return (
    <input
      type="range"
      className="music-range min-h-11 min-w-11 w-full appearance-none"
      aria-label={label}
      aria-valuetext={valueText}
      min={0}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      style={{ '--music-fill': `${100 * value / max}%` }}
      onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
    />
  )
}

function PlayButton({ requested, disabled, onClick }) {
  const Icon = requested ? Pause : Play
  const label = requested ? labels.pause : labels.play

  return (
    <button type="button" className="music-icon" aria-label={label} title={label} disabled={disabled} onClick={onClick}>
      <Icon size={17} strokeWidth={1.55} aria-hidden="true" />
    </button>
  )
}

function findSpace(rects, { left, right, top, bottom, height }) {
  const gap = 12
  const obstacles = rects.filter((rect) => (
    rect.right > left - gap && rect.left < right + gap && rect.bottom + gap > top && rect.top - gap < bottom
  )).sort((first, second) => second.bottom - first.bottom)

  let edge = bottom
  let largest = { bottom, height: 0 }

  for (const rect of obstacles) {
    const freeHeight = edge - Math.max(top, rect.bottom + gap)
    if (freeHeight >= height) return { bottom: edge, height: freeHeight }
    if (freeHeight > largest.height) largest = { bottom: edge, height: freeHeight }
    edge = Math.max(top, Math.min(edge, rect.top - gap))
  }

  const topSpace = { bottom: edge, height: edge - top }
  return topSpace.height > largest.height ? topSpace : largest
}

function useDockLayout(root, dock, trigger, panel, open, desktop) {
  const [light, setLight] = useState(false)

  useLayoutEffect(() => {
    const rootElement = root.current
    const dockElement = dock.current
    const button = trigger.current
    if (!rootElement || !dockElement || !button) return

    const sheet = open ? panel.current : null
    const visibleViewport = window.visualViewport
    let frame = 0

    function update() {
      frame = 0
      const bounds = rootElement.getBoundingClientRect()
      const dockBounds = dockElement.getBoundingClientRect()
      const buttonRect = button.getBoundingClientRect()
      const visibleTop = visibleViewport?.offsetTop ?? 0
      const top = Math.max(bounds.top, visibleTop + 12)
      const right = bounds.right
      const bottom = Math.max(top, Math.min(bounds.bottom, visibleTop + (visibleViewport?.height ?? window.innerHeight) - 12))
      const important = Array.from(document.querySelectorAll('[data-music-avoid], [role="timer"]'), (element) => element.getBoundingClientRect())
      const dockSpace = findSpace(important, {
        left: right - dockBounds.width,
        right,
        top,
        bottom,
        height: dockBounds.height,
      })
      const dockBottom = dockSpace.height >= dockBounds.height ? dockSpace.bottom : bottom
      rootElement.style.setProperty('--music-dock-lift', `${bounds.bottom - dockBottom}px`)

      let x = buttonRect.left + buttonRect.width / 2
      let y = buttonRect.top + buttonRect.height / 2 + dockBottom - dockBounds.bottom

      if (sheet) {
        const sheetWidth = sheet.offsetWidth
        const sheetHeight = sheet.scrollHeight + sheet.offsetHeight - sheet.clientHeight
        const upperBottom = desktop ? Math.max(top, dockBottom - dockBounds.height - 8) : bottom
        const sheetSpace = findSpace(important, { left: right - sheetWidth, right, top, bottom: upperBottom, height: sheetHeight })
        const placement = sheetSpace.height >= 44 ? sheetSpace : { bottom: upperBottom, height: upperBottom - top }
        sheet.style.setProperty('--music-sheet-lift', `${bounds.bottom - placement.bottom}px`)
        sheet.style.setProperty('--music-sheet-height', `${placement.height}px`)

        if (!desktop) {
          x = right - sheetWidth / 2
          y = placement.bottom - Math.min(sheetHeight, placement.height) / 2
        }
      }

      const section = document.elementsFromPoint(x, y)
        .map((element) => element.closest('[data-tone]'))
        .find(Boolean)
      setLight(section?.dataset.tone === 'night')
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    visibleViewport?.addEventListener('scroll', schedule, { passive: true })
    visibleViewport?.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    observer.observe(dockElement)
    if (sheet) observer.observe(sheet)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      visibleViewport?.removeEventListener('scroll', schedule)
      visibleViewport?.removeEventListener('resize', schedule)
      observer.disconnect()
      rootElement.style.removeProperty('--music-dock-lift')
    }
  }, [root, dock, trigger, panel, open, desktop])

  return light
}

function MusicPanel({ player, panel, closeButton, reduced, close }) {
  const { elapsed, length, muted, volume, track, requested, controls, hasMultipleTracks } = player
  const elapsedTime = formatTime(elapsed)
  const totalTime = formatTime(length)
  const VolumeIcon = muted ? VolumeX : Volume2

  return (
    <m.section
      ref={panel}
      id="music-panel"
      aria-label={labels.label}
      className="music-surface music-panel absolute right-0 rounded-2xl px-3 pb-2 sm:px-4"
      initial={{ opacity: 0, y: reduced ? 0 : 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : 6 }}
      transition={{ duration: duration.quick, ease }}
      data-lenis-prevent
    >
      <div className="flex min-w-0 items-center justify-between gap-2 pt-1">
        <div className="min-w-0">
          <p title={track?.title} className="truncate font-display text-2xl leading-tight font-semibold italic">{track?.title}</p>
          <p title={track?.artist} className="music-caption truncate text-xs">{track?.artist}</p>
        </div>
        <button ref={closeButton} type="button" className="music-icon -mr-1 shrink-0" aria-label={labels.close} onClick={close}>
          <X size={17} strokeWidth={1.55} aria-hidden="true" />
        </button>
      </div>

      <Range
        label={labels.seek}
        max={length || 1}
        step={0.1}
        value={Math.min(elapsed, length)}
        valueText={`${elapsedTime} dari ${totalTime}`}
        disabled={!length}
        onChange={controls.seek}
      />
      <div className="music-caption -mt-3 flex justify-between text-xs tabular-nums" aria-hidden="true">
        <span>{elapsedTime}</span>
        <span>{totalTime}</span>
      </div>

      <div className="flex items-center justify-center gap-2">
        {hasMultipleTracks && (
          <button type="button" className="music-icon" aria-label={labels.previous} onClick={() => controls.navigate(-1)}>
            <SkipBack size={17} strokeWidth={1.55} aria-hidden="true" />
          </button>
        )}
        <PlayButton requested={requested} onClick={controls.toggle} />
        {hasMultipleTracks && (
          <button type="button" className="music-icon" aria-label={labels.next} onClick={() => controls.navigate(1)}>
            <SkipForward size={17} strokeWidth={1.55} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="music-caption flex min-w-0 items-center gap-1 border-t border-current/20">
        <button type="button" className="music-icon shrink-0" aria-label={muted ? labels.unmute : labels.mute} onClick={controls.toggleMute}>
          <VolumeIcon size={17} strokeWidth={1.55} aria-hidden="true" />
        </button>
        <Range
          label={labels.volume}
          max={1}
          step={0.01}
          value={volume}
          valueText={`${Math.round(volume * 100)}%`}
          onChange={controls.setVolume}
        />
      </div>
    </m.section>
  )
}

export function MusicPlayer() {
  const player = useAudioPlayer()
  const desktop = useMediaQuery('(min-width: 768px)')
  const reduced = useReducedMotion()
  const [mode, setMode] = useState(null)
  const root = useRef(null)
  const dock = useRef(null)
  const trigger = useRef(null)
  const panel = useRef(null)
  const closeButton = useRef(null)
  const closeTimer = useRef(0)
  const restoreFocus = useRef(false)
  const open = Boolean(mode) && !player.unavailable
  const light = useDockLayout(root, dock, trigger, panel, open, desktop)

  useLayoutEffect(() => {
    if (open && !desktop) closeButton.current?.focus({ preventScroll: true })
    if (!open && restoreFocus.current) {
      restoreFocus.current = false
      trigger.current?.focus({ preventScroll: true })
    }
  }, [open, desktop])

  useEffect(() => {
    if (!open) return

    function dismissOutside(event) {
      if (!root.current.contains(event.target)) setMode(null)
    }

    function dismissWithEscape(event) {
      if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return

      event.preventDefault()
      restoreFocus.current = root.current.contains(document.activeElement)
      setMode(null)
    }

    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('keydown', dismissWithEscape)

    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('keydown', dismissWithEscape)
    }
  }, [open])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  if (!journey.music.enabled) return null

  const CompactIcon = player.requested ? Pause : Play

  return (
    <div
      ref={root}
      className="music-control fixed z-30"
      data-light={light}
      data-mobile-open={open && !desktop}
      onPointerEnter={(event) => {
        window.clearTimeout(closeTimer.current)
        if (desktop && event.pointerType === 'mouse' && !player.unavailable) setMode((current) => current ?? 'hover')
      }}
      onPointerLeave={() => {
        if (!desktop) return
        closeTimer.current = window.setTimeout(() => {
          if (!panel.current?.contains(document.activeElement)) {
            setMode((current) => current === 'hover' ? null : current)
          }
        }, duration.quick * 1000)
      }}
    >
      <span className="sr-only" role="status" aria-live="polite">
        {player.unavailable ? labels.unavailable : player.playing ? labels.playing : labels.paused}
      </span>
      <div ref={dock} className="music-dock music-surface flex items-center rounded-full shadow-ticket">
        {desktop && <PlayButton requested={player.requested} disabled={player.unavailable} onClick={player.controls.toggle} />}
        <button
          ref={trigger}
          type="button"
          className="music-icon"
          aria-label={open && mode === 'button' ? labels.close : labels.open}
          aria-expanded={open}
          aria-controls={open ? 'music-panel' : undefined}
          disabled={player.unavailable}
          onClick={() => setMode((current) => current === 'button' ? null : 'button')}
        >
          {desktop
            ? <Equalizer playing={player.playing && !reduced} />
            : <CompactIcon size={17} strokeWidth={1.55} aria-hidden="true" />}
        </button>
        {player.unavailable && <span className="music-caption pr-3 text-xs" aria-hidden="true">{labels.unavailable}</span>}
      </div>

      <AnimatePresence>
        {open && (
          <MusicPanel player={player} panel={panel} closeButton={closeButton} reduced={reduced} close={() => {
            restoreFocus.current = true
            setMode(null)
          }} />
        )}
      </AnimatePresence>
    </div>
  )
}
