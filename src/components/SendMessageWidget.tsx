import { useState, type FormEvent } from 'react'

export function SendMessageWidget() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="fixed bottom-0 right-4 z-40 sm:right-6">
      {open && (
        <div className="mb-2 w-72 rounded-t-lg border border-gray-200 bg-white p-4 shadow-2xl sm:w-80">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <h2 className="text-sm font-semibold text-gray-900">
              Send us a message
            </h2>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setSubmitted(false)
              }}
              aria-label="Close message box"
              className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          {submitted ? (
            <div className="py-6 text-center text-sm text-gray-600">
              <p className="font-semibold text-emerald-700">Message sent!</p>
              <p className="mt-1 text-xs text-gray-500">
                Our Market Gain Academy team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
              <input
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded border border-gray-200 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
              />
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded border border-gray-200 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
              />
              <textarea
                rows={3}
                required
                placeholder="How can we help you?"
                className="w-full resize-none rounded border border-gray-200 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
              />
              <button
                type="submit"
                className="w-full rounded bg-[#16a34a] py-2 text-xs font-semibold text-white transition hover:bg-[#15803d]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-t-md bg-[#0f347a] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#154296]"
      >
        Send message
      </button>
    </div>
  )
}
