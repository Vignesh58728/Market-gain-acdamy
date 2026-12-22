import { useState } from 'react'
import logo from '../assets/logo.jpg'

const COURSE_ITEMS: { label: string; page: PageKey }[] = [
  { label: 'Beginner Stock Market', page: 'beginner-stock' },
  { label: 'Price Action & Technical Analysis', page: 'price-action' },
  { label: 'Options & Derivatives Mastery', page: 'options-mastery' },
  { label: 'Live Mentorship Program', page: 'live-mentorship' },
]

const NAV_LINKS = [
  { label: 'Home', href: '#home', page: 'home' as const },
  { label: 'About Us', href: '#about', page: 'about' as const },
  { label: 'Courses', href: '#courses', page: 'courses' as const, hasDropdown: true },
  { label: 'Free Trading Resources', href: '#resources', page: 'resources' as const },
  { label: 'Sensex & Nifty', href: '#market', page: 'market' as const },
  { label: 'Ebook', href: '#ebook', page: 'ebook' as const },
  { label: 'Trading floor', href: '#trading-floor', page: 'trading-floor' as const },
  { label: 'Gallery', href: '#gallery', page: 'gallery' as const },
  { label: 'Testimonials', href: '#testimonials', page: 'testimonials' as const },
]

type PageKey =
  | 'home'
  | 'about'
  | 'courses'
  | 'beginner-stock'
  | 'price-action'
  | 'options-mastery'
  | 'live-mentorship'
  | 'resources'
  | 'market'
  | 'ebook'
  | 'trading-floor'
  | 'gallery'
  | 'testimonials'
  | 'contact'

interface NavbarProps {
  activePage: PageKey
  onNavigate: (page: PageKey) => void
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [coursesOpen, setCoursesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-gray-100 bg-white shadow-xs">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => onNavigate('home')}
          className="flex shrink-0 items-center"
        >
          <img
            src={logo}
            alt="Market Gain Academy"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {NAV_LINKS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setCoursesOpen(true)}
                onMouseLeave={() => setCoursesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('courses')
                    setCoursesOpen((prev) => !prev)
                  }}
                  className={`flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors hover:text-[#16a34a] xl:text-[15px] ${
                    activePage === 'courses' ||
                    activePage === 'beginner-stock' ||
                    activePage === 'price-action' ||
                    activePage === 'options-mastery' ||
                    activePage === 'live-mentorship'
                      ? 'text-[#16a34a]'
                      : 'text-gray-800'
                  }`}
                >
                  <span>{item.label}</span>
                  <svg
                    className={`h-3.5 w-3.5 transition-transform ${
                      coursesOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {coursesOpen && (
                  <div className="absolute left-0 top-full w-60 pt-2">
                    <div className="rounded-md border border-gray-100 bg-white py-2 shadow-lg">
                      {COURSE_ITEMS.map((course) => (
                        <a
                          key={course.label}
                          href="#courses"
                          onClick={(e) => {
                            e.preventDefault()
                            onNavigate(course.page)
                            setCoursesOpen(false)
                          }}
                          className="block px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-emerald-50 hover:text-[#16a34a]"
                        >
                          {course.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (item.page) {
                    e.preventDefault()
                    onNavigate(item.page)
                  } else if (activePage !== 'home') {
                    onNavigate('home')
                  }
                }}
                className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-[#16a34a] xl:text-[15px] ${
                  item.page === activePage ? 'text-[#16a34a]' : 'text-gray-800'
                }`}
              >
                {item.label}
              </a>
            ),
          )}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('contact')
            }}
            className={`ml-1 shrink-0 whitespace-nowrap rounded-xs border border-[#0f347a] px-5 py-2 text-sm font-semibold transition-colors xl:text-[15px] ${
              activePage === 'contact'
                ? 'bg-[#0f347a] text-white'
                : 'text-[#0f347a] hover:bg-[#0f347a] hover:text-white'
            }`}
          >
            Contact Us
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-md p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (item.page) {
                    e.preventDefault()
                    onNavigate(item.page)
                  } else if (activePage !== 'home') {
                    onNavigate('home')
                  }
                  setMobileOpen(false)
                }}
                className={`text-base font-medium ${
                  item.page === activePage ? 'text-[#16a34a]' : 'text-gray-800'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('contact')
                setMobileOpen(false)
              }}
              className="mt-2 inline-block w-fit rounded-xs border border-[#0f347a] px-5 py-2 text-base font-semibold text-[#0f347a]"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
