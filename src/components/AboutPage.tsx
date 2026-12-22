import aboutLogo from '../assets/about-logo.jpg'

const TEAM_SLOTS = [1, 2, 3, 4]

const SERVICES_ITEMS = [
  {
    label: '10000+ Satisfied\nStudents',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
      </svg>
    ),
  },
  {
    label: 'Basic to Advanced\nLevel Courses',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4M7 12l3-3 3 2 4-4" />
      </svg>
    ),
  },
  {
    label: 'Online & Offline Classes',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <circle cx="12" cy="10" r="2.5" />
        <path d="M8.5 16.5c.8-1.5 2.1-2.2 3.5-2.2s2.7.7 3.5 2.2" />
      </svg>
    ),
  },
  {
    label: 'NCCMP (NSE) Certified\nCourse',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
        <path d="m12 2 2.4 2.6 3.5-.4.8 3.4 3.1 1.7-1.1 3.3 1.8 3-2.6 2.3.1 3.5-3.4.5-2 2.9-3.2-1.4-3.2 1.4-2-2.9-3.4-.5.1-3.5L1.5 15l1.8-3-1.1-3.3 3.1-1.7.8-3.4 3.5.4L12 2Z" />
      </svg>
    ),
  },
]

export function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. About Hero Banner */}
      <section className="relative overflow-hidden bg-[#0a1324] py-20 text-center text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-20 right-0 h-80 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060c18]/70 via-[#0a152a]/75 to-[#050a14]/90" />
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-300 sm:text-sm">
            Learn Trading From Experts
          </p>
          <h1 className="mt-3 text-3xl font-medium leading-snug tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Take the Next Step to
            <br />
            Investing &amp; Trading with Confidence
          </h1>
        </div>
      </section>

      {/* 2. About Market Gain Academy (No Person Photo / Details) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          {/* Market Gain Academy 10+ Years Badge Box */}
          <div className="flex min-h-[380px] w-full flex-col items-center justify-center rounded-md border border-slate-200 bg-white p-10 text-center shadow-lg sm:min-h-[460px]">
            <img
              src={aboutLogo}
              alt="Market Gain Academy"
              className="h-64 w-64 rounded-full object-cover shadow-md sm:h-72 sm:w-72"
            />
            <div className="mt-8 rounded-full bg-gradient-to-r from-[#0f347a] to-[#16a34a] px-7 py-3 text-white shadow-md">
              <p className="text-base font-bold tracking-wider sm:text-lg">
                10+ YEARS OF MARKET EXCELLENCE
              </p>
            </div>
            <p className="mt-4 text-sm font-medium text-gray-500">
              Trusted Stock Market Training &amp; Live Mentorship
            </p>
          </div>

          {/* About Description */}
          <div className="space-y-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-gray-500">
                ABOUT
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
                Market Gain Academy
              </h2>
            </div>

            <p className="text-sm font-medium leading-relaxed text-gray-500 sm:text-[15px]">
              Welcome to{' '}
              <strong className="font-semibold text-gray-700">
                Market Gain Academy
              </strong>{' '}
              — more than just a name, it&apos;s a promise of excellence in
              online trading and education. Market Gain Academy was created to
              empower traders and investors with knowledge, tools, and reliable
              service.
            </p>

            <p className="text-sm font-medium leading-relaxed text-gray-500 sm:text-[15px]">
              With a strong focus on online trading and education, Market Gain
              Academy is committed to guiding individuals at every step of their
              financial journey—equipping them with the skills and confidence to
              make informed investment decisions in today&apos;s dynamic market.
            </p>

            <p className="text-sm font-medium leading-relaxed text-gray-500 sm:text-[15px]">
              Market Gain Academy brings 10+ years of trusted experience,
              covering everything from novice education to advanced trading
              strategies—backed by professional research, seamless technology,
              and personalized service. Let us be your partner in navigating the
              markets.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Expert Team (Empty Placeholders - No Photos / Details) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-gray-500">
            MEET
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
            Our Expert Team
          </h2>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.24em] text-gray-500">
            MANAGEMENT
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_SLOTS.map((slot) => (
              <div
                key={slot}
                className="flex flex-col items-center rounded-sm bg-gray-100 px-6 py-10"
              >
                <div className="h-44 w-44 rounded-full bg-slate-200 ring-8 ring-[#16a34a]/80" />
                <div className="mt-6 h-4 w-32 rounded bg-gray-200" />
                <div className="mt-2 h-3 w-24 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vision, Mission & Core Values Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#0a162e] px-6 py-16 text-white sm:px-12 lg:px-16 lg:py-24">
          <div className="mx-auto max-w-lg space-y-8">
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Our Vision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                To Help People make Educated Trading Decisions
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Our Mission
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                To Offer World-Class Trade Market Education and to Bring Success
                to Traders
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Core Values
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Built on the vision that strives to build a better financial
                future for all, we commit to our core values of Transparency,
                Reliability, Integrity and Professionalism.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                Market Gain Academy takes the guesswork out of trading. We make
                it easy to get access to trading knowledge along with structured
                strategies, practical education, support, and guidance.
              </p>
            </div>
          </div>
        </div>

        <div className="min-h-[340px] bg-gradient-to-br from-[#0c2148] to-[#0f4f38] lg:min-h-[520px]" />
      </section>

      {/* 5. Why Choose Market Gain Academy? */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-gray-500">
            SERVICES
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
            Why Choose Market Gain Academy?
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#0f347a] text-emerald-400 shadow-md">
                  {item.icon}
                </div>
                <p className="mt-5 whitespace-pre-line text-base font-medium leading-snug text-gray-800">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
