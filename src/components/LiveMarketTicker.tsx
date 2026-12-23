import { useCallback, useEffect, useState } from 'react'
import {
  FALLBACK_INDICES,
  fetchLiveIndices,
  type LiveIndexQuote,
} from '../utils/marketNews'

export function LiveMarketTicker({
  onSelectMarket,
}: {
  onSelectMarket?: () => void
}) {
  const [indices, setIndices] = useState<LiveIndexQuote[]>(FALLBACK_INDICES)

  const loadIndices = useCallback(async () => {
    const data = await fetchLiveIndices()
    setIndices(data)
  }, [])

  useEffect(() => {
    loadIndices()
    const timer = window.setInterval(loadIndices, 15000)
    return () => window.clearInterval(timer)
  }, [loadIndices])

  const tickerItems = [...indices, ...indices, ...indices, ...indices]

  return (
    <div className="marquee-wrapper overflow-hidden border-b border-white/10 bg-[#071021] py-2 text-xs text-white">
      <div className="animate-marquee-rtl items-center gap-10 whitespace-nowrap">
        {tickerItems.map((idx, i) => {
          const isPositive = idx.change >= 0
          return (
            <button
              key={`${idx.key}-${i}`}
              type="button"
              onClick={onSelectMarket}
              className="inline-flex items-center gap-2.5 transition hover:opacity-85"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold tracking-wide text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {idx.key === 'SENSEX'
                  ? 'SENSEX'
                  : idx.key === 'NIFTY'
                    ? 'NIFTY 50'
                    : 'BANK NIFTY'}
              </span>
              <span className="font-bold text-white">
                {idx.price.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span
                className={`font-semibold ${
                  isPositive ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {isPositive ? '▲' : '▼'} {isPositive ? '+' : ''}
                {idx.change.toFixed(2)} ({isPositive ? '+' : ''}
                {idx.changePercent.toFixed(2)}%)
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
