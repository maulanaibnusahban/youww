import { duration } from './animation.js'

const preferenceKey = 'the-journey:music'
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const smooth = (progress) => progress * progress * (3 - 2 * progress)

function readPreferences() {
  try {
    return JSON.parse(window.localStorage.getItem(preferenceKey)) ?? {}
  } catch {
    return {}
  }
}

function getLocalTracks(entries) {
  const base = new URL(import.meta.env.BASE_URL, document.baseURI)
  const directory = new URL('audio/', base)

  return entries.flatMap((entry) => {
    if (typeof entry.src !== 'string') return []

    try {
      const src = new URL(entry.src.replace(/^\//, ''), base)
      if (src.origin === directory.origin && src.pathname.startsWith(directory.pathname)) {
        return [{ ...entry, src: src.href }]
      }
    } catch {
      return []
    }

    return []
  })
}

export function createAudioPlayer(settings) {
  const tracks = settings.enabled ? getLocalTracks(settings.tracks) : []
  const preferences = readPreferences()
  const savedIndex = tracks.findIndex((track) => track.id === preferences.trackId)
  let index = Math.max(0, savedIndex)
  let snapshot = {
    track: tracks[index],
    volume: clamp(Number.isFinite(preferences.volume) ? preferences.volume : settings.defaultVolume, 0, 1),
    muted: preferences.muted === true,
    hasMultipleTracks: tracks.length > 1,
    unavailable: tracks.length === 0,
    requested: false,
    playing: false,
    elapsed: 0,
    length: 0,
  }

  const listeners = new Set()
  const failedTracks = new Set()
  let element
  let context
  let gain
  let triedWebAudio = false
  let intent = false
  let suspended = false
  let attempt = 0
  let frame = 0
  let level = 0
  let fade
  let duck
  let duckLevel = 1

  function publish(changes) {
    if (Object.keys(changes).every((key) => Object.is(snapshot[key], changes[key]))) return

    snapshot = { ...snapshot, ...changes }
    listeners.forEach((listener) => listener())
  }

  function savePreferences() {
    const { volume, muted, track } = snapshot

    try {
      window.localStorage.setItem(preferenceKey, JSON.stringify({ volume, muted, trackId: track?.id }))
    } catch {
      // Preferensi tetap berlaku selama halaman ini terbuka.
    }
  }

  function applyVolume() {
    if (!element) return

    const effective = snapshot.muted ? 0 : snapshot.volume * level * duckLevel
    if (element.muted !== snapshot.muted) element.muted = snapshot.muted

    if (gain) gain.gain.value = effective
    else element.volume = effective
  }

  function wakeAudio() {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext

    if (AudioContext && !triedWebAudio) {
      triedWebAudio = true

      try {
        context = new AudioContext()
        const output = context.createGain()
        output.gain.value = 0
        output.connect(context.destination)
        context.createMediaElementSource(element).connect(output)
        element.volume = 1
        gain = output
      } catch {
        context?.close().catch(() => {})
        context = null
      }
    }

    if (context && context.state !== 'running') context.resume().catch(() => {})
  }

  function scheduleFrame() {
    if (!frame) frame = window.requestAnimationFrame(updateEnvelope)
  }

  function updateEnvelope(now) {
    frame = 0

    if (fade) {
      const progress = clamp((now - fade.start) / fade.ms, 0, 1)
      level = fade.from + (fade.to - fade.from) * smooth(progress)

      if (progress === 1) {
        fade = null
        if (!intent) element.pause()
      }
    }

    if (duck) {
      const time = now - duck.start
      const release = duration.quick * 2000
      const attackProgress = clamp(time / duck.attack, 0, 1)
      const releaseProgress = clamp((time - duck.hold) / release, 0, 1)
      duckLevel = 1 - 0.66 * smooth(attackProgress) * (1 - smooth(releaseProgress))
      if (releaseProgress === 1) duck = null
    }

    applyVolume()
    if (fade || duck) scheduleFrame()
  }

  function fadeTo(to) {
    const ms = Math.max(0, settings.fadeDurationMs)

    if (!ms || level === to) {
      fade = null
      level = to
      applyVolume()
      if (!intent) element.pause()
      return
    }

    fade = { from: level, to, ms, start: performance.now() }
    scheduleFrame()
  }

  function stopNow() {
    attempt += 1
    window.cancelAnimationFrame(frame)
    frame = 0
    level = 0
    duckLevel = 1
    fade = null
    duck = null
    applyVolume()
    element?.pause()
    publish({ playing: false, requested: false })
  }

  function start() {
    if (!element || snapshot.unavailable) return

    intent = true
    if (suspended || document.hidden) return

    const currentAttempt = ++attempt
    fade = null
    if (element.paused) level = 0
    wakeAudio()
    applyVolume()
    publish({ requested: true })

    // play() harus dipanggil langsung saat tombol tirai diaktifkan.
    element.play().then(() => {
      if (currentAttempt === attempt) fadeTo(1)
    }).catch((error) => {
      if (currentAttempt !== attempt) return

      if (element.error || error.name === 'NotSupportedError') {
        failTrack()
        return
      }

      intent = false
      stopNow()
    })
  }

  function pause() {
    if (!element) return

    intent = false
    attempt += 1
    publish({ requested: false })
    fadeTo(0)
  }

  function nextIndex(step) {
    for (let offset = 1; offset <= tracks.length; offset += 1) {
      const candidate = (index + offset * step + tracks.length) % tracks.length
      if (!failedTracks.has(candidate)) return candidate
    }

    return -1
  }

  function loadTrack(next, remember) {
    attempt += 1
    window.cancelAnimationFrame(frame)
    frame = 0
    fade = null
    level = 0
    index = next
    element.pause()
    element.src = tracks[next].src
    element.load()
    applyVolume()
    publish({ track: tracks[next], playing: false, requested: false, elapsed: 0, length: 0 })

    if (remember) savePreferences()
    if (intent) start()
    if (duck) scheduleFrame()
  }

  function failTrack() {
    if (failedTracks.has(index)) return

    failedTracks.add(index)
    const next = nextIndex(1)
    const remaining = tracks.length - failedTracks.size
    publish({ hasMultipleTracks: remaining > 1, unavailable: remaining === 0 })

    if (next >= 0) loadTrack(next, true)
    else {
      intent = false
      stopNow()
      publish({ elapsed: 0, length: 0 })
    }
  }

  function navigate(step) {
    if (!element || !snapshot.hasMultipleTracks) return
    const next = nextIndex(step)
    if (next >= 0) loadTrack(next, true)
  }

  function syncTime() {
    if (snapshot.unavailable) return

    publish({
      elapsed: element.currentTime,
      length: Number.isFinite(element.duration) ? element.duration : 0,
    })
  }

  function seekToTrackStart() {
    const start = tracks[index].startAtSeconds
    const position = Number.isFinite(start) && start > 0 && start < element.duration ? start : 0
    if (element.currentTime !== position) element.currentTime = position
    syncTime()
  }

  function onEnded() {
    if (intent && settings.loop) {
      const next = nextIndex(1)
      if (next === index) {
        seekToTrackStart()
        start()
      } else if (next >= 0) loadTrack(next, true)
      return
    }

    intent = false
    stopNow()
    syncTime()
  }

  function suspend() {
    if (suspended) return
    suspended = true
    stopNow()
  }

  function resume() {
    if (!suspended || document.hidden) return
    suspended = false
    if (intent) start()
  }

  function onVisibilityChange() {
    if (document.hidden) suspend()
    else resume()
  }

  function attach(audio) {
    element = audio
    suspended = document.hidden

    const handlers = {
      loadedmetadata: seekToTrackStart,
      durationchange: syncTime,
      timeupdate: syncTime,
      playing: () => publish({ playing: !suspended && !element.paused }),
      waiting: () => publish({ playing: false }),
      pause: () => {
        if (element.paused) publish({ playing: false })
      },
      ended: onEnded,
      error: () => {
        if (element.error) failTrack()
      },
    }

    Object.entries(handlers).forEach(([event, handler]) => audio.addEventListener(event, handler))
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('pagehide', suspend)
    window.addEventListener('pageshow', resume)
    if (tracks.length) loadTrack(index, false)

    return () => {
      Object.entries(handlers).forEach(([event, handler]) => audio.removeEventListener(event, handler))
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pagehide', suspend)
      window.removeEventListener('pageshow', resume)
      intent = false
      stopNow()
      audio.removeAttribute('src')
      audio.load()
      element = null
      context?.close().catch(() => {})
      context = null
      gain = null
      triedWebAudio = false
    }
  }

  return {
    attach,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    getSnapshot: () => snapshot,
    start,
    toggle: () => intent ? pause() : start(),
    navigate,
    setVolume(value) {
      publish({ volume: clamp(value, 0, 1) })
      applyVolume()
      savePreferences()
    },
    toggleMute() {
      publish({ muted: !snapshot.muted })
      applyVolume()
      savePreferences()
    },
    seek(value) {
      if (element && snapshot.length > 0) {
        element.currentTime = clamp(value, 0, snapshot.length)
        syncTime()
      }
    },
    duckFor(ms) {
      if (!intent || suspended) return

      duck = { start: performance.now(), attack: duration.quick * 1000, hold: ms }
      scheduleFrame()
    },
  }
}
