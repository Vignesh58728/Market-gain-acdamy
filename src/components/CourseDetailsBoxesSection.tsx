const HIGHLIGHT_COUNT = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const BENEFIT_COUNT = [1, 2, 3, 4, 5]

export function CourseDetailsBoxesSection() {
  return (
    <section className="overflow-hidden bg-slate-50 py-16 sm:py-24">
      <div className="space-y-14">
        {/* Course Highlights Marquee (Full Desktop Width, Right to Left) */}
        <div>
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#16a34a]">
              Learn • Trade • Grow
            </p>
            <h2 className="mt-2 text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
              Course Highlights
            </h2>
          </div>

          <div className="marquee-wrapper relative mt-10 w-full overflow-hidden">
            <div className="animate-marquee-rtl gap-5 px-4 py-2">
              {[...HIGHLIGHT_COUNT, ...HIGHLIGHT_COUNT].map((num, idx) => (
                <div
                  key={`highlight-${num}-${idx}`}
                  className="flex h-24 w-64 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#16a34a]/60 hover:shadow-md sm:w-72"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0f347a] text-base font-bold text-white">
                    {num}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Special Benefits Included Marquee (Full Desktop Width, Right to Left) */}
        <div>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h3 className="text-center text-2xl font-normal tracking-tight text-gray-900 sm:text-3xl">
              Special Benefits Included
            </h3>
          </div>

          <div className="marquee-wrapper relative mt-8 w-full overflow-hidden">
            <div className="animate-marquee-rtl-slow gap-5 px-4 py-2">
              {[...BENEFIT_COUNT, ...BENEFIT_COUNT].map((num, idx) => (
                <div
                  key={`benefit-${num}-${idx}`}
                  className="flex h-24 w-56 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#16a34a]/60 hover:shadow-md sm:w-64"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#16a34a] text-sm font-bold text-white">
                    {num}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
