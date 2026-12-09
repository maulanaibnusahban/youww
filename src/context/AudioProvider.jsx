import { useLayoutEffect, useRef, useState } from 'react'
import { journey } from '../data/journey.js'
import { AudioPlayerContext } from '../hooks/useAudioPlayer.js'
import { createAudioPlayer } from '../lib/audioPlayer.js'

export function AudioProvider({ children }) {
  const [player] = useState(() => createAudioPlayer(journey.music))
  const element = useRef(null)

  useLayoutEffect(() => player.attach(element.current), [player])

  return (
    <AudioPlayerContext.Provider value={player}>
      <audio ref={element} preload="metadata" hidden />
      {children}
    </AudioPlayerContext.Provider>
  )
}
