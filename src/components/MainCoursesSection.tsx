import { useState } from 'react'
import coursePriceAction from '../assets/course-price-action.jpg'
import courseOptions from '../assets/course-options.jpg'
import courseAdvanced from '../assets/course-advanced.jpg'

interface CourseItem {
  id: string
  title: string
  subtitle: string
  image: string
  imagePosition?: string
  fee?: string
  seatBooking?: string
  duration?: string
  highlights?: string[]
  benefits?: string[]
}

const MAIN_COURSES: CourseItem[] = [
  {
    id: 'price-action',
    title: 'Price Action Trading',
    subtitle: 'For Intraday and Positional Trading',
    image: coursePriceAction,
    fee: '₹15,000/-',
    seatBooking: '₹1,000/-',
    duration: '4 Weeks Theory | 4 Weeks Practicals',
    highlights: [
      'Stock Market Basics',
      'Commodity Market Basics',
      'Intraday & Delivery',
      'Market Analysis',
      'Fundamental Analysis',
      'Technical Analysis',
      'Option Trading',
      'Mutual Funds',
      'Global Market',
    ],
    benefits: [
      'REITS Webinar',
      'ETF Webinar',
      'Mutual Funds',
      'Free Demat Account',
      'Lifetime Free Tips',
    ],
  },
  {
    id: 'options-strategist',
    title: 'Options Strategist',
    subtitle: 'For Professional Option Analyst',
    image: courseOptions,
    fee: '₹15,000/-',
    seatBooking: '₹1,000/-',
    duration: '4 Weeks Theory | 4 Weeks Practicals',
    highlights: [
      'Option Chain & Open Interest Analysis',
      'Greeks & Volatility Strategies',
      'Hedging & Spread Setups',
      'Intraday & Expiry Day Execution',
      'Risk & Capital Management',
    ],
    benefits: [
      'Live Interactive Sessions',
      'Real Market Examples',
      'Step-by-Step Learning',
      'Suitable for Beginners & Experienced Traders',
    ],
  },
  {
    id: 'advanced-trading',
    title: 'Advanced Trading',
    subtitle: 'For Professional Aggressive Trader',
    image: courseAdvanced,
    fee: '₹15,000/-',
    seatBooking: '₹1,000/-',
    duration: '4 Weeks Theory | 4 Weeks Practicals',
    highlights: [
      'Institutional Order Flow & Liquidity',
      'Multi-Timeframe Price Action',
      'High-Probability Swing & Scalping',
      'Live Trading Floor Mentorship',
      'Trading Psychology & Discipline',
    ],
    benefits: [
      'Practical Market Training Included',
      'Real Market Examples',
      'Live Interactive Sessions',
      'Lifetime Free Tips',
    ],
  },
]

export function MainCoursesSection() {
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null)

  return (
    <section id="main-courses" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-gray-500 sm:text-sm">
            Courses After Completing Price Action
          </p>
          <h2 className="mt-2 text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
            Main Courses
          </h2>
        </div>

        {/* 3-Column Course Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {MAIN_COURSES.map((course) => (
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
              <p className="mt-1.5 text-sm text-gray-500">{course.subtitle}</p>

              <button
                type="button"
                onClick={() => setSelectedCourse(course)}
                className="mt-5 rounded-xs bg-[#16a34a] px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#15803d]"
              >
                Start Course
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-[#08152e] p-6 text-white shadow-2xl"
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

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="overflow-hidden rounded-md border border-white/10 bg-slate-900">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="space-y-5">
                {selectedCourse.highlights && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Course Highlights
                    </h4>
                    <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-sm text-gray-200">
                      {selectedCourse.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedCourse.benefits && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Special Benefits Included
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedCourse.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-200"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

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
        </div>
      )}
    </section>
  )
}
