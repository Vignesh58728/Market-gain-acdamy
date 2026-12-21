const GALLERY_BOXES = [1, 2, 3, 4, 5, 6]

export function GalleryPage() {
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

      {/* 2. Empty Gallery Boxes */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_BOXES.map((box) => (
              <div
                key={box}
                className="aspect-[16/10] w-full rounded-md border border-slate-200 bg-slate-100 shadow-xs"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
