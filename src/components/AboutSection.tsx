import aboutLogo from '../assets/about-logo.jpg'

interface AboutSectionProps {
  onViewMore?: () => void
}

export function AboutSection({ onViewMore }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left Copy */}
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#16a34a]">
            Market Gain Academy • 10+ Years
          </p>

          <h2 className="mt-3 text-3xl font-medium leading-snug tracking-tight text-gray-900 sm:text-4xl">
            Work Smarter, Not Harder,
            <br />
            Learn to Trade
          </h2>

          <p className="mt-5 text-base font-medium leading-relaxed text-gray-600">
            With <strong className="text-[#0f347a]">10+ Years</strong> of
            experience in stock market education, Market Gain Academy empowers
            beginners and active traders with practical price action, options
            strategies, and disciplined risk management.
          </p>

          <div className="mt-8">
            <a
              href="#about"
              onClick={(e) => {
                if (onViewMore) {
                  e.preventDefault()
                  onViewMore()
                }
              }}
              className="inline-flex items-center gap-2.5 border border-[#0f347a] px-8 py-3.5 text-sm font-medium text-[#0f347a] transition hover:bg-[#0f347a] hover:text-white"
            >
              <span>View More</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Circular Logo + 10+ Years Badge (Right Side) */}
        <div className="flex justify-center">
          <div className="relative flex flex-col items-center">
            <img
              src={aboutLogo}
              alt="Market Gain Academy"
              className="h-72 w-72 rounded-full object-cover shadow-2xl ring-8 ring-[#16a34a]/25 sm:h-96 sm:w-96"
            />
            <div className="-mt-5 rounded-full bg-gradient-to-r from-[#0f347a] to-[#16a34a] px-6 py-2 text-center text-white shadow-lg">
              <span className="text-sm font-bold tracking-wider sm:text-base">
                10+ YEARS OF EXCELLENCE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
