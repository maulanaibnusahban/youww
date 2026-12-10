import { useLayoutEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { journey } from '../data/journey.js'
import { useScrollLock } from '../hooks/useScrollLock.js'
import { Photo } from './ui/Photo.jsx'

const { gallery } = journey

export function Lightbox({ index, opener, onClose, onNavigate }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const photo = gallery.photos[index]

  useScrollLock(true)

  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    closeButton.current.focus({ preventScroll: true })

    return () => {
      element.close()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [opener])

  function handleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      onNavigate(event.key === 'ArrowLeft' ? -1 : 1)
    }

    if (event.key !== 'Tab') return

    const buttons = event.currentTarget.querySelectorAll('button')
    const first = buttons[0]
    const last = buttons[buttons.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <dialog
      ref={dialog}
      className="lightbox m-auto w-[calc(100%-1.5rem)] max-w-240 overflow-auto border border-line-night bg-night text-white backdrop:bg-black/85 sm:w-[calc(100%-3rem)]"
      aria-labelledby="lightbox-title"
      data-lenis-prevent
      onKeyDown={handleKeys}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className="p-2.5 sm:p-4">
        <header className="mb-2 flex items-center justify-between gap-3 pl-2">
          <h2 id="lightbox-title" className="text-meta text-silver">{gallery.label}</h2>
          <button ref={closeButton} type="button" aria-label={gallery.close} onClick={onClose} className="lightbox-button">
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </header>

        <figure>
          <Photo
            photo={photo}
            loading="eager"
            sizes="(min-width: 1024px) 58rem, 90vw"
            className="lightbox-photo w-full [&_img]:object-contain"
            imageClassName="[@media(hover:none)]:grayscale-0"
            style={{ aspectRatio: 'auto' }}
          />
          <figcaption className="mt-3 grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 sm:gap-4">
            <button type="button" aria-label={gallery.previous} onClick={() => onNavigate(-1)} className="lightbox-button">
              <ChevronLeft size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <div className="text-center" aria-live="polite" aria-atomic="true">
              <p className="text-sm leading-snug text-white">{photo.alt}</p>
              <p className="mt-0.5 text-xs tabular-nums text-silver">{index + 1} / {gallery.photos.length}</p>
            </div>
            <button type="button" aria-label={gallery.next} onClick={() => onNavigate(1)} className="lightbox-button">
              <ChevronRight size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </figcaption>
        </figure>
      </div>
    </dialog>
  )
}
