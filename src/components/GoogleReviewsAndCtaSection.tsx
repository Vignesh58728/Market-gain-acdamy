import { useState, type FormEvent } from 'react'

export function GoogleReviewsAndCtaSection() {
  const [reviewOpen, setReviewOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Google Rating Section (0 Reviews) */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          {/* Google Wordmark */}
          <div
            className="text-4xl font-semibold tracking-tight sm:text-5xl"
            aria-label="Google"
          >
            <span className="text-[#4285F4]">G</span>
            <span className="text-[#EA4335]">o</span>
            <span className="text-[#FBBC05]">o</span>
            <span className="text-[#4285F4]">g</span>
            <span className="text-[#34A853]">l</span>
            <span className="text-[#EA4335]">e</span>
          </div>

          {/* 5 Empty/0 Rating Stars */}
          <div
            className="mt-3 flex items-center gap-1.5"
            aria-label="0 out of 5 stars"
          >
            {[0, 1, 2, 3, 4].map((star) => (
              <svg
                key={star}
                className="h-7 w-7 text-gray-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11.48 3.5a.56.56 0 0 1 1.04 0l2.12 5.11a.56.56 0 0 0 .48.35l5.52.44a.56.56 0 0 1 .32.99l-4.2 3.6a.56.56 0 0 0-.18.56l1.28 5.38a.56.56 0 0 1-.84.61l-4.72-2.88a.56.56 0 0 0-.59 0L6.99 20.5a.56.56 0 0 1-.84-.61l1.28-5.38a.56.56 0 0 0-.18-.56l-4.2-3.6a.56.56 0 0 1 .32-.99l5.52-.44a.56.56 0 0 0 .48-.35l2.11-5.11Z"
                />
              </svg>
            ))}
          </div>

          <p className="mt-2.5 text-2xl font-normal text-gray-800 sm:text-3xl">
            0 Reviews
          </p>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              setReviewOpen(true)
            }}
            className="mt-5 rounded-xs bg-[#16a34a] px-7 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#15803d]"
          >
            Write a Review
          </button>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="w-full bg-gradient-to-r from-[#0a162e] via-[#0f347a] to-[#16a34a] py-10 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-emerald-300">
              INTERESTED TO INVEST IN THE STOCK MARKET?
            </p>
            <h3 className="mt-1 text-xl font-normal text-white sm:text-2xl">
              But Don&apos;t Know Where to Start?
            </h3>
          </div>

          <a
            href="#main-courses"
            className="inline-block shrink-0 rounded-xs border border-white px-8 py-3 text-xs font-semibold text-white transition hover:bg-white hover:text-[#0f347a]"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* Write a Review Modal */}
      {reviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setReviewOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-lg bg-white p-6 text-gray-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-base font-semibold">Write a Review</h3>
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                aria-label="Close review modal"
                className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center">
                <p className="text-sm font-semibold text-[#16a34a]">
                  Thank you for your feedback!
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Your review has been submitted.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#0f347a]"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Share your experience with Market Gain Academy..."
                  className="w-full resize-none rounded border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#0f347a]"
                />
                <button
                  type="submit"
                  className="w-full rounded bg-[#0f347a] py-2.5 text-sm font-semibold text-white transition hover:bg-[#154296]"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
