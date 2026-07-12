import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface LightboxProps {
  images: string[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export default function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const total = images.length
  const go = (next: number) => onNavigate((next + total) % total)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(index + 1)
      if (e.key === 'ArrowLeft') go(index - 1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, total])

  const iconBtn =
    'inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-gold'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onClose}
    >
      <button
        type="button"
        className={`absolute right-4 top-4 ${iconBtn}`}
        aria-label="Close"
        onClick={onClose}
      >
        <X className="h-6 w-6" />
      </button>

      <button
        type="button"
        className={`absolute left-4 top-1/2 -translate-y-1/2 ${iconBtn}`}
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation()
          go(index - 1)
        }}
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <img
        src={images[index]}
        alt={`Gallery image ${index + 1} of ${total}`}
        className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        type="button"
        className={`absolute right-4 top-1/2 -translate-y-1/2 ${iconBtn}`}
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation()
          go(index + 1)
        }}
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-medium text-white/80">
        {index + 1} / {total}
      </p>
    </div>
  )
}
