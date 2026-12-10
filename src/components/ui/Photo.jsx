import { Contrast, ImageOff } from 'lucide-react'
import { useState } from 'react'

function picsumSrcSet({ url, width, height }) {
  const filter = url.endsWith('?grayscale') ? '?grayscale' : ''
  const suffix = `/${width}/${height}${filter}`
  if (!url.startsWith('https://picsum.photos/seed/') || !url.endsWith(suffix)) return undefined

  const seed = url.slice(0, -suffix.length)
  return [1 / 3, 2 / 3, 1].map((scale) => {
    const sourceWidth = Math.round(width * scale)
    const sourceHeight = Math.round(height * scale)
    return `${seed}/${sourceWidth}/${sourceHeight}${filter} ${sourceWidth}w`
  }).join(', ')
}

function setColorOrigin(frame, clientX, clientY) {
  const { left, top, width, height } = frame.getBoundingClientRect()
  frame.style.setProperty('--photo-x', `${100 * (clientX - left) / width}%`)
  frame.style.setProperty('--photo-y', `${100 * (clientY - top) / height}%`)
}

export function Photo({
  photo,
  className = '',
  imageClassName = '',
  loading = 'lazy',
  fetchPriority,
  revealColor = false,
  colorToggleLabel,
  sizes = '(min-width: 1440px) 750px, (min-width: 640px) 55vw, 90vw',
  style,
}) {
  const [failedUrl, setFailedUrl] = useState(null)
  const [loadedUrl, setLoadedUrl] = useState(null)
  const [colorUrl, setColorUrl] = useState(null)
  const loaded = loadedUrl === photo.url && failedUrl !== photo.url
  const hasColorToggle = revealColor && Boolean(colorToggleLabel)
  const colorOn = hasColorToggle && colorUrl === photo.url
  const Frame = hasColorToggle ? 'button' : 'span'
  const srcSet = picsumSrcSet(photo)
  const image = {
    src: photo.url,
    srcSet,
    sizes: srcSet ? sizes : undefined,
    width: photo.width,
    height: photo.height,
    loading,
    decoding: 'async',
  }

  function showColor(event) {
    if (event.pointerType === 'touch') return

    const frame = event.currentTarget
    setColorOrigin(frame, event.clientX, event.clientY)
    frame.dataset.colorHover = ''
  }

  function toggleColor(event) {
    const frame = event.currentTarget
    if (!colorOn) {
      if (event.detail > 0) setColorOrigin(frame, event.clientX, event.clientY)
      else {
        frame.style.removeProperty('--photo-x')
        frame.style.removeProperty('--photo-y')
      }
    }
    setColorUrl(colorOn ? null : photo.url)
  }

  return (
    <Frame
      className={`photo-frame ${hasColorToggle ? 'focus-visible:-outline-offset-4' : ''} ${className}`}
      style={{ aspectRatio: `${photo.width} / ${photo.height}`, ...style }}
      data-image-loaded={loaded}
      data-color-tapped={colorOn || undefined}
      type={hasColorToggle ? 'button' : undefined}
      disabled={hasColorToggle ? !loaded : undefined}
      aria-label={hasColorToggle ? colorToggleLabel : undefined}
      aria-pressed={hasColorToggle ? colorOn : undefined}
      onClick={hasColorToggle ? toggleColor : undefined}
      onPointerEnter={revealColor ? showColor : undefined}
      onPointerLeave={revealColor ? (event) => { delete event.currentTarget.dataset.colorHover } : undefined}
    >
      {failedUrl === photo.url ? (
        <span className="photo-fallback absolute inset-0 grid place-items-center" role="img" aria-label={photo.alt}>
          <ImageOff aria-hidden="true" size={24} strokeWidth={1.25} />
        </span>
      ) : (
        <>
          <img
            {...image}
            alt={photo.alt}
            fetchPriority={fetchPriority}
            className={`block size-full object-cover grayscale ${imageClassName}`}
            onLoad={() => setLoadedUrl(photo.url)}
            onError={() => setFailedUrl(photo.url)}
          />
          {revealColor && (
            <img
              {...image}
              alt=""
              aria-hidden="true"
              className={`photo-color-layer pointer-events-none absolute inset-0 size-full object-cover ${imageClassName}`}
            />
          )}
          {hasColorToggle && loaded && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold
                ${colorOn ? 'border-white bg-white text-ink' : 'border-white/45 bg-night/85 text-white'}`}
            >
              <Contrast size={14} strokeWidth={1.6} />
              Warna
            </span>
          )}
        </>
      )}
    </Frame>
  )
}
