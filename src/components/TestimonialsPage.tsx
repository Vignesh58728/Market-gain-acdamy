const ROW_ONE_BOXES = [1, 2, 3, 4, 5, 6]
const ROW_TWO_BOXES = [1, 2, 3, 4, 5, 6]

export function TestimonialsPage() {
  return (
    <div className="bg-white">
      {/* 1. Student's Testimonial Banner */}
      <section className="bg-[#0a1324] py-14 text-center text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Student&apos;s{' '}
            <span className="font-bold text-[#22c55e]">Testimonial</span>
          </h1>
        </div>
      </section>

      {/* 2. Right-to-Left Moving Black Testimonial Rows */}
      <section className="space-y-8 overflow-hidden bg-white py-16 sm:py-24">
        {/* Row 1 (Moving Right to Left) */}
        <div className="marquee-wrapper w-full overflow-hidden">
          <div className="animate-marquee-rtl gap-6 pr-6">
            {ROW_ONE_BOXES.map((box, idx) => (
              <div
                key={`row1-${box}-${idx}`}
                className="h-64 w-64 shrink-0 bg-black shadow-md sm:h-72 sm:w-72"
              />
            ))}
          </div>
        </div>

        {/* Row 2 Below (Moving Right to Left) */}
        <div className="marquee-wrapper w-full overflow-hidden">
          <div className="animate-marquee-rtl-slow gap-6 pr-6">
            {ROW_TWO_BOXES.map((box, idx) => (
              <div
                key={`row2-${box}-${idx}`}
                className="h-64 w-64 shrink-0 bg-black shadow-md sm:h-72 sm:w-72"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
