import { useEffect, useRef, useState } from 'react'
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
  pageOneHeading: string
  pageOneParagraphs: string[]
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
    pageOneHeading: 'Chapter 1: How NSE & BSE Work',
    pageOneParagraphs: [
      'Every stock trade in India happens through regulated exchanges — primarily the National Stock Exchange (NSE) and the Bombay Stock Exchange (BSE). When you buy a share, you become a part-owner of that company.',
      'To participate safely, you need three linked accounts: a Bank Account for funds, a Trading Account to place buy/sell orders, and a Demat Account where your shares are stored electronically.',
      'Before risking real capital, focus on understanding Market Orders vs Limit Orders, Stop-Loss placement, and why volume confirms price movement.',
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
    pageOneHeading: 'Chapter 1: Market Structure & Trend Identification',
    pageOneParagraphs: [
      'Price action is the purest form of market analysis because price reflects every buyer and seller decision in real time without indicator lag.',
      'An Uptrend is defined by Higher Highs (HH) and Higher Lows (HL), while a Downtrend forms Lower Highs (LH) and Lower Lows (LL). Always trade in the direction of the higher timeframe structure.',
      'Each candlestick tells a story of the battle between bulls and bears through its Open, High, Low, and Close — especially at key support and resistance levels.',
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
    pageOneHeading: 'Chapter 1: Calls, Puts & Strike Selection',
    pageOneParagraphs: [
      'Options give traders flexibility to profit in bullish, bearish, or sideways markets while keeping maximum risk strictly defined when structured properly.',
      'A Call Option (CE) gains value when the underlying index rises, whereas a Put Option (PE) gains value when the market falls. Choosing between ITM, ATM, and OTM strikes depends on your timeframe and volatility.',
      'Never buy far OTM options blindly on expiry day — understanding Theta (time decay) and Open Interest buildup is essential for consistent results.',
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
    pageOneHeading: 'Chapter 1: The 1%–2% Risk Per Trade Rule',
    pageOneParagraphs: [
      'Professional traders survive losing streaks not because they predict every move, but because they strictly limit how much capital they risk on any single trade.',
      'By risking no more than 1% to 2% of your trading capital per setup, even 5 consecutive stop-losses leave over 90% of your account intact and ready for the next high-probability opportunity.',
      'Consistency comes from following your pre-market plan, respecting every stop-loss without hesitation, and reviewing your daily trades objectively.',
    ],
  },
]

const WHATSAPP_NUMBER = '919342673669'

export function EbookPage() {
  const [selectedBook, setSelectedBook] = useState<EbookItem | null>(null)
  const [modalTab, setModalTab] = useState<'rotate360' | 'reader'>('rotate360')
  const [angleY, setAngleY] = useState(28)
  const [autoRotate, setAutoRotate] = useState(false)
  const [currentPage, setCurrentPage] = useState<1 | 2>(1)
  const dragStartX = useRef<number | null>(null)
  const dragStartAngle = useRef<number>(28)

  useEffect(() => {
    if (!selectedBook || modalTab !== 'rotate360' || !autoRotate) return
    const timer = window.setInterval(() => {
      setAngleY((prev) => (prev + 2) % 360)
    }, 30)
    return () => window.clearInterval(timer)
  }, [selectedBook, modalTab, autoRotate])

  const openBookModal = (book: EbookItem, tab: 'rotate360' | 'reader') => {
    setSelectedBook(book)
    setModalTab(tab)
    setAngleY(28)
    setAutoRotate(tab === 'rotate360')
    setCurrentPage(1)
  }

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
                <div
                  onClick={() => openBookModal(book, 'rotate360')}
                  className="group relative flex h-72 cursor-pointer items-center justify-center bg-white p-4"
                >
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-[#0f347a]/90 px-2.5 py-1 text-[10px] font-semibold text-white shadow-xs">
                    360° View
                  </span>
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

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openBookModal(book, 'rotate360')}
                      className="rounded-xs border border-[#0f347a] py-2.5 text-xs font-semibold text-[#0f347a] transition hover:bg-[#0f347a] hover:text-white"
                    >
                      360° View
                    </button>
                    <button
                      type="button"
                      onClick={() => openBookModal(book, 'reader')}
                      className="rounded-xs bg-[#16a34a] py-2.5 text-xs font-semibold text-white transition hover:bg-[#15803d]"
                    >
                      Read Page 1
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 360° Book & Page 1 Reader Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-slate-50 px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#16a34a]">
                  {selectedBook.category} • {selectedBook.pages}
                </p>
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedBook.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalTab('rotate360')}
                  className={`rounded-xs px-3.5 py-1.5 text-xs font-semibold transition ${
                    modalTab === 'rotate360'
                      ? 'bg-[#0f347a] text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  360° Book View
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalTab('reader')
                    setAutoRotate(false)
                  }}
                  className={`rounded-xs px-3.5 py-1.5 text-xs font-semibold transition ${
                    modalTab === 'reader'
                      ? 'bg-[#16a34a] text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  Open Page 1
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedBook(null)}
                  aria-label="Close modal"
                  className="ml-2 rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>

            {modalTab === 'rotate360' ? (
              /* 360° Interactive 3D Book Viewer */
              <div className="p-6 sm:p-8">
                <div
                  className="flex h-80 cursor-grab select-none items-center justify-center bg-white active:cursor-grabbing"
                  style={{ perspective: '1200px' }}
                  onMouseDown={(e) => {
                    setAutoRotate(false)
                    dragStartX.current = e.clientX
                    dragStartAngle.current = angleY
                  }}
                  onMouseMove={(e) => {
                    if (dragStartX.current === null) return
                    const delta = e.clientX - dragStartX.current
                    setAngleY((dragStartAngle.current + delta * 0.8 + 360) % 360)
                  }}
                  onMouseUp={() => {
                    dragStartX.current = null
                  }}
                  onMouseLeave={() => {
                    dragStartX.current = null
                  }}
                  onTouchStart={(e) => {
                    setAutoRotate(false)
                    dragStartX.current = e.touches[0].clientX
                    dragStartAngle.current = angleY
                  }}
                  onTouchMove={(e) => {
                    if (dragStartX.current === null) return
                    const delta = e.touches[0].clientX - dragStartX.current
                    setAngleY((dragStartAngle.current + delta * 0.8 + 360) % 360)
                  }}
                  onTouchEnd={() => {
                    dragStartX.current = null
                  }}
                >
                  {/* 3D Book Box (Front, Back, Spine, Pages) */}
                  <div
                    className="relative h-64 w-44 transition-transform duration-75"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateX(-8deg) rotateY(${angleY}deg)`,
                    }}
                  >
                    {/* Front Cover */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-r-sm bg-white shadow-xl"
                      style={{
                        transform: 'translateZ(16px)',
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <img
                        src={selectedBook.cover}
                        alt={selectedBook.title}
                        className="h-full w-full object-contain bg-white"
                        draggable={false}
                      />
                    </div>

                    {/* Back Cover */}
                    <div
                      className="absolute inset-0 flex flex-col justify-between rounded-l-sm bg-[#0a1324] p-4 text-white shadow-xl"
                      style={{
                        transform: 'rotateY(180deg) translateZ(16px)',
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                          Market Gain Academy
                        </p>
                        <h4 className="mt-2 text-xs font-bold leading-snug">
                          {selectedBook.title}
                        </h4>
                        <p className="mt-2 text-[10px] leading-relaxed text-gray-300">
                          {selectedBook.description}
                        </p>
                      </div>
                      <div className="border-t border-white/15 pt-2 text-[9px] text-gray-400">
                        {selectedBook.pages} • {selectedBook.price}
                      </div>
                    </div>

                    {/* Left Spine */}
                    <div
                      className="absolute inset-y-0 flex w-8 items-center justify-center bg-[#081020] text-white"
                      style={{
                        left: '-16px',
                        transform: 'rotateY(-90deg)',
                      }}
                    >
                      <span className="-rotate-90 whitespace-nowrap text-[9px] font-bold tracking-wider text-emerald-300">
                        {selectedBook.title}
                      </span>
                    </div>

                    {/* Right Paper Page Edges */}
                    <div
                      className="absolute inset-y-1 w-8 border-y border-stone-300 bg-gradient-to-r from-[#f8f5ee] via-[#e7dfd0] to-[#f8f5ee]"
                      style={{
                        right: '-16px',
                        transform: 'rotateY(90deg)',
                      }}
                    />
                  </div>
                </div>

                {/* 360° Controls */}
                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-1 items-center gap-3">
                    <span className="text-xs font-semibold text-gray-600">
                      Rotate 360°:
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={360}
                      value={Math.round(angleY)}
                      onChange={(e) => {
                        setAutoRotate(false)
                        setAngleY(Number(e.target.value))
                      }}
                      className="w-full max-w-xs accent-[#0f347a]"
                    />
                    <span className="w-10 text-xs font-semibold text-gray-700">
                      {Math.round(angleY)}°
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAutoRotate((prev) => !prev)}
                      className="rounded-xs border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                      {autoRotate ? 'Pause Spin' : 'Auto 360° Spin'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModalTab('reader')
                        setAutoRotate(false)
                        setCurrentPage(1)
                      }}
                      className="rounded-xs bg-[#16a34a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#15803d]"
                    >
                      Open 1st Page →
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Page 1 Open / Next Page Locked Reader */
              <div className="p-6 sm:p-8">
                {currentPage === 1 ? (
                  <div className="rounded-md border border-amber-200/80 bg-[#fffdf8] p-6 shadow-inner sm:p-8">
                    <div className="flex items-center justify-between border-b border-amber-200/70 pb-3 text-xs text-gray-500">
                      <span className="font-semibold text-[#0f347a]">
                        {selectedBook.title}
                      </span>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 font-semibold text-[#16a34a]">
                        Page 1 (Free Preview)
                      </span>
                    </div>

                    <h4 className="mt-5 text-xl font-semibold text-gray-900">
                      {selectedBook.pageOneHeading}
                    </h4>

                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-gray-700">
                      {selectedBook.pageOneParagraphs.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-amber-200/70 pt-4">
                      <span className="text-xs text-gray-500">
                        Page 1 of {selectedBook.pages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCurrentPage(2)}
                        className="rounded-xs bg-[#0f347a] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#154296]"
                      >
                        Next Page (Page 2) →
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Locked Page 2+ Screen */
                  <div className="relative overflow-hidden rounded-md border border-gray-200 bg-slate-50 p-6 sm:p-8">
                    {/* Blurred Locked Preview Text Behind */}
                    <div
                      className="pointer-events-none select-none space-y-3 opacity-35 blur-[4px]"
                      aria-hidden="true"
                    >
                      <h4 className="text-lg font-semibold text-gray-900">
                        {selectedBook.chapters[1]}
                      </h4>
                      <p className="text-sm text-gray-700">
                        In this chapter, you will learn institutional entry zones,
                        risk-reward calculation formulas, and practical step-by-step
                        examples from live Indian market sessions.
                      </p>
                      <p className="text-sm text-gray-700">
                        Understanding volume confirmation and stop-loss placement
                        protects your trading capital during volatile sessions.
                      </p>
                    </div>

                    {/* Lock Overlay Card */}
                    <div className="relative z-10 mx-auto -mt-20 max-w-md rounded-lg border border-gray-200 bg-white p-6 text-center shadow-lg">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                        <svg
                          className="h-6 w-6"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <rect x="5" y="11" width="14" height="10" rx="2" />
                          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                      </div>

                      <h4 className="mt-3 text-base font-semibold text-gray-900">
                        Page 2 &amp; Full E-Book Locked
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                        You&apos;ve finished the free 1st page preview. Unlock all{' '}
                        {selectedBook.pages} ({selectedBook.price}) to read the
                        remaining chapters.
                      </p>

                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setCurrentPage(1)}
                          className="rounded-xs border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
                        >
                          ← Back to Page 1
                        </button>
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                            `Hi Market Gain Academy, I would like to unlock the full E-Book: ${selectedBook.title} (${selectedBook.price}).`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xs bg-[#25D366] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1ebe5d]"
                        >
                          Unlock Full Book on WhatsApp →
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
