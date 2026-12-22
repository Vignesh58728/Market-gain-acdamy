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

interface FooterProps {
  onNavigate?: (page: PageKey) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (page: PageKey) => {
    if (onNavigate) {
      onNavigate(page)
    }
  }

  return (
    <footer className="w-full bg-black text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold tracking-wide text-white">
              MARKET GAIN <span className="text-[#22c55e]">ACADEMY</span>
            </h3>
            <p className="text-xs leading-relaxed text-gray-400">
              Empowering traders and investors with structured stock market
              education, live trading floor mentorship, and disciplined risk
              management.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href="https://www.youtube.com/@dharmasrirajeswaran"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-[#FF0000] transition-transform hover:scale-110"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                className="text-[#1877F2] transition-transform hover:scale-110"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5Z" />
                </svg>
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="text-[#1DA1F2] transition-transform hover:scale-110"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3 4.8a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.1a12.11 12.11 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19l-.01-.56A8.7 8.7 0 0 0 22.46 6Z" />
                </svg>
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="text-[#E4405F] transition-transform hover:scale-110"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => go('home')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('resources')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Free Trading Resources
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('market')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Sensex &amp; Nifty Live
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('ebook')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Ebook
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('trading-floor')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Trading Floor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('gallery')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('testimonials')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Testimonials
                </button>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Our Courses
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => go('beginner-stock')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Beginner Stock Market
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('price-action')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Price Action &amp; Technical Analysis
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('options-mastery')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Options &amp; Derivatives Mastery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('live-mentorship')}
                  className="transition-colors hover:text-[#22c55e]"
                >
                  Live Mentorship Program
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-gray-400">
              <li>
                No 108, 2nd floor, RM Towers, Chamiers Rd, Y Block, Teynampet,
                Chennai, Tamil Nadu 600018.
              </li>
              <li>
                <a
                  href="mailto:info@mgacadamy.com"
                  className="text-gray-300 transition-colors hover:text-[#22c55e]"
                >
                  info@mgacadamy.com
                </a>
              </li>
              <li>
                <a
                  href="tel:04443135757"
                  className="text-gray-300 transition-colors hover:text-[#22c55e]"
                >
                  044-43135757
                </a>{' '}
                /{' '}
                <a
                  href="tel:+919791062999"
                  className="text-gray-300 transition-colors hover:text-[#22c55e]"
                >
                  9791062999
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Market Gain Academy. All rights
            reserved.
          </p>
          <button
            type="button"
            onClick={() => go('contact')}
            className="text-gray-400 transition-colors hover:text-[#22c55e]"
          >
            Get in Touch →
          </button>
        </div>
      </div>
    </footer>
  )
}
