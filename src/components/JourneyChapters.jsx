import { FunFacts } from './FunFacts.jsx'
import { JourneyHorizontal } from './JourneyHorizontal.jsx'

export default function JourneyChapters({ ready, scroller }) {
  return (
    <>
      <JourneyHorizontal ready={ready} scroller={scroller} />
      <FunFacts />
    </>
  )
}
