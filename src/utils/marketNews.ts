import hero1 from '../assets/hero-1.jpg'
import hero2 from '../assets/hero-2.jpg'
import hero3 from '../assets/hero-3.jpg'

export interface MarketNewsItem {
  id: string
  title: string
  source: string
  link: string
  image: string
  publishedAt: string
  pubTimeMs: number
}

export interface LiveIndexQuote {
  key: 'SENSEX' | 'NIFTY' | 'BANKNIFTY'
  badge: string
  name: string
  exchange: string
  price: number
  prevClose: number
  change: number
  changePercent: number
  time: string
  sparkline: number[]
}

export type ChartRange = '1D' | '5D' | '1M' | '6M' | '1Y'

export interface ChartPoint {
  time: string
  price: number
  open: number
  high: number
  low: number
  close: number
}

export interface IndexChartDetails {
  key: LiveIndexQuote['key']
  badge: string
  name: string
  exchange: string
  price: number
  prevClose: number
  open: number
  high: number
  low: number
  change: number
  changePercent: number
  time: string
  points: ChartPoint[]
}

interface Rss2JsonItem {
  guid?: string
  title?: string
  link?: string
  pubDate?: string
  thumbnail?: string
  description?: string
  enclosure?: { link?: string }
}

interface Rss2JsonResponse {
  status?: string
  items?: Rss2JsonItem[]
}

const FEEDS = [
  {
    source: 'ET Markets',
    url: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms',
  },
  {
    source: 'ET Stocks',
    url: 'https://economictimes.indiatimes.com/markets/stocks/rssfeeds/2146842.cms',
  },
  {
    source: 'ET Commodities',
    url: 'https://economictimes.indiatimes.com/markets/commodities/rssfeeds/1808152121.cms',
  },
  {
    source: 'LiveMint Markets',
    url: 'https://www.livemint.com/rss/markets',
  },
  {
    source: 'LiveMint Money',
    url: 'https://www.livemint.com/rss/money',
  },
  {
    source: 'LiveMint Companies',
    url: 'https://www.livemint.com/rss/companies',
  },
]

const INDEX_CONFIG: {
  key: LiveIndexQuote['key']
  symbol: string
  badge: string
  name: string
  exchange: string
  fallbackPrice: number
  fallbackPrev: number
}[] = [
  {
    key: 'SENSEX',
    symbol: '^BSESN',
    badge: 'BSE',
    name: 'S&P BSE Sensex Index',
    exchange: 'SENSEX • BSE',
    fallbackPrice: 83174.72,
    fallbackPrev: 83654.4,
  },
  {
    key: 'NIFTY',
    symbol: '^NSEI',
    badge: 'NSE',
    name: 'NIFTY 50 Index',
    exchange: 'NIFTY • NSE',
    fallbackPrice: 25548.5,
    fallbackPrev: 25728.55,
  },
  {
    key: 'BANKNIFTY',
    symbol: '^NSEBANK',
    badge: 'NSE',
    name: 'NIFTY Bank Index',
    exchange: 'BANKNIFTY • NSE',
    fallbackPrice: 62942.55,
    fallbackPrev: 63909.6,
  },
]

export const FALLBACK_INDICES: LiveIndexQuote[] = INDEX_CONFIG.map((cfg) => {
  const change = cfg.fallbackPrice - cfg.fallbackPrev
  const changePercent = (change / cfg.fallbackPrev) * 100
  return {
    key: cfg.key,
    badge: cfg.badge,
    name: cfg.name,
    exchange: cfg.exchange,
    price: cfg.fallbackPrice,
    prevClose: cfg.fallbackPrev,
    change,
    changePercent,
    time: 'Live',
    sparkline: [cfg.fallbackPrev, cfg.fallbackPrev * 0.999, cfg.fallbackPrice],
  }
})

export const FALLBACK_MARKET_NEWS: MarketNewsItem[] = [
  {
    id: 'fallback-1',
    title: 'Sensex & Nifty Live Updates: Key Support, Resistance & Sectoral Movers',
    source: 'Economic Times',
    link: 'https://economictimes.indiatimes.com/markets',
    image: hero1,
    publishedAt: 'Live',
    pubTimeMs: Date.now(),
  },
  {
    id: 'fallback-2',
    title: 'Nifty 50 & Bank Nifty Outlook: Intraday Levels and Institutional Flows',
    source: 'LiveMint',
    link: 'https://www.livemint.com/market',
    image: hero2,
    publishedAt: 'Live',
    pubTimeMs: Date.now() - 1000,
  },
  {
    id: 'fallback-3',
    title: 'Global Market Cues: GIFT Nifty, US Yields and Asian Indices Watch',
    source: 'Economic Times',
    link: 'https://economictimes.indiatimes.com/markets/stocks',
    image: hero3,
    publishedAt: 'Live',
    pubTimeMs: Date.now() - 2000,
  },
]

