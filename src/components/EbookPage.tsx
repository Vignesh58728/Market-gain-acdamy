import { useState } from 'react'
import ebook1 from '../assets/ebook-1.jpg'
import ebook2 from '../assets/ebook-2.jpg'
import ebook3 from '../assets/ebook-3.jpg'
import ebook4 from '../assets/ebook-4.jpg'

interface EbookItem {
  id: string
  cover: string
  category: string
  title: string
  pages: string
  price: string
  description: string
  chapters: string[]
}

const EBOOKS: EbookItem[] = [
  {
    id: 'basics',
    cover: ebook1,
    category: 'BEGINNER GUIDE',
    title: 'Stock Market Basics for Beginners',
    pages: '45 Pages',
    price: 'Free',
    description:
      'A step-by-step handbook explaining NSE/BSE, demat setup, order types, and how to read your first candlestick chart.',
    chapters: [
      'Chapter 1: How NSE & BSE Work',
      'Chapter 2: Demat, Trading Account & Order Types',
      'Chapter 3: Reading Your First Candlestick Chart',
      'Chapter 4: Common Beginner Mistakes to Avoid',
    ],
  },
  {
    id: 'price-action',
    cover: ebook2,
    category: 'TECHNICAL ANALYSIS',
    title: 'Price Action & Candlestick Mastery',
    pages: '82 Pages',
    price: '₹499',
    description:
      'Master support and resistance zones, trendlines, breakouts, and high-probability candlestick patterns without lagging indicators.',
    chapters: [
      'Chapter 1: Market Structure & Trend Identification',
      'Chapter 2: Key Support & Resistance Zones',
      'Chapter 3: High-Probability Candlestick Setups',
      'Chapter 4: Multi-Timeframe Breakout Checklist',
    ],
  },
  {
    id: 'options',
    cover: ebook3,
    category: 'OPTIONS TRADING',
    title: 'Options & Derivatives Playbook',
    pages: '96 Pages',
    price: '₹699',
    description:
      'Practical guide to Option Chain reading, Open Interest analysis, Option Greeks, and defined-risk spread strategies.',
    chapters: [
      'Chapter 1: Calls, Puts & Strike Selection',
      'Chapter 2: Decoding Option Chain & Open Interest',
      'Chapter 3: Practical Option Greeks (Delta, Theta, IV)',
      'Chapter 4: Defined-Risk Nifty & Bank Nifty Spreads',
    ],
  },
  {
    id: 'psychology',
    cover: ebook4,
    category: 'RISK MANAGEMENT',
    title: 'Intraday Risk & Trading Psychology',
    pages: '38 Pages',
    price: 'Free',
    description:
      'Learn position sizing, drawdown control, trade journaling, and the mindset habits needed for consistent market execution.',
    chapters: [
      'Chapter 1: The 1%–2% Risk Per Trade Rule',
      'Chapter 2: Stop-Loss Placement & Risk-Reward Ratios',
      'Chapter 3: Managing FOMO, Fear & Revenge Trading',
      'Chapter 4: Building a Daily Trading Journal',
    ],
  },
]

export function EbookPage() {
  const [selectedBook, setSelectedBook] = useState<EbookItem | null>(null)

  return (
    <div className="bg-white">
      {/* 1. E-Books Hero Banner */}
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
            Market Gain Academy
          </p>
          <h1 className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            E-Books
          </h1>
        </div>
      </section>

      {/* 2. Real Hardcover E-Book Cards */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EBOOKS.map((book) => (
              <div
                key={book.id}
                className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
              >
                {/* Real 3D Hardcover Book Image */}
                <div className="flex h-72 items-center justify-center bg-white p-4">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Book Details */}
                <div className="flex flex-1 flex-col justify-between border-t border-gray-100 p-5">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-gray-500">{book.pages}</span>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[#16a34a]">
                        {book.price}
                      </span>
                    </div>

                    <h2 className="mt-3 text-base font-semibold text-gray-900">
                      {book.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-gray-600">
                      {book.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedBook(book)}
                    className="mt-5 w-full rounded-xs bg-[#16a34a] py-2.5 text-xs font-semibold text-white transition hover:bg-[#15803d]"
                  >
                    Read Preview
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Preview Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-5">
              {/* Real Book Cover Preview */}
              <div className="flex items-center justify-center bg-slate-50 p-6 sm:col-span-2">
                <img
                  src={selectedBook.cover}
                  alt={selectedBook.title}
                  className="max-h-72 w-full object-contain"
                />
              </div>

              {/* Sample Contents */}
              <div className="flex flex-col justify-between p-6 sm:col-span-3">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#16a34a]">
                        {selectedBook.category}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-gray-900">
                        {selectedBook.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedBook(null)}
                      aria-label="Close preview"
                      className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    >
                      ✕
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {selectedBook.description}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Inside This E-Book
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {selectedBook.chapters.map((ch) => (
                        <li
                          key={ch}
                          className="flex items-center gap-2 text-xs text-gray-700"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-sm font-bold text-[#0f347a]">
                    {selectedBook.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedBook(null)}
                    className="rounded-xs bg-[#0f347a] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#154296]"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
