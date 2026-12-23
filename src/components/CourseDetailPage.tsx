import { useState, type FormEvent } from 'react'
import {
  buildWhatsAppInquiryUrl,
  submitInquiry,
  type InquiryPayload,
} from '../utils/submitInquiry'
import coursePriceAction from '../assets/course-price-action.jpg'
import courseOptions from '../assets/course-options.jpg'
import courseAdvanced from '../assets/course-advanced.jpg'
import logo from '../assets/logo.jpg'

export type CourseSlug =
  | 'beginner-stock'
  | 'price-action'
  | 'options-mastery'
  | 'live-mentorship'

interface TopicAccordion {
  title: string
  content: string
}

interface CourseData {
  title: string
  badgeTop: string
  badgeBottom: string
  price: string
  image: string
  intro: string
  whatIsTitle: string
  whatIsP1: string
  whatIsP2: string
  leftTopicsTitle: string
  leftTopics: string[]
  rightTopicsTitle: string
  rightTopics: TopicAccordion[]
}

const COURSES_DATA: Record<CourseSlug, CourseData> = {
  'beginner-stock': {
    title: 'Beginner Stock Market Course',
    badgeTop: 'Beginner',
    badgeBottom: 'Stock Market',
    price: '₹14,999.00',
    image: coursePriceAction,
    intro:
      'Starting your stock market journey with the right foundation makes all the difference. Instead of relying on random tips or guesswork, learn how equities, indices, and market orders actually work from day one.',
    whatIsTitle: 'What Is Stock Market Foundation Training?',
    whatIsP1:
      'Stock market foundation training helps newcomers understand how exchanges (NSE/BSE), demat accounts, equity delivery, and intraday orders function in real time. You learn to read basic charts and evaluate companies with clarity.',
    whatIsP2:
      'At Market Gain Academy, our beginner program simplifies complex financial jargon into step-by-step practical lessons so anyone—even with zero prior experience—can start investing and trading with confidence.',
    leftTopicsTitle: 'Core Foundations',
    leftTopics: [
      'Introduction to Financial Markets',
      'NSE & BSE Market Structure',
      'Demat & Trading Account Setup',
      'Order Types (Market, Limit, SL)',
      'Equity Delivery vs Intraday',
      'IPO & Mutual Funds Basics',
      'Reading Financial Websites',
      'Risk & Capital Management',
    ],
    rightTopicsTitle: 'Practical Modules',
    rightTopics: [
      {
        title: 'How Stock Prices Move',
        content:
          'Understand demand, supply, order matching, and institutional volume drivers behind daily stock movements.',
      },
      {
        title: 'Chart Reading & Timeframes',
        content:
          'Learn line charts, candlestick basics, and how to choose the right timeframe for investing vs short-term trading.',
      },
      {
        title: 'Portfolio Building & SIP',
        content:
          'Structure long-term wealth portfolios using diversified equities, ETFs, and disciplined capital allocation.',
      },
      {
        title: 'Risk Control Rules',
        content:
          'Protect your capital with position sizing, stop-loss placement, and emotional discipline.',
      },
    ],
  },
  'price-action': {
    title: 'Price Action Trading Course',
    badgeTop: 'Price Action',
    badgeBottom: 'Trading Course',
    price: '₹13,750.00',
    image: coursePriceAction,
    intro:
      'There is always a huge opportunity to make money from trading. However, success comes to only those people who work smart. Trading is not just about investing money and watching the charts, indicators or listening to trade advisors. It is about understanding raw price movement and executing with discipline.',
    whatIsTitle: 'What Is Price Action Trading?',
    whatIsP1:
      'The trading market depends on the movement of prices based on the action of buyers and sellers. Price action trading is a strategy where the traders take their buy and sell decisions based on raw price data instead of other 3rd-party indicators or news. This is a wise strategy that helps traders to make consistent gains from the trade market.',
    whatIsP2:
      'However, there is uncertainty on the price movements and the same strategy cannot work across all market conditions. Thus, you can take the price action trading course from Market Gain Academy to learn about the strategy and apply it in your trading.',
    leftTopicsTitle: 'Fundamental Analysis',
    leftTopics: [
      'Introduction to Financial Markets',
      'Equity',
      'Commodities',
      'Futures',
      'Options',
      'Websites',
      'Time Frames',
      'Line Charts',
      'Candlesticks',
      'Basics of Currency Markets',
      'Money Management',
    ],
    rightTopicsTitle: 'Technical Analysis',
    rightTopics: [
      {
        title: 'Trend Analysis',
        content:
          'People involved in stock market trading would have come across the quote, "Trend is your friend" many a times. But most retail traders have problems with identifying the market trends. Even if they identify the trends correctly, they cannot use them properly as they don\'t know the rules for trading using trend. We teach trend analysis with proper rules.',
      },
      {
        title: 'Trend Reversal',
        content:
          'Learn how to spot genuine trend exhaustion and structure shifts early using price action confirmation before entering counter-trend trades.',
      },
      {
        title: 'Impulse Waves and Corrective waves',
        content:
          'Differentiate between strong directional impulse moves and healthy pullbacks so you enter at optimal risk-to-reward zones.',
      },
      {
        title: 'Support and Resistance',
        content:
          'Mark high-probability horizontal zones, institutional demand/supply levels, and learn how to avoid common retail fakeouts.',
      },
      {
        title: 'Channel',
        content:
          'Draw ascending, descending, and parallel price channels to project swing targets and manage trailing stop-losses.',
      },
      {
        title: 'Double Top',
        content:
          'Identify bearish reversal double-top structures with neckline confirmation and volume validation.',
      },
      {
        title: 'Double Bottom',
        content:
          'Spot bullish double-bottom accumulation patterns to capture early upward reversals.',
      },
      {
        title: 'Box Breakout',
        content:
          'Trade tight consolidation ranges and box breakouts with clear entry triggers and stop-loss placement.',
      },
      {
        title: 'Fibonacci Retracement',
        content:
          'Use key Fibonacci retracement levels to time pullback entries in trending markets.',
      },
      {
        title: 'Fibonacci Extension',
        content:
          'Project realistic profit-booking targets beyond previous swing highs and lows.',
      },
      {
        title: 'Candlesticks',
        content:
          'Master high-accuracy candlestick patterns and multi-bar price rejection signals across multiple timeframes.',
      },
    ],
  },
  'options-mastery': {
    title: 'Options & Derivatives Mastery',
    badgeTop: 'Options',
    badgeBottom: 'Mastery Course',
    price: '₹16,500.00',
    image: courseOptions,
    intro:
      'Options trading gives you the flexibility to profit in trending, sideways, or volatile markets—when backed by structured risk control. Master option buying, selling, hedging, and Open Interest analysis.',
    whatIsTitle: 'What Is Options & Derivatives Mastery?',
    whatIsP1:
      'Derivatives allow traders to hedge portfolios or capture directional and non-directional index moves with defined risk. Without understanding Greeks, implied volatility, and strike selection, most retail traders struggle.',
    whatIsP2:
      'At Market Gain Academy, our Options & Derivatives Mastery course breaks down Option Chain reading, multi-leg spreads, and expiry-day execution with real market examples.',
    leftTopicsTitle: 'Options Fundamentals',
    leftTopics: [
      'Futures vs Options Contracts',
      'Calls, Puts & Strike Selection',
      'ITM, ATM & OTM Dynamics',
      'Option Chain & Open Interest',
      'Option Greeks (Delta, Theta, Vega)',
      'Implied Volatility (IV) Analysis',
      'Margin & Hedging Basics',
      'Expiry Day Risk Rules',
    ],
    rightTopicsTitle: 'Strategy Modules',
    rightTopics: [
      {
        title: 'Bullish & Bearish Spreads',
        content:
          'Build Bull Call Spreads, Bear Put Spreads, and debit/credit structures with predefined max loss and target.',
      },
      {
        title: 'Non-Directional Strategies',
        content:
          'Deploy Iron Condors, Straddles, and Strangles during range-bound market phases.',
      },
      {
        title: 'Open Interest & PCR Reading',
        content:
          'Track institutional writing zones, support/resistance shifts, and Put-Call Ratio signals live.',
      },
      {
        title: 'Adjustment & Risk Management',
        content:
          'Learn when to roll, hedge, or exit positions cleanly when market momentum shifts against your view.',
      },
    ],
  },
  'live-mentorship': {
    title: 'Live Mentorship Program',
    badgeTop: 'Live',
    badgeBottom: 'Mentorship',
    price: '₹21,000.00',
    image: courseAdvanced,
    intro:
      'Bridge the gap between theory and real-market execution. Trade alongside experienced mentors during live market hours, review every setup, and build consistent trading discipline.',
    whatIsTitle: 'What Is the Live Mentorship Program?',
    whatIsP1:
      'Knowing chart patterns on historical screenshots is very different from executing trades in live market volatility. Our Live Mentorship Program puts you directly in real-time market sessions with guided feedback.',
    whatIsP2:
      'With Market Gain Academy mentors, you practice pre-market planning, live trade selection, trade journaling, and post-market review until structured execution becomes second nature.',
    leftTopicsTitle: 'Mentorship Highlights',
    leftTopics: [
      'Pre-Market Preparation Routine',
      'Live Market Scanner & Watchlist',
      'Real-Time Entry & Exit Execution',
      'Intraday & Swing Trade Review',
      'Trading Psychology & Discipline',
      'Trade Journaling & Analytics',
      '1-on-1 Doubt Clarification',
      'Trading Floor Access',
    ],
    rightTopicsTitle: 'Program Structure',
    rightTopics: [
      {
        title: 'Pre-Market & Sector Selection',
        content:
          'Prepare high-probability watchlists before 9:15 AM using global cues, sector strength, and key daily levels.',
      },
      {
        title: 'Live Market Execution',
        content:
          'Observe how mentors filter setups, manage stop-losses, and scale positions during live NSE market hours.',
      },
      {
        title: 'Post-Market Trade Review',
        content:
          'Audit winning and losing trades daily to eliminate impulsive mistakes and refine your edge.',
      },
      {
        title: 'Mindset & Capital Preservation',
        content:
          'Develop the patience, drawdown control, and rule-based consistency required for long-term trading.',
      },
    ],
  },
}

