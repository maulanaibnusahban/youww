import { ImageOff } from 'lucide-react'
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

export function Photo({
  photo,
  className = '',
  imageClassName = '',
  loading = 'lazy',
  fetchPriority,
  revealColor = false,
  sizes = '(min-width: 1440px) 750px, (min-width: 640px) 55vw, 90vw',
  style,
}) {
  const [failedUrl, setFailedUrl] = useState(null)
  const [loadedUrl, setLoadedUrl] = useState(null)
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
    const bounds = frame.getBoundingClientRect()
    frame.style.setProperty('--photo-x', `${100 * (event.clientX - bounds.left) / bounds.width}%`)
    frame.style.setProperty('--photo-y', `${100 * (event.clientY - bounds.top) / bounds.height}%`)
    frame.dataset.colorHover = ''
  }

  return (
    <span
      className={`photo-frame ${className}`}
      style={{ aspectRatio: `${photo.width} / ${photo.height}`, ...style }}
      data-image-loaded={loadedUrl === photo.url && failedUrl !== photo.url}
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
        </>
      )}
    </span>
  )
}
