const TESTIMONIAL_BOXES = [1, 2, 3]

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

      {/* 2. Empty Black Testimonial Boxes */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIAL_BOXES.map((box) => (
              <div
                key={box}
                className="aspect-square w-full bg-black shadow-md"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
