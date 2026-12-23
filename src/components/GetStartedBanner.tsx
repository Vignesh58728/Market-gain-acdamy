export function GetStartedBanner({ onGetStarted }: { onGetStarted?: () => void }) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-r from-[#071021] via-[#0c2148] to-[#0f4f38] py-20 text-white sm:py-24"
    >
      {/* Ambient Glow & Rising Chart Graphics */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-16 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute right-1/4 top-0 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl" />

        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Faint Candlestick Bars on Right */}
          <rect x="860" y="290" width="8" height="75" fill="#22c55e" fillOpacity="0.28" />
          <rect x="895" y="255" width="8" height="110" fill="#22c55e" fillOpacity="0.32" />
          <rect x="930" y="275" width="8" height="90" fill="#38bdf8" fillOpacity="0.22" />
          <rect x="965" y="220" width="8" height="145" fill="#22c55e" fillOpacity="0.35" />
          <rect x="1000" y="245" width="8" height="120" fill="#22c55e" fillOpacity="0.25" />
          <rect x="1035" y="190" width="8" height="175" fill="#22c55e" fillOpacity="0.4" />
          <rect x="1070" y="210" width="8" height="155" fill="#38bdf8" fillOpacity="0.28" />
          <rect x="1105" y="155" width="8" height="210" fill="#22c55e" fillOpacity="0.42" />
          <rect x="1140" y="175" width="8" height="190" fill="#22c55e" fillOpacity="0.3" />
          <rect x="1175" y="120" width="8" height="245" fill="#4ade80" fillOpacity="0.45" />
          <rect x="1210" y="140" width="8" height="225" fill="#22c55e" fillOpacity="0.35" />
          <rect x="1245" y="90" width="8" height="275" fill="#4ade80" fillOpacity="0.5" />

          {/* Glowing Upward Trend Curve */}
          <path
            d="M680 410 Q 980 370 1295 58"
            stroke="#4ade80"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="1295" cy="58" r="7" fill="#86efac" />
          <circle cx="1295" cy="58" r="15" fill="#4ade80" fillOpacity="0.25" />
        </svg>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-medium leading-snug tracking-tight text-white sm:text-4xl">
          Interested to Invest in the Stock
          <br />
          Market? But Don&apos;t Know Where to
          <br />
          Start?
        </h2>

        <div className="mt-8">
          <a
            href="#main-courses"
            onClick={(e) => {
              if (onGetStarted) {
                e.preventDefault()
                onGetStarted()
              }
            }}
            className="inline-flex items-center gap-2.5 bg-white px-8 py-3.5 text-sm font-semibold text-[#0c2148] shadow-md transition hover:bg-emerald-500 hover:text-white"
          >
            <span>Get Started</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
