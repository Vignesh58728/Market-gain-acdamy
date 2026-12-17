import { useEffect, useState } from 'react'
import adPoster from '../assets/ad-poster.jpg'

export function AdPopupModal() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(true)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={() => setVisible(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Course Advertisement"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-md overflow-hidden rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close advertisement"
          className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-sm font-bold text-white transition hover:bg-black"
        >
          ✕
        </button>

        <img
          src={adPoster}
          alt="Share Market Training Course Offer"
          className="max-h-[88vh] w-full object-contain"
        />
      </div>
    </div>
  )
}