function extractImageFromDescription(html?: string): string | undefined {
  if (!html) return undefined
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i)
  return match?.[1]
}

function parseTimestamp(pubDate?: string): number {
  if (!pubDate) return 0
  const date = new Date(
    pubDate.replace(' ', 'T') + (pubDate.includes('Z') ? '' : 'Z'),
  )
  return Number.isNaN(date.getTime()) ? 0 : date.getTime()
}

function formatDate(pubDate?: string): string {
  if (!pubDate) return 'Today'
  const date = new Date(
    pubDate.replace(' ', 'T') + (pubDate.includes('Z') ? '' : 'Z'),
  )
  if (Number.isNaN(date.getTime())) return pubDate
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

async function fetchSingleIndex(
  cfg: (typeof INDEX_CONFIG)[number],
): Promise<LiveIndexQuote | null> {
  const ts = Date.now()
  const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(cfg.symbol)}?interval=1m&range=1d&_=${ts}`
  const proxyUrls = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(yahooUrl)}&_=${ts}`,
    `https://corsproxy.io/?${encodeURIComponent(yahooUrl)}`,
  ]

  for (const url of proxyUrls) {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 7000)
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        cache: 'no-store',
      })
      if (!res.ok) continue
      const data = await res.json()
      const result = data?.chart?.result?.[0]
      const meta = result?.meta
      if (!meta?.regularMarketPrice || !meta?.chartPreviousClose) continue

      const price = Number(meta.regularMarketPrice)
      const prevClose = Number(meta.chartPreviousClose)
      const change = price - prevClose
      const changePercent = (change / prevClose) * 100
      const rawCloses: (number | null)[] =
        result?.indicators?.quote?.[0]?.close ?? []
      const sparkline = rawCloses.filter(
        (v): v is number => typeof v === 'number' && !Number.isNaN(v),
      )

      const time = meta.regularMarketTime
        ? new Date(meta.regularMarketTime * 1000).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          })
        : 'Live'

      return {
        key: cfg.key,
        badge: cfg.badge,
        name: cfg.name,
        exchange: cfg.exchange,
        price,
        prevClose,
        change,
        changePercent,
        time,
        sparkline: sparkline.length > 1 ? sparkline : [prevClose, price],
      }
    } catch {
      // Try next proxy
    } finally {
      window.clearTimeout(timeout)
    }
  }

  return null
}

export async function fetchLiveIndices(): Promise<LiveIndexQuote[]> {
  const results = await Promise.all(INDEX_CONFIG.map(fetchSingleIndex))
  return results.map((res, idx) => res ?? FALLBACK_INDICES[idx])
}

const RANGE_MAP: Record<ChartRange, { interval: string; range: string }> = {
  '1D': { interval: '5m', range: '1d' },
  '5D': { interval: '15m', range: '5d' },
  '1M': { interval: '1d', range: '1mo' },
  '6M': { interval: '1d', range: '6mo' },
  '1Y': { interval: '1wk', range: '1y' },
}

