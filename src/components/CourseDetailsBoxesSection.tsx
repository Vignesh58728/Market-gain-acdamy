import coursePriceAction from '../assets/course-price-action.jpg'
import courseOptions from '../assets/course-options.jpg'
import courseAdvanced from '../assets/course-advanced.jpg'
import aboutPhoto from '../assets/about-photo.jpg'

interface HighlightItem {
  title: string
  subtitle: string
  image: string
  position?: string
}

interface BenefitItem {
  title: string
  tag: string
  image: string
  position?: string
}

const COURSE_HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'Stock Market Basics',
    subtitle: 'Foundations & Equity',
    image: coursePriceAction,
    position: 'object-center',
  },
  {
    title: 'Commodity Market Basics',
    subtitle: 'Gold, Silver & Crude',
    image: courseOptions,
    position: 'object-left',
  },
  {
    title: 'Intraday & Delivery',
    subtitle: 'Same-Day & Swing',
    image: courseAdvanced,
    position: 'object-right',
  },
  {
    title: 'Market Analysis',
    subtitle: 'Trend & Momentum',
    image: coursePriceAction,
    position: 'object-right',
  },
  {
    title: 'Fundamental Analysis',
    subtitle: 'Balance Sheets & Value',
    image: aboutPhoto,
    position: 'object-top',
  },
  {
    title: 'Technical Analysis',
    subtitle: 'Candlesticks & Patterns',
    image: courseOptions,
    position: 'object-center',
  },
  {
    title: 'Option Trading',
    subtitle: 'Calls, Puts & Hedging',
    image: courseOptions,
    position: 'object-right',
  },
  {
    title: 'Mutual Funds',
    subtitle: 'SIP & Wealth Building',
    image: courseAdvanced,
    position: 'object-left',
  },
  {
    title: 'Global Market',
    subtitle: 'US, Forex & Indices',
    image: courseAdvanced,
    position: 'object-center',
  },
]

const SPECIAL_BENEFITS: BenefitItem[] = [
  {
    title: 'REITS Webinar',
    tag: 'Live Session',
    image: courseAdvanced,
    position: 'object-center',
  },
  {
    title: 'ETF Webinar',
    tag: 'Guided Training',
    image: courseOptions,
    position: 'object-center',
  },
  {
    title: 'Mutual Funds',
    tag: 'Portfolio Insights',
    image: aboutPhoto,
    position: 'object-top',
  },
  {
    title: 'Free Demat Account',
    tag: 'Zero Opening Fee',
    image: coursePriceAction,
    position: 'object-left',
  },
  {
    title: 'Lifetime Free Tips',
    tag: 'Ongoing Support',
    image: coursePriceAction,
    position: 'object-center',
  },
]

export function CourseDetailsBoxesSection() {
  return (
    <section className="overflow-hidden bg-slate-50 py-16 sm:py-24">
      <div className="space-y-14">
        {/* Course Highlights Marquee (Full Desktop Width, Right to Left) */}
        <div>
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#16a34a]">
              Learn • Trade • Grow
            </p>
            <h2 className="mt-2 text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
              Course Highlights
            </h2>
          </div>

          <div className="marquee-wrapper relative mt-10 w-full overflow-hidden">
            <div className="animate-marquee-rtl gap-5 px-4 py-2">
              {[...COURSE_HIGHLIGHTS, ...COURSE_HIGHLIGHTS].map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="group w-64 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#16a34a]/60 hover:shadow-md sm:w-72"
                >
                  <div className="aspect-video w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${
                        item.position ?? 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-gray-500">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Special Benefits Included Marquee (Full Desktop Width, Right to Left) */}
        <div>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h3 className="text-center text-2xl font-normal tracking-tight text-gray-900 sm:text-3xl">
              Special Benefits Included
            </h3>
          </div>

          <div className="marquee-wrapper relative mt-8 w-full overflow-hidden">
            <div className="animate-marquee-rtl-slow gap-5 px-4 py-2">
              {[...SPECIAL_BENEFITS, ...SPECIAL_BENEFITS].map((benefit, idx) => (
                <div
                  key={`${benefit.title}-${idx}`}
                  className="group w-56 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white text-center shadow-xs transition hover:-translate-y-0.5 hover:border-[#16a34a]/60 hover:shadow-md sm:w-64"
                >
                  <div className="aspect-video w-full overflow-hidden bg-slate-900">
                    <img
                      src={benefit.image}
                      alt={benefit.title}
                      className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${
                        benefit.position ?? 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {benefit.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{benefit.tag}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
