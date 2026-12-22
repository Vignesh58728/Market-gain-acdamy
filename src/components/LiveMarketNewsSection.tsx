import { useCallback, useEffect, useState } from 'react'
import {
  FALLBACK_INDICES,
  FALLBACK_MARKET_NEWS,
  fetchLiveIndices,
  fetchLiveMarketNews,
  type LiveIndexQuote,
  type MarketNewsItem,
} from '../utils/marketNews'
import hero1 from '../assets/hero-1.jpg'

function ExchangeLogo({ badge }: { badge: string }) {
  if (badge === 'BSE') {
    return (
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1877b9] shadow-xs"
        aria-label="BSE Logo"
      >
        <svg viewBox="0 0 64 32" className="h-7 w-12" fill="none">
          <text
            x="32"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="'Outfit', 'DM Sans', sans-serif"
            letterSpacing="1.2"
          >
            BSE
          </text>
        </svg>
      </div>
    )
  }

  return (
    <div
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white shadow-xs"
      aria-label="NSE Logo"
    >
      <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none">
        {/* Official-style NSE Dynamic Ribbon & Wordmark */}
        <path
          d="M12 31C10 21 16 11 26 9c4-.8 8.5.2 11 2.8-4.5-.8-9.5.4-13 3.6-4 3.6-5.5 9.2-4.2 14.6L12 31Z"
          fill="#E11D48"
        />
        <path
          d="M36 17c2 10-4 20-14 22-4 .8-8.5-.2-11-2.8 4.5.8 9.5-.4 13-3.6 4-3.6 5.5-9.2 4.2-14.6L36 17Z"
          fill="#F59E0B"
        />
        <text
          x="24"
          y="27"
          textAnchor="middle"
          fill="#0F347A"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.5"
        >
          NSE
        </text>
      </svg>
    </div>
  )
}

function IndexSparkline({
  values,
}: {
  values: number[]
  isPositive: boolean
}) {
  const width = 120
  const height = 38
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1

  const toY = (v: number) =>
    height - ((v - min) / range) * (height - 8) - 4

  // Group values into mini OHLC candlesticks (up to 12 candles)
  const step = Math.max(1, Math.floor(values.length / 12))
  const candles: { x: number; open: number; close: number; high: number; low: number }[] = []
  for (let i = 0; i < values.length; i += step) {
    const slice = values.slice(i, i + step)
    const open = i > 0 ? values[i - 1] : slice[0]
    const close = slice[slice.length - 1]
    const high = Math.max(open, ...slice)
    const low = Math.min(open, ...slice)
    candles.push({ x: 0, open, close, high, low })
  }

  const slotWidth = width / Math.max(candles.length, 1)
  const candleWidth = Math.max(3, Math.min(6, slotWidth * 0.58))

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="shrink-0"
      aria-hidden="true"
    >
      {candles.map((c, idx) => {
        const cx = idx * slotWidth + slotWidth / 2
        const bullish = c.close >= c.open
        const color = bullish ? '#16a34a' : '#dc2626'
        const yOpen = toY(c.open)
        const yClose = toY(c.close)
        const yHigh = toY(c.high)
        const yLow = toY(c.low)
        const bodyTop = Math.min(yOpen, yClose)
        const bodyHeight = Math.max(Math.abs(yClose - yOpen), 2)
        return (
          <g key={idx}>
            <line
              x1={cx}
              y1={yHigh}
              x2={cx}
              y2={yLow}
              stroke={color}
              strokeWidth="1.2"
            />
            <rect
              x={cx - candleWidth / 2}
              y={bodyTop}
              width={candleWidth}
              height={bodyHeight}
              rx="0.75"
              fill={color}
            />
          </g>
        )
      })}
    </svg>
  )
}

export function LiveMarketNewsSection() {
  const [indices, setIndices] = useState<LiveIndexQuote[]>(FALLBACK_INDICES)
  const [news, setNews] = useState<MarketNewsItem[]>(FALLBACK_MARKET_NEWS)

  const loadIndices = useCallback(async () => {
    const indexData = await fetchLiveIndices()
    setIndices(indexData)
  }, [])

  const loadNews = useCallback(async () => {
    const newsData = await fetchLiveMarketNews(60)
    setNews(newsData)
  }, [])

  useEffect(() => {
    loadIndices()
    loadNews()

    const indexTimer = window.setInterval(loadIndices, 15000)
    const newsTimer = window.setInterval(loadNews, 60000)

    const onFocus = () => {
      loadIndices()
      loadNews()
    }
    window.addEventListener('focus', onFocus)

    return () => {
      window.clearInterval(indexTimer)
      window.clearInterval(newsTimer)
      window.removeEventListener('focus', onFocus)
    }
  }, [loadIndices, loadNews])

  return (
    <section id="market-news" className="bg-white py-16 sm:py-20">
      <div className="w-full">
        {/* Section Heading */}
        <div className="px-4 text-center">
          <h2 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
            Live Sensex, Nifty &amp; Stock Market News
          </h2>
        </div>

        {/* Clean Light Theme Index Cards (Sensex, Nifty 50, Bank Nifty) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {indices.map((idx) => {
            const isPositive = idx.change >= 0
            return (
              <div
                key={idx.key}
                className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-6 shadow-xs transition hover:border-gray-300 hover:shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <ExchangeLogo badge={idx.badge} />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-lg font-medium text-gray-900">
                      {idx.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="rounded bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-700">
                        {idx.exchange}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#16a34a]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#16a34a]" />
                        Live
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        {idx.price.toLocaleString('en-IN', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">
                        POINT
                      </span>
                    </div>

                    <p
                      className={`mt-1 text-sm font-semibold ${
                        isPositive ? 'text-[#16a34a]' : 'text-red-600'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {idx.change.toFixed(2)} ({isPositive ? '+' : ''}
                      {idx.changePercent.toFixed(2)}%)
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      As of today at {idx.time} IST
                    </p>
                  </div>

                  <IndexSparkline
                    values={idx.sparkline}
                    isPositive={isPositive}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Real Market News Cards With Images (50+ Daily Updates) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#16a34a]/60 hover:shadow-md"
            >
              <div className="aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  onError={(e) => {
                    e.currentTarget.src = hero1
                  }}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0f347a]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0f347a]">
                      {item.source}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400">
                      {item.publishedAt}
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-3 text-base font-medium leading-snug text-gray-900 transition-colors group-hover:text-[#0f347a]">
                    {item.title}
                  </h3>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16a34a]">
                  Read Full Story
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
