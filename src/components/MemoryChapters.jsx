import { journey } from '../data/journey.js'
import { Finale } from './Finale.jsx'
import { Gallery } from './Gallery.jsx'
import { Letter } from './Letter.jsx'
import { Marquee } from './ui/Marquee.jsx'

export default function MemoryChapters() {
  return (
    <>
      <Marquee text={journey.marquee} />
      <Gallery />
      <Letter />
      <Finale />
    </>
  )
}
