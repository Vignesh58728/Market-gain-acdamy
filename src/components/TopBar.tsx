export function TopBar() {
  return (
    <div className="border-b border-gray-200 bg-white text-xs text-gray-600">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="mailto:info@mgacadamy.com"
          className="flex items-center gap-2 font-medium text-[#0f347a] transition-colors hover:text-[#16a34a]"
        >
          <svg
            className="h-5 w-5 text-[#16a34a]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <span>info@mgacadamy.com</span>
        </a>

        <div className="flex items-center gap-6">
          <button
            type="button"
            aria-label="Shopping cart"
            className="flex items-center gap-2 text-[#0f347a] transition-colors hover:text-[#16a34a]"
          >
            <div className="relative flex flex-col items-center">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 7h12l1 12H5L6 7Z" />
                <path d="M9 7V5a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="absolute -right-2.5 -top-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#16a34a] text-[10px] font-bold text-white">
                0
              </span>
            </div>
            <span className="text-xs font-semibold text-gray-700">$0.00</span>
          </button>

          <div className="hidden items-center gap-4 sm:flex">
            <a
              href="#youtube"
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
      </div>
    </div>
  )
}
