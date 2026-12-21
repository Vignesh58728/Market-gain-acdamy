import { useState } from 'react'
import gallery1 from '../assets/gallery-1.jpg'
import gallery2 from '../assets/gallery-2.jpg'
import gallery3 from '../assets/gallery-3.jpg'
import gallery4 from '../assets/gallery-4.jpg'
import gallery5 from '../assets/gallery-5.jpg'
import gallery6 from '../assets/gallery-6.jpg'

const GALLERY_IMAGES = [
  { id: 'g1', src: gallery1, alt: 'Market Gain Academy Trading Desk 1' },
  { id: 'g2', src: gallery2, alt: 'Market Gain Academy Chart Analysis' },
  { id: 'g3', src: gallery3, alt: 'Market Gain Academy Trading Team' },
  { id: 'g4', src: gallery4, alt: 'Market Gain Academy Live Market Session' },
  { id: 'g5', src: gallery5, alt: 'Market Gain Academy Office & News Desk' },
  { id: 'g6', src: gallery6, alt: 'Market Gain Academy Trading Floor' },
]

export function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <div className="bg-white">
      {/* 1. Our Gallery Banner */}
      <section className="relative overflow-hidden bg-[#0a1324] py-16 text-center text-white sm:py-20">
        {/* Subtle Ornamental Paisley/Mandala Pattern Overlay */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="gallery-ornament"
              width="220"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="110" cy="80" r="62" fill="none" stroke="white" strokeWidth="1.2" />
              <circle cx="110" cy="80" r="42" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="110" cy="80" r="22" fill="none" stroke="white" strokeWidth="1" />
              <path
                d="M110 18 C145 18 175 45 175 80 C175 115 145 142 110 142 C75 142 45 115 45 80"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gallery-ornament)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Our <span className="font-bold text-[#22c55e]">Gallery</span>
          </h1>
        </div>
      </section>

      {/* 2. 6-Photo Gallery Grid */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_IMAGES.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item.src)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedImage(item.src)
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-md border border-slate-200 bg-slate-100 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-lg bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-sm font-bold text-white hover:bg-black"
            >
              ✕
            </button>
            <img
              src={selectedImage}
              alt="Gallery Preview"
              className="max-h-[85vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}