const UNIQUE_FEATURES = [
  {
    title: 'No boring lectures –\nInteractive sessions',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 10v11M3 10h4v11H3zM7 10l4-6a2 2 0 0 1 3.6 1.2V9h4.2a2 2 0 0 1 2 2.3l-1.1 7.5A2 2 0 0 1 17.7 21H7" />
      </svg>
    ),
  },
  {
    title: 'Classes in English and\nTamil',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="11" height="9" rx="1.5" />
        <rect x="10" y="11" width="11" height="9" rx="1.5" />
      </svg>
    ),
  },
  {
    title: 'No impractical theories\nor approaches taught',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="12" width="4" height="8" />
        <rect x="10" y="8" width="4" height="12" />
        <rect x="16" y="4" width="4" height="16" />
      </svg>
    ),
  },
  {
    title: 'Strategies that enhance\nyour profits',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="6" width="12" height="12" rx="1.5" />
        <path d="M8 6V4h10v10h-2" />
        <path d="M4 10h12" />
      </svg>
    ),
  },
  {
    title: 'Extraordinary ways of\nanalyzing and\ninterpreting charts',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4v16h16" />
        <path d="M8 16v-4M12 16V9M16 16v-6" />
      </svg>
    ),
  },
  {
    title: 'Online Q&A sessions for\ndoubt clarifications',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4h5v5" />
        <path d="M20 4 11 13" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </svg>
    ),
  },
]

