import { useEffect, useState } from 'react'
import { journey } from '../data/journey.js'

const { birthday, countdown } = journey
const deadline = Date.parse(birthday.date)

function remainingSeconds() {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
}

export function Countdown() {
  const [remaining, setRemaining] = useState(remainingSeconds)

  useEffect(() => {
    let timer

    function tick() {
      const seconds = remainingSeconds()
      setRemaining(seconds)

      if (seconds > 0) {
        const nextSecond = (deadline - Date.now()) % 1000
        timer = window.setTimeout(tick, Math.max(20, nextSecond || 1000))
      }
    }

    function resync() {
      window.clearTimeout(timer)
      tick()
    }

    tick()
    document.addEventListener('visibilitychange', resync)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', resync)
    }
  }, [])

  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60]

  return (
    <div className="max-w-100 border-t border-line pt-4">
      {remaining > 0 ? (
        <>
          <p id="countdown-label" className="text-meta mb-3 text-muted">{countdown.heading}</p>
          <div role="timer" aria-labelledby="countdown-label">
            <dl className="grid grid-cols-4 divide-x divide-line">
              {countdown.units.map((unit, index) => (
                <div key={unit} className={`flex min-w-0 flex-col ${index > 0 ? 'pl-3 sm:pl-5' : ''}`}>
                  <dt className="order-2 mt-0.5 text-xs text-muted sm:text-sm">{unit}</dt>
                  <dd className="font-display text-[clamp(2rem,5vw,2.75rem)] leading-[.9] font-semibold tabular-nums">
                    {String(values[index]).padStart(2, '0')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      ) : (
        <p role="status" className="font-display text-copy-display font-semibold italic">{countdown.arrived}</p>
      )}
    </div>
  )
}
