import { useCallback, useEffect, useState } from 'react'
import { Close, ChevronLeft, ChevronRight } from './Icons.jsx'
import asset from '../lib/asset.js'

export default function Gallery({ images, name }) {
  const [index, setIndex] = useState(null)
  const open = index !== null

  const close = useCallback(() => setIndex(null), [])
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length])
  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length])

  useEffect(() => {
    if (!open) return
    function onKey(event) {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close, next, prev])

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button key={src} type="button" onClick={() => setIndex(i)} aria-label={`Open photo ${i + 1} of ${name}`}>
            <img src={asset(src)} alt={`${name} ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${name} photos`} onClick={close}>
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
            <Close />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation()
              prev()
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft />
          </button>
          <img src={asset(images[index])} alt={`${name} ${index + 1}`} onClick={(event) => event.stopPropagation()} />
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation()
              next()
            }}
            aria-label="Next photo"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  )
}