interface CourseDetailPageProps {
  courseSlug: CourseSlug
}

export function CourseDetailPage({ courseSlug }: CourseDetailPageProps) {
  const course = COURSES_DATA[courseSlug]
  const [openTopic, setOpenTopic] = useState<string>(
    course.rightTopics[0]?.title ?? '',
  )
  const [verified, setVerified] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [lastInquiry, setLastInquiry] = useState<InquiryPayload | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!verified || submitting) return

    const formData = new FormData(e.currentTarget)
    const payload: InquiryPayload = {
      subject: `Course Inquiry (${course.title}) - Market Gain Academy`,
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      location: String(formData.get('location') || ''),
      message: String(formData.get('message') || `Interested in ${course.title}`),
    }

    setSubmitting(true)
    setErrorMsg('')
    const result = await submitInquiry(payload)
    setSubmitting(false)
    setLastInquiry(payload)
    if (result.ok) {
      setSubmitted(true)
    } else {
      setErrorMsg(result.error || 'Submission failed.')
    }
  }

  return (
    <div className="bg-white">
      {/* 1. Hero Banner */}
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
            Learn Trading From Experts
          </p>
          <h1 className="mt-3 text-3xl font-medium leading-snug tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Take the Next Step to
            <br />
            Investing &amp; Trading with Confidence
          </h1>
        </div>
      </section>

      {/* 2. Two-Column Course Content + Sidebar */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Main Content (8 cols) */}
          <div className="space-y-12 lg:col-span-8">
            <div>
              <h2 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
                {course.title}
              </h2>

              <div className="mt-6 overflow-hidden rounded-md shadow-lg">
                <img
                  src={course.image}
                  alt={course.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-gray-500 sm:text-[15px]">
                {course.intro}
              </p>
            </div>

            {/* What Is ... */}
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-gray-900 sm:text-3xl">
                {course.whatIsTitle}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-[15px]">
                {course.whatIsP1}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-[15px]">
                {course.whatIsP2}
              </p>
            </div>

            {/* What Makes Our Course Unique? */}
            <div>
              <h3 className="text-2xl font-medium leading-snug tracking-tight text-gray-900 sm:text-3xl">
                What Makes Our {course.title} Unique?
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {UNIQUE_FEATURES.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col items-center justify-center rounded-md bg-gray-100 px-5 py-8 text-center"
                  >
                    <div className="mb-4 text-[#16a34a]">{item.icon}</div>
                    <p className="whitespace-pre-line text-sm font-medium leading-snug text-gray-800">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Topics covered in the course are: */}
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-gray-900 sm:text-3xl">
                Topics covered in the course are:
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
                {/* Left Topics */}
                <div>
                  <h4 className="text-xl font-medium text-gray-900">
                    {course.leftTopicsTitle}
                  </h4>
                  <ul className="mt-5 space-y-3">
                    {course.leftTopics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2.5">
                        <svg
                          className="h-4 w-4 shrink-0 text-[#16a34a]"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm text-gray-600">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Accordion Topics */}
                <div>
                  <h4 className="text-xl font-medium text-gray-900">
                    {course.rightTopicsTitle}
                  </h4>
                  <div className="mt-5 border border-gray-200">
                    {course.rightTopics.map((topic) => {
                      const isOpen = openTopic === topic.title
                      return (
                        <div
                          key={topic.title}
                          className="border-b border-gray-200 last:border-b-0"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenTopic(isOpen ? '' : topic.title)
                            }
                            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                          >
                            <span className="text-base font-bold text-[#0f347a]">
                              {isOpen ? '−' : '+'}
                            </span>
                            <span>{topic.title}</span>
                          </button>

                          {isOpen && (
                            <div className="border-t border-gray-100 bg-white px-5 py-4 text-xs leading-relaxed text-gray-500">
                              {topic.content}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar (4 cols) */}
          <aside className="space-y-8 lg:col-span-4">
            {/* Course Badge & Price Card */}
            <div className="rounded-xs bg-gray-100 p-6">
              <div className="mx-auto flex h-44 w-44 flex-col items-center justify-center rounded-full border-[6px] border-[#0f347a] bg-white p-4 text-center shadow-md ring-4 ring-[#16a34a]/30">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0f347a]">
                  {course.badgeTop}
                </span>
                <img
                  src={logo}
                  alt="Market Gain Academy"
                  className="my-2 h-14 w-auto object-contain"
                />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#16a34a]">
                  {course.badgeBottom}
                </span>
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-medium text-gray-800">
                  {course.title}
                </h3>
                <div className="mt-1 flex items-center gap-1 text-xs text-gray-300">
                  <span>★★★★★</span>
                  <span className="text-gray-500">(0)</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-gray-900">
                  {course.price}
                </p>
              </div>
            </div>

            {/* Quick Contact Sidebar Form */}
            <div className="rounded-xs bg-gray-100 p-6">
              <h3 className="text-2xl font-medium text-gray-900">
                Quick Contact
              </h3>

              {submitted ? (
                <div className="py-8 text-center">
                  <p className="text-sm font-semibold text-[#16a34a]">
                    Inquiry sent successfully!
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Our team will contact you shortly.
                  </p>
                  {lastInquiry && (
                    <a
                      href={buildWhatsAppInquiryUrl(lastInquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block rounded-md bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1ebe5d]"
                    >
                      Also Send via WhatsApp →
                    </a>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name*"
                    className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email ID*"
                    className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
                  />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Phone Number*"
                    className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
                  />
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="Enter your Location*"
                    className="w-full rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
                  />
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Message"
                    className="w-full resize-none rounded-md border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
                  />

                  <label className="flex cursor-pointer items-center gap-2.5 rounded-xs border border-gray-300 bg-white px-3.5 py-2.5">
                    <input
                      type="checkbox"
                      checked={verified}
                      onChange={(e) => setVerified(e.target.checked)}
                      required
                      className="h-4 w-4 accent-[#16a34a]"
                    />
                    <span className="text-xs text-gray-700">
                      I&apos;m not a robot
                    </span>
                  </label>

                  {errorMsg && (
                    <p className="text-[11px] text-red-600">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-md bg-[#16a34a] px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#15803d] disabled:opacity-60"
                  >
                    {submitting ? 'Sending...' : 'Submit Now'}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
