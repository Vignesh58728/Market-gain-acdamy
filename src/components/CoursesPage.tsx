import { useState } from 'react'
import coursePriceAction from '../assets/course-price-action.jpg'
import courseOptions from '../assets/course-options.jpg'
import courseAdvanced from '../assets/course-advanced.jpg'

interface CourseCard {
  id: string
  title: string
  subtitle: string
  image: string
  imagePosition?: string
  duration: string
  fee: string
  seatBooking: string
  highlights: string[]
}

const COURSES_LIST: CourseCard[] = [
  {
    id: 'price-action',
    title: 'Price Action Trading',
    subtitle: 'For Intraday and Positional Trading',
    image: coursePriceAction,
    imagePosition: 'object-center',
    duration: '4 Weeks Theory | 4 Weeks Practicals',
    fee: '₹15,000/-',
    seatBooking: '₹1,000/-',
    highlights: [
      'Stock Market Basics & Market Structure',
      'Support, Resistance & Trendlines',
      'Candlestick Patterns & Volume Analysis',
      'Intraday & Positional Entry/Exit Rules',
    ],
  },
  {
    id: 'options-strategist',
    title: 'Options Strategist',
    subtitle: 'For Professional Option Analyst',
    image: courseOptions,
    imagePosition: 'object-center',
    duration: '4 Weeks Theory | 4 Weeks Practicals',
    fee: '₹15,000/-',
    seatBooking: '₹1,000/-',
    highlights: [
      'Option Chain & Open Interest Analysis',
      'Option Greeks & Volatility Strategies',
      'Hedging & Multi-Leg Spread Setups',
      'Expiry Day & Risk Management',
    ],
  },
  {
    id: 'advanced-pattern',
    title: 'Advanced Pattern Trading',
    subtitle: 'For Professional Aggressive Trader',
    image: courseAdvanced,
    imagePosition: 'object-center',
    duration: '4 Weeks Theory | 4 Weeks Practicals',
    fee: '₹15,000/-',
    seatBooking: '₹1,000/-',
    highlights: [
      'Advanced Chart & Harmonic Patterns',
      'Institutional Order Flow & Liquidity',
      'Multi-Timeframe Aggressive Setups',
      'Live Trading Floor Mentorship',
    ],
  },
  {
    id: 'nccmp-nse',
    title: 'NCCMP(NSE) Course',
    subtitle: 'To Become A Certified Trader',
    image: courseAdvanced,
    imagePosition: 'object-left',
    duration: 'NSE Certified Capital Market Program',
    fee: '₹15,000/-',
    seatBooking: '₹1,000/-',
    highlights: [
      'NSE Capital Market Modules & Compliance',
      'Equity, Derivatives & Portfolio Concepts',
      'Fundamental & Technical Evaluation',
      'Certification Preparation & Practicals',
    ],
  },
]

export function CoursesPage() {
  const [selectedCourse, setSelectedCourse] = useState<CourseCard | null>(null)

  return (
    <div className="bg-white">
      {/* 1. Courses Hero Banner */}
      <section className="relative overflow-hidden bg-[#0a1324] py-20 text-center text-white sm:py-24">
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
            Market Gain Academy
          </p>
          <h1 className="mt-2.5 text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Courses
          </h1>
        </div>
      </section>

      {/* 2. Main Courses 4-Column Grid */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-gray-500 sm:text-sm">
              Courses After Completing Price Action
            </p>
            <h2 className="mt-2 text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
              Main Courses
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES_LIST.map((course) => (
              <div
                key={course.id}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-full overflow-hidden rounded-sm bg-slate-100 shadow-md">
                  <img
                    src={course.image}
                    alt={course.title}
                    className={`aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105 ${
                      course.imagePosition ?? 'object-center'
                    }`}
                  />
                </div>

                <h3 className="mt-5 text-lg font-medium text-gray-900">
                  {course.title}
                </h3>
                <p className="mt-1.5 min-h-[40px] text-sm text-gray-500">
                  {course.subtitle}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="mt-4 rounded-xs bg-[#16a34a] px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#15803d]"
                >
                  Start Course
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="w-full max-w-xl rounded-lg bg-[#08152e] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  {selectedCourse.duration}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  {selectedCourse.title}
                </h3>
                <p className="text-sm text-gray-300">{selectedCourse.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course modal"
                className="rounded p-1.5 text-gray-400 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Course Highlights
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-gray-200">
                  {selectedCourse.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-md border border-white/10 bg-white/5 p-3.5 text-center">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">
                    Course Fee
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-white">
                    {selectedCourse.fee}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">
                    Seat Booking
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-emerald-400">
                    {selectedCourse.seatBooking}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
