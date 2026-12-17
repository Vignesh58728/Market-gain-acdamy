import type { ReactNode } from 'react'

interface AudienceCard {
  title: string
  description: string
  icon: ReactNode
}

const AUDIENCE_CARDS: AudienceCard[] = [
  {
    title: 'Beginners In The Stock Market',
    description:
      'You are new to the stock market and you have never traded before but are interested in learning.',
    icon: (
      <svg
        className="h-12 w-12 text-[#16a34a]"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 10h16a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V13a3 3 0 0 1 1-2.2" />
        <path d="M14 17h8M14 22h8M14 27h6M14 32h10" />
        <ellipse cx="33" cy="15" rx="6" ry="2.5" />
        <path d="M27 15v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5" />
        <path d="M27 20v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5" />
        <path d="M27 25v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5" />
      </svg>
    ),
  },
  {
    title: 'Investors Looking At Getting Results',
    description:
      'You have tried your hands on trading and investing but you have not gotten the expected results.',
    icon: (
      <svg
        className="h-12 w-12 text-[#16a34a]"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 24h24v15H12z" />
        <path d="M12 24l-4-6h12l4 6M36 24l4-6H28l-4 6" />
        <path d="M24 24v15" />
        <circle cx="19" cy="13" r="4" />
        <circle cx="29" cy="11" r="4.5" />
        <path d="M19 11v4M29 8.5v5" />
      </svg>
    ),
  },
  {
    title: 'Job Seekers',
    description:
      'You are looking to start a career in the stock market or planning to become a stock trader.',
    icon: (
      <svg
        className="h-12 w-12 text-[#16a34a]"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="9" y="13" width="30" height="20" rx="2.5" />
        <path d="M21 13v-2a3 3 0 0 1 6 0v2" />
        <circle cx="18" cy="22" r="3.5" />
        <path d="M26 20h8M26 25h6" />
        <path d="M16 33l4 5 4-3 4 3 4-5" />
      </svg>
    ),
  },
]

export function CoursesAudienceSection() {
  return (
    <section id="courses" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-normal leading-snug tracking-tight text-gray-800 sm:text-4xl">
          Who Can Take Up Our Stock
          <br />
          Market Courses
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {AUDIENCE_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-center rounded-md border border-gray-100 bg-white px-7 py-10 text-center shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-[0_16px_45px_rgba(0,0,0,0.09)]"
            >
              <div className="mb-6 flex items-center justify-center">
                {card.icon}
              </div>
              <h3 className="text-[17px] font-semibold text-gray-900">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
