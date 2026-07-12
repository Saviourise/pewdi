import { useState } from 'react'
import Lightbox from './Lightbox'

interface GalleryGridProps {
  images: string[]
  altPrefix?: string
}

export default function GalleryGrid({
  images,
  altPrefix = 'Programme photo',
}: GalleryGridProps) {
  const [active, setActive] = useState<number | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-sand shadow-soft"
            aria-label={`View ${altPrefix.toLowerCase()} ${i + 1}`}
          >
            <img
              src={src}
              alt={`${altPrefix} ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-forest-dark/0 transition-colors duration-200 group-hover:bg-forest-dark/15" />
          </button>
        ))}
      </div>

      {active !== null && (
        <Lightbox
          images={images}
          index={active}
          onClose={() => setActive(null)}
          onNavigate={setActive}
        />
      )}
    </>
  )
}
