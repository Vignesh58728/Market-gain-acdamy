export interface ChannelVideo {
  id: string
  title: string
  youtubeId: string
  youtubeUrl: string
}

export const CHANNEL_HANDLE_URL = 'https://www.youtube.com/@dharmasrirajeswaran'
export const CHANNEL_VIDEOS_URL = 'https://www.youtube.com/@dharmasrirajeswaran/videos'
const CHANNEL_ID = 'UCib9JQKAI6q-oudWOAq8pGg'
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`

export const FALLBACK_CHANNEL_VIDEOS: ChannelVideo[] = [
  {
    id: 'yt-MFQim2iTQ-o',
    title: 'Companies in the Multi Speciality Hospital Sector! Dharmasri Rajeswaran',
    youtubeId: 'MFQim2iTQ-o',
    youtubeUrl: 'https://www.youtube.com/watch?v=MFQim2iTQ-o',
  },
  {
    id: 'yt-pDBz0B9iO_w',
    title: 'India - US Trade Deal! Swing Traders -க்கு லாபம் தருமா இந்த 6 Sector?',
    youtubeId: 'pDBz0B9iO_w',
    youtubeUrl: 'https://www.youtube.com/watch?v=pDBz0B9iO_w',
  },
  {
    id: 'yt-zvf7spmmiWA',
    title: 'Listed EV Charging Station Companies! Dharmasri Rajeswaran',
    youtubeId: 'zvf7spmmiWA',
    youtubeUrl: 'https://www.youtube.com/watch?v=zvf7spmmiWA',
  },
  {
    id: 'yt-LXqEdhhSEnk',
    title: 'Top 15 Profitable Companies! Dharmasri Rajeswaran',
    youtubeId: 'LXqEdhhSEnk',
    youtubeUrl: 'https://www.youtube.com/watch?v=LXqEdhhSEnk',
  },
  {
    id: 'yt-0svcAac0pvc',
    title: 'Early Stages of Famous Companies! Dharmasri Rajeswaran',
    youtubeId: '0svcAac0pvc',
    youtubeUrl: 'https://www.youtube.com/watch?v=0svcAac0pvc',
  },
  {
    id: 'yt-n843oNHzhdk',
    title: 'Good Performance of Small Cap Companies in 2026! Dharmasri Rajeswaran',
    youtubeId: 'n843oNHzhdk',
    youtubeUrl: 'https://www.youtube.com/watch?v=n843oNHzhdk',
  },
]

function parseYouTubeFeedXml(xml: string, limit: number): ChannelVideo[] {
  const matches = [
    ...xml.matchAll(
      /<entry>[\s\S]*?<yt:videoId>([^<]+)<\/yt:videoId>[\s\S]*?<title>([^<]+)<\/title>[\s\S]*?<\/entry>/g,
    ),
  ]

  return matches.slice(0, limit).map((m) => ({
    id: `yt-${m[1]}`,
    title: m[2],
    youtubeId: m[1],
    youtubeUrl: `https://www.youtube.com/watch?v=${m[1]}`,
  }))
}

export async function fetchLatestChannelVideos(
  limit: number,
): Promise<ChannelVideo[]> {
  const proxyUrls = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(FEED_URL)}`,
    `https://corsproxy.io/?${encodeURIComponent(FEED_URL)}`,
  ]

  for (const url of proxyUrls) {
    try {
      const res = await fetch(url)
      if (!res.ok) continue
      const xml = await res.text()
      const parsed = parseYouTubeFeedXml(xml, limit)
      if (parsed.length > 0) return parsed
    } catch {
      // Try next proxy or fall back to static channel videos
    }
  }

  return FALLBACK_CHANNEL_VIDEOS.slice(0, limit)
}
