import { useState } from 'react'

interface VideoResource {
  id: string
  title: string
  badge: string
  views: string
  accent: string
  duration: string
  youtubeId?: string
  youtubeUrl?: string
}

const VIDEO_RESOURCES: VideoResource[] = [
  {
    id: 'intraday-strategies',
    title: 'Intraday Trading Strategies!! Share Market',
    badge: '₹500 TO ₹1000 IN INTRADAY',
    views: '500K+ VIEWS',
    accent: 'from-amber-500/25 via-slate-900 to-slate-950',
    duration: '14:25',
    youtubeId: 'voAzvhY0NH0',
    youtubeUrl: 'https://youtu.be/voAzvhY0NH0?si=lFOeIXUERFTx-afe',
  },
  {
    id: 'candlestick-pattern',
    title: 'Introduction To Candle Stick Pattern',
    badge: 'CANDLE STICKS PATTERN',
    views: '1 MILLION+ VIEWS',
    accent: 'from-emerald-500/20 via-slate-900 to-slate-950',
    duration: '18:40',
    youtubeId: 'dyfhD7JAp1o',
    youtubeUrl: 'https://youtu.be/dyfhD7JAp1o?si=IOXJCOzgnFdREdXV',
  },
  {
    id: 'support-resistance',
    title: 'How Support and Resistance Is Formed?',
    badge: 'SUPPORT & RESISTANCE',
    views: '500K+ VIEWS',
    accent: 'from-sky-500/25 via-slate-900 to-slate-950',
    duration: '16:10',
    youtubeId: 'XpP8apQdqCQ',
    youtubeUrl: 'https://youtu.be/XpP8apQdqCQ?si=R-uRtB6fPzCa8vx6',
  },
]

export function FreeResourcesSection() {
  const [selectedVideo, setSelectedVideo] = useState<VideoResource | null>(null)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id="resources" className="relative bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-normal tracking-tight text-gray-800 sm:text-4xl">
            Our Free Trading Resources
          </h2>
          <p className="mt-2.5 text-sm text-gray-500">
            Get access to our free videos on trading from our Market Gain Academy mentors.
          </p>
        </div>

        {/* 3-Column Video Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VIDEO_RESOURCES.map((video) => (
            <div
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedVideo(video)
                }
              }}
              className="group relative aspect-video cursor-pointer overflow-hidden bg-slate-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              {/* Thumbnail Backdrop */}
              <div className={`absolute inset-0 bg-gradient-to-br ${video.accent}`} />
              {video.youtubeId && (
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-105"
                />
              )}

              {/* Subtle Chart Bars Decoration */}
              <svg
                className="absolute inset-0 h-full w-full opacity-20"
                viewBox="0 0 320 180"
                preserveAspectRatio="none"
                fill="none"
              >
                <polyline
                  points="10,145 75,115 130,130 195,70 255,90 310,40"
                  stroke="#e0a326"
                  strokeWidth="2.5"
                />
                <rect x="40" y="110" width="10" height="45" fill="#22c55e" fillOpacity="0.45" />
                <rect x="65" y="95" width="10" height="60" fill="#ef4444" fillOpacity="0.45" />
                <rect x="90" y="85" width="10" height="70" fill="#22c55e" fillOpacity="0.45" />
                <rect x="115" y="100" width="10" height="55" fill="#22c55e" fillOpacity="0.45" />
              </svg>

              {/* Top YouTube-style Header */}
              <div className="relative z-10 flex items-center gap-2.5 bg-gradient-to-b from-black/80 to-transparent px-3 pt-2.5 pb-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b68d3a] text-[10px] font-bold text-white">
                  MGA
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-white">
                    {video.title}
                  </p>
                  <p className="text-[10px] text-gray-300">Market Gain Academy</p>
                </div>
              </div>

              {/* Center Thumbnail Topic + Red Play Button */}
              <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-1">
                <span className="mb-2 rounded bg-black/55 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-300">
                  {video.badge}
                </span>
                <div className="flex h-11 w-16 items-center justify-center rounded-xl bg-red-600 shadow-lg transition group-hover:scale-105 group-hover:bg-red-500">
                  <svg className="h-5 w-5 fill-white" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7-11-7Z" />
                  </svg>
                </div>
              </div>

              {/* Bottom YouTube-style Bar */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent px-3 pb-2.5 pt-4 text-[10px] text-white">
                <span className="rounded bg-amber-500/90 px-1.5 py-0.5 font-bold text-slate-950">
                  {video.views}
                </span>
                {video.youtubeUrl ? (
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 rounded bg-black/75 px-2 py-1 text-[10px] font-medium text-white transition hover:bg-black"
                  >
                    <span>Watch on</span>
                    <span className="font-bold tracking-tight text-white">YouTube</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-1.5 rounded bg-black/70 px-2 py-1 text-[10px] font-medium text-white">
                    <span>Watch on</span>
                    <span className="font-bold tracking-tight text-white">YouTube</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-10 flex justify-center">
          <a
            href="#resources"
            onClick={(e) => {
              e.preventDefault()
              setSelectedVideo(VIDEO_RESOURCES[0])
            }}
            className="inline-flex items-center gap-2.5 border border-gray-800 px-8 py-3.5 text-sm font-medium text-gray-800 transition hover:bg-gray-900 hover:text-white"
          >
            <span>View All Videos</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* Scroll-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="absolute bottom-6 right-5 flex h-10 w-10 items-center justify-center rounded-full border-r-2 border-amber-500 bg-gray-800 text-white shadow-md transition hover:bg-gray-700"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0-6 6m6-6 6 6" />
        </svg>
      </button>

      {/* Video Preview Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="w-full max-w-xl rounded-lg bg-slate-900 p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Market Gain Academy • Free Resource
                </p>
                <h3 className="mt-1 text-lg font-bold">{selectedVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video modal"
                className="rounded p-1 text-gray-400 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            {selectedVideo.youtubeId ? (
              <div className="mt-4 aspect-video overflow-hidden rounded bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="mt-4 flex aspect-video flex-col items-center justify-center rounded bg-slate-950 text-center">
                <div className="flex h-14 w-20 items-center justify-center rounded-xl bg-red-600">
                  <svg className="h-7 w-7 fill-white" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7-11-7Z" />
                  </svg>
                </div>
                <p className="mt-3 text-sm font-medium text-gray-300">
                  {selectedVideo.badge} ({selectedVideo.duration})
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Connect your YouTube video embed URL here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
