import { useCallback, useEffect, useState } from 'react'
import {
  FALLBACK_INDICES,
  fetchIndexChartDetails,
  fetchLiveIndices,
  type ChartRange,
  type IndexChartDetails,
  type LiveIndexQuote,
} from '../utils/marketNews'

const RANGES: ChartRange[] = ['1D', '5D', '1M', '6M', '1Y']

function ExchangeBadge({ badge }: { badge: string }) {
  if (badge === 'BSE') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1877b9] shadow-xs">
        <svg viewBox="0 0 64 32" className="h-5 w-9" fill="none">
          <path
            d="M7 9h10c2.2 0 3.8 1.3 3.8 3.2 0 1.5-.9 2.6-2.3 3 1.7.4 2.7 1.7 2.7 3.5 0 2.3-1.8 3.8-4.5 3.8H7m0-7h9.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 9.5c-1.1-.6-2.7-.9-4.3-.9-3 0-4.9 1.4-4.9 3.6 0 2.1 1.6 3.1 4.6 3.7 2.6.5 3.7 1.1 3.7 2.4 0 1.5-1.5 2.4-3.8 2.4-1.9 0-3.6-.5-4.9-1.2"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M55 9.2H43.5v13.6H55M43.5 16h9.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white shadow-xs">
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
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

