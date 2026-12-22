import { useEffect, useRef, useState } from 'react'
import aboutLogo from '../assets/about-logo.jpg'

interface AboutSectionProps {
  onViewMore?: () => void
}

export function AboutSection({ onViewMore }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* 1st: Left Copy (Black Text + Slide/Fade In) */}
        <div
          className={`max-w-xl transition-all duration-700 ease-out ${
            visible
              ? 'translate-x-0 opacity-100'
              : '-translate-x-8 opacity-0'
          }`}
        >
          <h2 className="text-3xl font-medium leading-snug tracking-tight text-black sm:text-4xl">
            Work Smarter, Not Harder,
            <br />
            Learn to Trade
          </h2>

          <div className="mt-5 space-y-4 text-sm font-medium leading-relaxed text-black sm:text-[15px]">
            <p>
              Welcome to{' '}
              <strong className="font-semibold text-black">
                Market Gain Academy
              </strong>{' '}
              — more than just a name, it&apos;s a promise of excellence in
              online trading and education. Created to empower traders and
              investors with practical knowledge, proven tools, and reliable
              guidance.
            </p>
            <p>
              With a strong focus on online trading and education, Market Gain
              Academy is committed to guiding individuals at every step of their
              financial journey—equipping them with the skills and confidence to
              make informed investment decisions in today&apos;s dynamic market.
            </p>
            <p>
              Market Gain Academy brings{' '}
              <strong className="font-semibold text-black">10+ years</strong> of
              trusted experience, covering everything from novice education to
              advanced trading strategies—backed by professional research,
              seamless technology, and personalized service. Let us be your
              partner in navigating the markets.
            </p>
          </div>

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

        {/* 2nd (Next): Circular Logo (Staggered Slide/Scale In) */}
        <div
          className={`flex justify-center transition-all delay-300 duration-700 ease-out ${
            visible
              ? 'translate-x-0 scale-100 opacity-100'
              : 'translate-x-8 scale-95 opacity-0'
          }`}
        >
          <img
            src={aboutLogo}
            alt="Market Gain Academy"
            className="h-72 w-72 rounded-full object-cover shadow-2xl ring-8 ring-[#16a34a]/25 sm:h-96 sm:w-96"
          />
        </div>
      </div>
    </section>
  )
}