export async function fetchIndexChartDetails(
  key: LiveIndexQuote['key'],
  range: ChartRange,
): Promise<IndexChartDetails> {
  const cfg = INDEX_CONFIG.find((c) => c.key === key) ?? INDEX_CONFIG[0]
  const fallback = FALLBACK_INDICES.find((f) => f.key === key) ?? FALLBACK_INDICES[0]
  const { interval, range: yRange } = RANGE_MAP[range]
  const ts = Date.now()
  const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(cfg.symbol)}?interval=${interval}&range=${yRange}&_=${ts}`

  const proxyUrls = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(yahooUrl)}&_=${ts}`,
    `https://corsproxy.io/?${encodeURIComponent(yahooUrl)}`,
  ]

  for (const url of proxyUrls) {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 8000)
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        cache: 'no-store',
      })
      if (!res.ok) continue
      const data = await res.json()
      const result = data?.chart?.result?.[0]
      const meta = result?.meta
      if (!meta?.regularMarketPrice || !meta?.chartPreviousClose) continue

      const timestamps: number[] = result?.timestamp ?? []
      const quote = result?.indicators?.quote?.[0] ?? {}
      const opens: (number | null)[] = quote.open ?? []
      const highs: (number | null)[] = quote.high ?? []
      const lows: (number | null)[] = quote.low ?? []
      const closes: (number | null)[] = quote.close ?? []

      const points: ChartPoint[] = []
      for (let i = 0; i < timestamps.length; i += 1) {
        const closeVal = closes[i]
        if (typeof closeVal !== 'number' || Number.isNaN(closeVal)) continue
        const openVal =
          typeof opens[i] === 'number' && !Number.isNaN(opens[i])
            ? (opens[i] as number)
            : closeVal
        const highVal =
          typeof highs[i] === 'number' && !Number.isNaN(highs[i])
            ? (highs[i] as number)
            : Math.max(openVal, closeVal)
        const lowVal =
          typeof lows[i] === 'number' && !Number.isNaN(lows[i])
            ? (lows[i] as number)
            : Math.min(openVal, closeVal)
        const d = new Date(timestamps[i] * 1000)
        const label =
          range === '1D'
            ? d.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
              })
            : d.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
              })
        points.push({
          time: label,
          price: closeVal,
          open: openVal,
          high: highVal,
          low: lowVal,
          close: closeVal,
        })
      }

      const price = Number(meta.regularMarketPrice)
      const prevClose = Number(meta.chartPreviousClose)
      const change = price - prevClose
      const changePercent = (change / prevClose) * 100
      const prices = points.map((p) => p.price)

      return {
        key: cfg.key,
        badge: cfg.badge,
        name: cfg.name,
        exchange: cfg.exchange,
        price,
        prevClose,
        open: points[0]?.price ?? prevClose,
        high: prices.length ? Math.max(...prices) : price,
        low: prices.length ? Math.min(...prices) : price,
        change,
        changePercent,
        time: meta.regularMarketTime
          ? new Date(meta.regularMarketTime * 1000).toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            })
          : 'Live',
        points:
          points.length > 1
            ? points
            : [
                {
                  time: 'Open',
                  price: prevClose,
                  open: prevClose,
                  high: Math.max(prevClose, price),
                  low: Math.min(prevClose, price),
                  close: prevClose,
                },
                {
                  time: 'Live',
                  price,
                  open: prevClose,
                  high: Math.max(prevClose, price),
                  low: Math.min(prevClose, price),
                  close: price,
                },
              ],
      }
    } catch {
      // Try next proxy
    } finally {
      window.clearTimeout(timeout)
    }
  }

  return {
    key: fallback.key,
    badge: fallback.badge,
    name: fallback.name,
    exchange: fallback.exchange,
    price: fallback.price,
    prevClose: fallback.prevClose,
    open: fallback.prevClose,
    high: Math.max(fallback.prevClose, fallback.price),
    low: Math.min(fallback.prevClose, fallback.price),
    change: fallback.change,
    changePercent: fallback.changePercent,
    time: fallback.time,
    points: [
      {
        time: 'Open',
        price: fallback.prevClose,
        open: fallback.prevClose,
        high: Math.max(fallback.prevClose, fallback.price),
        low: Math.min(fallback.prevClose, fallback.price),
        close: fallback.prevClose,
      },
      {
        time: 'Live',
        price: fallback.price,
        open: fallback.prevClose,
        high: Math.max(fallback.prevClose, fallback.price),
        low: Math.min(fallback.prevClose, fallback.price),
        close: fallback.price,
      },
    ],
  }
}

async function fetchFeed(
  feedUrl: string,
  source: string,
): Promise<MarketNewsItem[]> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 8000)

  try {
    const res = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}&_=${Date.now()}`,
      { signal: controller.signal, cache: 'no-store' },
    )
    if (!res.ok) return []
    const data = (await res.json()) as Rss2JsonResponse
    if (data.status !== 'ok' || !data.items) return []

    return data.items
      .filter((item) => item.title && item.link)
      .map((item, idx) => ({
        id: item.guid || `${source}-${idx}`,
        title: item.title!.trim(),
        source,
        link: item.link!.trim(),
        image:
          item.thumbnail ||
          item.enclosure?.link ||
          extractImageFromDescription(item.description) ||
          hero1,
        publishedAt: formatDate(item.pubDate),
        pubTimeMs: parseTimestamp(item.pubDate),
      }))
  } catch {
    return []
  } finally {
    window.clearTimeout(timeout)
  }
}

export async function fetchLiveMarketNews(
  limit = 60,
): Promise<MarketNewsItem[]> {
  const results = await Promise.all(
    FEEDS.map((f) => fetchFeed(f.url, f.source)),
  )

  const seen = new Set<string>()
  const merged: MarketNewsItem[] = []
  const maxLen = Math.max(...results.map((r) => r.length), 0)
  for (let i = 0; i < maxLen; i += 1) {
    for (const list of results) {
      const item = list[i]
      if (!item) continue
      const key = item.title.toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      merged.push(item)
    }
  }

  merged.sort((a, b) => b.pubTimeMs - a.pubTimeMs)

  return merged.length > 0
    ? merged.slice(0, limit)
    : FALLBACK_MARKET_NEWS.slice(0, limit)
}
