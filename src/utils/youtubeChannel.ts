export interface ChannelVideo {
  id: string
  title: string
  youtubeId: string
  youtubeUrl: string
}

export const CHANNEL_HANDLE_URL = 'https://www.youtube.com/@dharmasrirajeswaran'
export const CHANNEL_VIDEOS_URL = 'https://www.youtube.com/@dharmasrirajeswaran/videos'
const VIDEOS_ONLY_PLAYLIST_ID = 'UULFib9JQKAI6q-oudWOAq8pGg'
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=${VIDEOS_ONLY_PLAYLIST_ID}`

export const FALLBACK_CHANNEL_VIDEOS: ChannelVideo[] = [
  {
    id: 'yt-pDBz0B9iO_w',
    title: 'India - US Trade Deal! Swing Traders -க்கு லாபம் தருமா இந்த 6 Sector?',
    youtubeId: 'pDBz0B9iO_w',
    youtubeUrl: 'https://www.youtube.com/watch?v=pDBz0B9iO_w',
  },
  {
    id: 'yt-LXqEdhhSEnk',
    title: 'Top 15 Profitable Companies! Dharmasri Rajeswaran',
    youtubeId: 'LXqEdhhSEnk',
    youtubeUrl: 'https://www.youtube.com/watch?v=LXqEdhhSEnk',
  },
  {
    id: 'yt-Lvd08JX-ICw',
    title: 'Defence Sector-ல் கவனம் பெரும் Companies! Dharmasri Rajeswaran',
    youtubeId: 'Lvd08JX-ICw',
    youtubeUrl: 'https://www.youtube.com/watch?v=Lvd08JX-ICw',
  },
  {
    id: 'yt-voAzvhY0NH0',
    title: "Bosch's Big Stock Split! What Investors need to know? Dharmasri Rajeswaran",
    youtubeId: 'voAzvhY0NH0',
    youtubeUrl: 'https://www.youtube.com/watch?v=voAzvhY0NH0',
  },
  {
    id: 'yt-dyfhD7JAp1o',
    title: 'Retail Investors அதிகம் முதலீடு செய்த 10 IPO நிறுவனங்கள்! Dharmasri Rajeswaran',
    youtubeId: 'dyfhD7JAp1o',
    youtubeUrl: 'https://www.youtube.com/watch?v=dyfhD7JAp1o',
  },
  {
    id: 'yt-U14K_ldH7OQ',
    title: 'Pharma துறையில் வளர்ந்து வரும் CDMO நிறுவனங்கள்! Dharmasri Rajeswaran',
    youtubeId: 'U14K_ldH7OQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=U14K_ldH7OQ',
  },
]

function parseYouTubeFeedXml(xml: string, limit: number): ChannelVideo[] {
  const matches = [
    ...xml.matchAll(
      /<entry>[\s\S]*?<yt:videoId>([^<]+)<\/yt:videoId>[\s\S]*?<title>([^<]+)<\/title>[\s\S]*?<link[^>]*href="([^"]+)"[\s\S]*?<\/entry>/g,
    ),
  ]

  return matches
    .filter((m) => !m[3].includes('/shorts/'))
    .slice(0, limit)
    .map((m) => ({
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
