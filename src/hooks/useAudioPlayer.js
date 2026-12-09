import { createContext, useContext, useSyncExternalStore } from 'react'

export const AudioPlayerContext = createContext(null)

export function useAudioControls() {
  return useContext(AudioPlayerContext)
}

export function useAudioPlayer() {
  const controls = useAudioControls()
  const playback = useSyncExternalStore(controls.subscribe, controls.getSnapshot)

  return { ...playback, controls }
}
