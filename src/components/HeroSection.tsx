import { useState } from 'react'

interface Slide {
  eyebrow: string
  prefix: string
  highlight: string
  suffix: string
  subtitle: string
  ctaLabel: string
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
  },
  {
    eyebrow: 'MASTER THE MARKETS WITH CONFIDENCE,',
    prefix: 'Learn Proven Strategies For ',
    highlight: 'Smart Risk Control',
    suffix: ' Every Day.',
    subtitle:
      'Hands-on live trading floor mentorship designed for beginners and\nactive traders',
    ctaLabel: 'Explore Mentorship',
  },
  {
    eyebrow: 'BUILD YOUR FINANCIAL INDEPENDENCE,',
    prefix: 'Turn Market Knowledge Into ',
    highlight: 'Long-Term Growth',
    suffix: ' & Skill.',
    subtitle:
      'Structured price action, options, and portfolio training from\nindustry practitioners',
    ctaLabel: 'Get Free Resources',
  },
]

export function HeroSection() {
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
      className="relative flex min-h-[calc(100vh-110px)] items-center justify-center overflow-hidden bg-[#1e2024] text-white"
    >
      {/* Subtle Background Grid + Financial Chart Overlay */}
      <div className="pointer-events-none absolute inset-0">
        {/* Warm bottom-right ambient glow (coins/bokeh feel) */}
        <div className="absolute -bottom-24 right-0 h-[420px] w-[620px] rounded-full bg-amber-600/20 blur-3xl" />
        <div className="absolute bottom-10 right-36 h-48 w-48 rounded-full bg-yellow-500/15 blur-2xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-[#1f2126]/70 to-black/75" />

        {/* Faint grid lines */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />

        {/* SVG Trendline & Candlesticks */}
        <svg
          className="absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Vertical volume bars on right */}
          <rect x="1140" y="520" width="24" height="180" fill="white" fillOpacity="0.12" />
          <rect x="1180" y="450" width="24" height="250" fill="white" fillOpacity="0.16" />
          <rect x="1220" y="490" width="24" height="210" fill="white" fillOpacity="0.12" />
          <rect x="1260" y="410" width="24" height="290" fill="white" fillOpacity="0.18" />
          <rect x="1300" y="340" width="24" height="360" fill="white" fillOpacity="0.14" />
          <rect x="1340" y="380" width="24" height="320" fill="white" fillOpacity="0.2" />

          {/* Dashed zigzag trendline */}
          <polyline
            points="0,580 180,530 330,610 520,240 620,440 790,390 1100,150 1280,230 1440,120"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2.5"
            strokeDasharray="10 10"
          />

          {/* Secondary solid trendline */}
          <polyline
            points="120,640 390,480 610,560 880,290 1120,260 1440,80"
            stroke="rgba(224,163,38,0.28)"
            strokeWidth="2"
          />

          {/* Trendline nodes */}
          <circle cx="520" cy="240" r="6" fill="rgba(255,255,255,0.45)" />
          <circle cx="790" cy="390" r="6" fill="rgba(255,255,255,0.45)" />
          <circle cx="1100" cy="150" r="9" fill="rgba(255,255,255,0.5)" />
          <circle cx="880" cy="290" r="5" fill="rgba(224,163,38,0.55)" />
        </svg>
      </div>

      {/* Left Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-4 z-20 rounded-full p-2 text-white/45 transition hover:bg-white/10 hover:text-white sm:left-8"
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
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-gray-300 sm:text-sm">
          {slide.eyebrow}
        </p>

        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px]">
          {slide.prefix}
          <span className="text-[#e0a326]">{slide.highlight}</span>
          {slide.suffix}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-gray-300 sm:text-base">
          {slide.subtitle}
        </p>

        <div className="mt-9">
          <a
            href="#courses"
            className="inline-block rounded-xs bg-[#b28a3d] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#9c7732]"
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
                idx === activeIndex ? 'w-6 bg-[#e0a326]' : 'w-2 bg-white/30 hover:bg-white/50'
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
        className="absolute right-4 z-20 rounded-full p-2 text-white/45 transition hover:bg-white/10 hover:text-white sm:right-8"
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