export function MarketViewPage() {
  const [indices, setIndices] = useState<LiveIndexQuote[]>(FALLBACK_INDICES)
  const [selectedKey, setSelectedKey] = useState<LiveIndexQuote['key']>('SENSEX')
  const [range, setRange] = useState<ChartRange>('1D')
  const [chartData, setChartData] = useState<IndexChartDetails | null>(null)
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)

  const loadSummary = useCallback(async () => {
    const data = await fetchLiveIndices()
    setIndices(data)
  }, [])

  const loadChart = useCallback(async () => {
    const details = await fetchIndexChartDetails(selectedKey, range)
    setChartData(details)
    setHoverIdx(null)
  }, [selectedKey, range])

  useEffect(() => {
    loadSummary()
    loadChart()
    const timer = window.setInterval(() => {
      loadSummary()
      loadChart()
    }, 15000)
    return () => window.clearInterval(timer)
  }, [loadSummary, loadChart])

  const points = chartData?.points ?? []
  const prices = points.map((p) => p.price)
  const minPrice = prices.length ? Math.min(...prices) : 0
  const maxPrice = prices.length ? Math.max(...prices) : 1
  const priceRange = maxPrice - minPrice || 1

  const svgWidth = 900
  const svgHeight = 340
  const padX = 16
  const padY = 24

  const coords = points.map((pt, i) => {
    const x =
      padX + (i / Math.max(points.length - 1, 1)) * (svgWidth - padX * 2)
    const y =
      svgHeight -
      padY -
      ((pt.price - minPrice) / priceRange) * (svgHeight - padY * 2)
    return { x, y, ...pt }
  })

  const linePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ')

  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${svgHeight - padY} L ${coords[0].x.toFixed(1)} ${svgHeight - padY} Z`
      : ''

  const isPositive = (chartData?.change ?? 0) >= 0
  const strokeColor = isPositive ? '#16a34a' : '#dc2626'
  const hoveredPoint =
    hoverIdx !== null && coords[hoverIdx] ? coords[hoverIdx] : null

  return (
    <div className="bg-slate-50 pb-20">
      {/* 1. Header Banner */}
      <section className="bg-[#0a1324] py-12 text-center text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-300 sm:text-sm">
            Market Gain Academy • Live Market Desk
          </p>
          <h1 className="mt-2.5 text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Sensex &amp; Nifty <span className="font-bold text-[#22c55e]">Live Chart</span>
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* 2. Top Switchable Index Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {indices.map((idx) => {
            const pos = idx.change >= 0
            const isSelected = selectedKey === idx.key
            return (
              <button
                key={idx.key}
                type="button"
                onClick={() => setSelectedKey(idx.key)}
                className={`flex items-center justify-between rounded-lg border bg-white p-5 text-left transition ${
                  isSelected
                    ? 'border-[#16a34a] ring-2 ring-[#16a34a]/20 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 shadow-xs'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <ExchangeBadge badge={idx.badge} />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {idx.name}
                    </p>
                    <p className="text-xs text-gray-500">{idx.exchange}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    {idx.price.toLocaleString('en-IN', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                  <p
                    className={`text-xs font-semibold ${
                      pos ? 'text-[#16a34a]' : 'text-red-600'
                    }`}
                  >
                    {pos ? '+' : ''}
                    {idx.change.toFixed(2)} ({pos ? '+' : ''}
                    {idx.changePercent.toFixed(2)}%)
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* 3. Interactive Chart Card */}
        {chartData && (
          <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-6 border-b border-gray-100 pb-6 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <ExchangeBadge badge={chartData.badge} />
                <div>
                  <h2 className="text-2xl font-medium text-gray-900 sm:text-3xl">
                    {chartData.name}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-baseline gap-3">
                    <span className="text-2xl font-bold text-gray-900 sm:text-3xl">
                      {(hoveredPoint?.price ?? chartData.price).toLocaleString(
                        'en-IN',
                        {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        },
                      )}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      POINT
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isPositive ? 'text-[#16a34a]' : 'text-red-600'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {chartData.change.toFixed(2)} ({isPositive ? '+' : ''}
                      {chartData.changePercent.toFixed(2)}%)
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    {hoveredPoint
                      ? `Selected time: ${hoveredPoint.time}`
                      : `As of today at ${chartData.time} IST`}
                  </p>
                </div>
              </div>

              {/* Timeframe Switcher */}
              <div className="flex flex-wrap gap-2">
                {RANGES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className={`rounded-xs px-4 py-2 text-xs font-semibold transition ${
                      range === r
                        ? 'bg-[#0f347a] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive SVG Area Chart */}
            <div className="mt-6 w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="h-72 w-full sm:h-96"
                onMouseLeave={() => setHoverIdx(null)}
                onMouseMove={(e) => {
                  if (!coords.length) return
                  const rect = e.currentTarget.getBoundingClientRect()
                  const relX =
                    ((e.clientX - rect.left) / rect.width) * svgWidth
                  let nearest = 0
                  let minDist = Infinity
                  for (let i = 0; i < coords.length; i += 1) {
                    const d = Math.abs(coords[i].x - relX)
                    if (d < minDist) {
                      minDist = d
                      nearest = i
                    }
                  }
                  setHoverIdx(nearest)
                }}
              >
                <defs>
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={strokeColor}
                      stopOpacity="0.24"
                    />
                    <stop
                      offset="100%"
                      stopColor={strokeColor}
                      stopOpacity="0.01"
                    />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[0.2, 0.4, 0.6, 0.8].map((frac) => (
                  <line
                    key={frac}
                    x1={padX}
                    y1={padY + frac * (svgHeight - padY * 2)}
                    x2={svgWidth - padX}
                    y2={padY + frac * (svgHeight - padY * 2)}
                    stroke="#e5e7eb"
                    strokeDasharray="4 4"
                  />
                ))}

                {areaPath && <path d={areaPath} fill="url(#chartFill)" />}
                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {hoveredPoint && (
                  <>
                    <line
                      x1={hoveredPoint.x}
                      y1={padY}
                      x2={hoveredPoint.x}
                      y2={svgHeight - padY}
                      stroke="#94a3b8"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx={hoveredPoint.x}
                      cy={hoveredPoint.y}
                      r="6"
                      fill={strokeColor}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </>
                )}
              </svg>
            </div>

            {/* Key Market Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-4">
              <div className="rounded-md bg-slate-50 p-4">
                <p className="text-xs text-gray-500">Previous Close</p>
                <p className="mt-1 text-base font-bold text-gray-900">
                  {chartData.prevClose.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="rounded-md bg-slate-50 p-4">
                <p className="text-xs text-gray-500">Open</p>
                <p className="mt-1 text-base font-bold text-gray-900">
                  {chartData.open.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="rounded-md bg-slate-50 p-4">
                <p className="text-xs text-gray-500">Period High</p>
                <p className="mt-1 text-base font-bold text-[#16a34a]">
                  {chartData.high.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="rounded-md bg-slate-50 p-4">
                <p className="text-xs text-gray-500">Period Low</p>
                <p className="mt-1 text-base font-bold text-red-600">
                  {chartData.low.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
