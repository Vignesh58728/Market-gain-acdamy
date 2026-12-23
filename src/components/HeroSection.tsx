import { useState } from 'react'
import hero1 from '../assets/hero-1.jpg'
import hero2 from '../assets/hero-2.jpg'
import hero3 from '../assets/hero-3.jpg'

interface Slide {
  eyebrow: string
  prefix: string
  highlight: string
  suffix: string
  subtitle: string
  ctaLabel: string
  ctaTarget: 'courses' | 'live-mentorship' | 'resources'
  image: string
  video: string
}

const SLIDES: Slide[] = [
  {
    eyebrow: "WE DON'T JUST TEACH YOU HOW TO TRADE,",
    prefix: 'We Teach You How To Make ',
    highlight: 'Consistent Money',
    suffix: ' From Trading.',
    subtitle:
      'Join Millions of People Earning Additional Income with the Help of\nOur Courses',
    ctaLabel: 'View All Courses',
    ctaTarget: 'courses',
    image: hero1,
    video: '/videos/hero-1.mp4',
  },
  {
    eyebrow: 'MASTER THE MARKETS WITH CONFIDENCE,',
    prefix: 'Learn Proven Strategies For ',
    highlight: 'Smart Risk Control',
    suffix: ' Every Day.',
    subtitle:
      'Hands-on live trading floor mentorship designed for beginners and\nactive traders',
    ctaLabel: 'Explore Mentorship',
    ctaTarget: 'live-mentorship',
    image: hero2,
    video: '/videos/hero-2.mp4',
  },
  {
    eyebrow: 'BUILD YOUR FINANCIAL INDEPENDENCE,',
    prefix: 'Turn Market Knowledge Into ',
    highlight: 'Long-Term Growth',
    suffix: ' & Skill.',
    subtitle:
      'Structured price action, options, and portfolio training from\nindustry practitioners',
    ctaLabel: 'Get Free Resources',
    ctaTarget: 'resources',
    image: hero3,
    video: '/videos/hero-3.mp4',
  },
]

export function HeroSection({
  onNavigate,
}: {
  onNavigate?: (page: 'courses' | 'live-mentorship' | 'resources') => void
}) {
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1))
  }

  const slide = SLIDES[activeIndex]

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-110px)] items-center justify-center overflow-hidden bg-[#0a1324] text-white"
    >
      {/* Slide Background Video + Dark Navy Overlay */}
      <div className="pointer-events-none absolute inset-0">
        <video
          key={slide.video}
          src={slide.video}
          poster={slide.image}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060c18]/65 via-[#0a152a]/70 to-[#050a14]/85" />
      </div>

      {/* Left Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-4 z-20 rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white sm:left-8"
      >
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
        </svg>
      </button>

      {/* Center Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-12 py-20 text-center sm:px-16">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-gray-200 sm:text-sm">
          {slide.eyebrow}
        </p>

        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px]">
          {slide.prefix}
          <span className="text-[#22c55e]">{slide.highlight}</span>
          {slide.suffix}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-gray-200 sm:text-base">
          {slide.subtitle}
        </p>

        <div className="mt-9">
          <a
            href="#main-courses"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate(slide.ctaTarget)
              }
            }}
            className="inline-block rounded-xs bg-[#16a34a] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#15803d]"
          >
            {slide.ctaLabel}
          </a>
        </div>

        {/* Slide Dots */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.eyebrow}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? 'w-6 bg-[#22c55e]' : 'w-2 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-4 z-20 rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white sm:right-8"
      >
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6-6m6 6-6 6" />
        </svg>
      </button>
    </section>
  )
}
