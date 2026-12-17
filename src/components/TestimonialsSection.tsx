export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-gray-500 sm:text-sm">
            <span className="font-semibold text-[#16a34a]">50,000 +</span> HAPPY USERS
          </p>
          <h2 className="mt-2.5 text-3xl font-normal tracking-tight text-gray-800 sm:text-4xl">
            What People Are Saying About Market Gain Academy
          </h2>
        </div>

        {/* Empty Review Cards with Slider Arrows */}
        <div className="relative mt-12 flex items-center">
          <button
            type="button"
            aria-label="Previous reviews"
            className="hidden shrink-0 p-2 text-gray-300 transition hover:text-[#0f347a] sm:block"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
            </svg>
          </button>

          <div className="grid flex-1 grid-cols-1 gap-6 px-2 md:grid-cols-2 sm:px-6">
            <div className="min-h-[220px] rounded-xs bg-white p-8 shadow-[0_10px_35px_rgba(0,0,0,0.06)]" />
            <div className="min-h-[220px] rounded-xs bg-white p-8 shadow-[0_10px_35px_rgba(0,0,0,0.06)]" />
          </div>

          <button
            type="button"
            aria-label="Next reviews"
            className="hidden shrink-0 p-2 text-gray-400 transition hover:text-[#0f347a] sm:block"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6-6m6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
