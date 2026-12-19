import courseAdvanced from '../assets/course-advanced.jpg'
import coursePriceAction from '../assets/course-price-action.jpg'

const PILLARS = [
  {
    title: 'Learn',
    description:
      'Learn to trade with confidence by understanding how the market operates, money management techniques to minimize risk and maximize profit.',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-9 4.5v9c0 .7.6 1.2 1.3 1l6.7-1.7V10L4.3 9.2A1 1 0 0 0 3 10.2Zm18 0a1 1 0 0 0-1.3-1L13 10v8.8l6.7 1.7c.7.2 1.3-.3 1.3-1v-9Z" />
      </svg>
    ),
  },
  {
    title: 'Trade',
    description:
      'Trade the markets with a live account from our brokerage partners, under the guidance of our mentors.',
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 4v16h16" />
        <path d="M9 16v-5M13 16V8M17 16v-3" />
      </svg>
    ),
  },
  {
    title: 'Develop',
    description:
      'Develop your skills and implement your learnings with the help of our trading floor alongside our expert mentors.',
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 4v16h16" />
        <path d="m7 14 4-4 3 3 5-5" />
        <path d="M15 8h4v4" />
      </svg>
    ),
  },
]

const BENEFITS = [
  'The Trading Floor provides students with the opportunity to learn and trade in a highly professional environment using the best finance tools in the industry.',
  'Students can independently practice what they have learned in our courses within the Trading Floor and see the results for themselves.',
  'Students can gain trading experience, enhance their exposure and expand their knowledge.',
  'Students can keep a track of their winning and losing trades and they can get immediate guidance from the mentors that will help to build confidence in them.',
]

export function TradingFloorPage() {
  return (
    <div className="bg-white">
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-[#0a1324] py-20 text-center text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-20 right-0 h-80 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060c18]/70 via-[#0a152a]/75 to-[#050a14]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-300 sm:text-sm">
            Trading Floor
          </p>
          <h1 className="mt-3 text-3xl font-normal leading-snug tracking-tight text-white sm:text-4xl lg:text-[42px]">
            An Opportunity to Practice
            <br />
            What You Have Learnt
          </h1>
        </div>
      </section>

      {/* 2. Exclusive Trading Floor For Our Students */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="space-y-5">
            <h2 className="text-3xl font-normal leading-snug tracking-tight text-gray-900 sm:text-4xl">
              Exclusive Trading Floor For Our Students
            </h2>

            <p className="text-sm leading-relaxed text-gray-500 sm:text-[15px]">
              We believe that the best formula for success is to not just teach
              our students the various trading concepts and strategies but also
              to show them how to implement those strategies in live market to
              get consistent profits. With this purpose in mind, we have
              launched exclusive trading floors in all our branches for the
              benefit of our students.
            </p>

            <p className="text-sm leading-relaxed text-gray-500 sm:text-[15px]">
              Our students can get access to Trading Floor which lets them trade
              the markets live alongside our mentors who can help our students
              develop their skills.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg shadow-xl">
            <img
              src={courseAdvanced}
              alt="Exclusive Trading Floor Classroom"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Join Our Course & Lifetime Access (Learn, Trade, Develop) */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
            Join Our Course and Get Lifetime Access to Our Trading Floor!!!
          </h2>
          <p className="mx-auto mt-3 max-w-4xl text-sm text-gray-500">
            Are you new to trading or you have been trading the market for some
            time but wanted to improve your profits, we offer courses for
            traders of any level. With our courses, you can
          </p>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {PILLARS.map((item) => (
              <div key={item.title} className="flex flex-col items-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#0f347a] text-emerald-400 shadow-md">
                  {item.icon}
                </div>
                <h3 className="mt-6 text-xl font-normal text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits of Our Trading Floor */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="overflow-hidden rounded-lg shadow-xl">
            <img
              src={coursePriceAction}
              alt="Benefits of Market Gain Academy Trading Floor"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="space-y-5">
            <h2 className="text-3xl font-normal leading-snug tracking-tight text-gray-900 sm:text-4xl">
              Benefits of Our Trading Floor
            </h2>

            <p className="text-sm leading-relaxed text-gray-500 sm:text-[15px]">
              Access to the Trading Room when studying at Market Gain Academy
              opens a wide range of benefits. Some of the benefits include, but
              are not limited to:
            </p>

            <ul className="space-y-4">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <svg
                    className="mt-1 h-4 w-4 shrink-0 text-[#16a34a]"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm leading-relaxed text-gray-500">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Bottom Dark CTA Strip */}
      <section className="w-full bg-[#0a1324] py-14 text-center text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-normal tracking-tight text-white sm:text-3xl">
            An Inside Look of Our Trading Floor in Chennai!!!
          </h2>
          <div className="mt-7">
            <a
              href="#trading-floor"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="inline-block rounded-xs bg-[#16a34a] px-8 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#15803d]"
            >
              Click Here
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
