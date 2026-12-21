import { useState, type FormEvent } from 'react'

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [verified, setVerified] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!verified) return
    setSubmitted(true)
  }

  return (
    <div className="bg-white">
      {/* 1. Get in Touch / Contact Us Banner */}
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
            Get in Touch
          </p>
          <h1 className="mt-2.5 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Contact Us
          </h1>
        </div>
      </section>

      {/* 2. Head Office (Chennai) Map & Address */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          {/* Left: Embedded Google Map */}
          <div className="overflow-hidden rounded-sm border border-gray-200 shadow-sm">
            <iframe
              title="Market Gain Academy Head Office Chennai"
              src="https://maps.google.com/maps?q=No%20108,%20RM%20Towers,%20Chamiers%20Rd,%20Y%20Block,%20Teynampet,%20Chennai,%20Tamil%20Nadu%20600018&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-80 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right: Business Hours, Contact Info & Address */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-medium tracking-tight text-[#0f347a] sm:text-3xl">
                Business hours
              </h2>
              <div className="mt-2.5 space-y-1 text-base font-medium text-gray-600">
                <p>Mon-Fri 9:00AM - 5:00PM</p>
                <p>Sat-Sun 10:00AM - 6:00PM</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-medium tracking-tight text-[#0f347a] sm:text-3xl">
                Contact Info
              </h2>
              <div className="mt-3 space-y-2.5 text-base font-medium text-gray-600">
                <p className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-[#16a34a]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                  </svg>
                  <a href="tel:04443135757" className="hover:text-[#16a34a]">
                    044-43135757
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-[#16a34a]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                  </svg>
                  <a href="tel:04443203737" className="hover:text-[#16a34a]">
                    044-43203737
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-[#16a34a]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                  </svg>
                  <a href="tel:+919791062999" className="hover:text-[#16a34a]">
                    Personal : 9791062999
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-[#16a34a]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                  </svg>
                  <a href="tel:+919791040157" className="hover:text-[#16a34a]">
                    Service : 9791040157
                  </a>
                </p>
                <p className="pt-1">
                  <a
                    href="mailto:info@mgacadamy.com"
                    className="font-medium text-gray-700 hover:text-[#16a34a]"
                  >
                    info@mgacadamy.com
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-medium tracking-tight text-[#0f347a] sm:text-3xl">
                Address
              </h2>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-[#16a34a]">
                No 108, 2nd floor, RM Towers,
                <br />
                Chamiers Rd, Y Block, Teynampet, Chennai,
                <br />
                Tamil Nadu 600018
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Let's Get In Touch - How we can help you? */}
      <section className="border-t border-gray-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gray-500">
              LET&apos;S GET IN TOUCH
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
              How we can help you?
            </h2>
          </div>

          {submitted ? (
            <div className="mt-10 rounded-md border border-emerald-200 bg-emerald-50 p-10 text-center">
              <p className="text-base font-semibold text-[#16a34a]">
                Thank you for contacting Market Gain Academy!
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setVerified(false)
                }}
                className="mt-6 rounded-md bg-[#0f347a] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#154296]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 space-y-4">
              <input
                type="text"
                required
                placeholder="Your Name*"
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#0f347a]"
              />

              <input
                type="email"
                required
                placeholder="Email ID*"
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#0f347a]"
              />

              <input
                type="tel"
                required
                placeholder="Phone Number*"
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#0f347a]"
              />

              <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-start">
                <input
                  type="text"
                  required
                  placeholder="Enter your Location*"
                  className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#0f347a] sm:max-w-md"
                />

                <label className="flex w-fit cursor-pointer items-center gap-3 rounded-xs border border-gray-300 bg-gray-50 px-4 py-3 shadow-xs">
                  <input
                    type="checkbox"
                    checked={verified}
                    onChange={(e) => setVerified(e.target.checked)}
                    required
                    className="h-5 w-5 accent-[#16a34a]"
                  />
                  <span className="text-sm text-gray-700">
                    I&apos;m not a robot
                  </span>
                </label>

                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-[#16a34a] px-7 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#15803d] sm:ml-auto"
                >
                  Submit Now
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
