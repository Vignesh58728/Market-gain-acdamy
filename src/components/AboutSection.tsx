export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left Copy */}
        <div className="max-w-xl">
          <p className="text-sm font-medium tracking-[0.22em] text-gray-500">
            Market Gain Academy
          </p>

          <h2 className="mt-3 text-3xl font-medium leading-snug tracking-tight text-gray-900 sm:text-4xl">
            Work Smarter, Not Harder,
            <br />
            Learn to Trade
          </h2>

          <div className="mt-8">
            <a
              href="#resources"
              className="inline-flex items-center gap-2.5 border border-[#0f347a] px-8 py-3.5 text-sm font-medium text-[#0f347a] transition hover:bg-[#0f347a] hover:text-white"
            >
              <span>View More</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Circular Shape (Right Side) */}
        <div className="flex justify-center">
          <div className="h-72 w-72 rounded-full bg-slate-100 shadow-2xl ring-4 ring-[#16a34a]/25 sm:h-96 sm:w-96" />
        </div>
      </div>
    </section>
  )
}
