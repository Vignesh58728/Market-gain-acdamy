import { useState, type FormEvent } from 'react'
import {
  buildWhatsAppInquiryUrl,
  submitInquiry,
  type InquiryPayload,
} from '../utils/submitInquiry'

export function SendMessageWidget() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [lastInquiry, setLastInquiry] = useState<InquiryPayload | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return

    const formData = new FormData(e.currentTarget)
    const payload: InquiryPayload = {
      subject: 'Quick Message Widget - Market Gain Academy',
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      message: String(formData.get('message') || ''),
    }

    setSubmitting(true)
    setErrorMsg('')
    const result = await submitInquiry(payload)
    setSubmitting(false)
    setLastInquiry(payload)
    if (result.ok) {
      setSubmitted(true)
    } else {
      setErrorMsg(result.error || 'Unable to send message.')
    }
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
              {lastInquiry && (
                <a
                  href={buildWhatsAppInquiryUrl(lastInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block rounded bg-[#25D366] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1ebe5d]"
                >
                  Send via WhatsApp →
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded border border-gray-200 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your email"
                className="w-full rounded border border-gray-200 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
              />
              <textarea
                name="message"
                rows={3}
                required
                placeholder="How can we help you?"
                className="w-full resize-none rounded border border-gray-200 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#0f347a]"
              />
              {errorMsg && (
                <p className="text-[11px] text-red-600">{errorMsg}</p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded bg-[#16a34a] py-2 text-xs font-semibold text-white transition hover:bg-[#15803d] disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Message'}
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
