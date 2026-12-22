import { useEffect, useState } from 'react'
import {
  CHANNEL_VIDEOS_URL,
  FALLBACK_CHANNEL_VIDEOS,
  fetchLatestChannelVideos,
  type ChannelVideo,
} from '../utils/youtubeChannel'

export function FreeResourcesSection() {
  const [videos, setVideos] = useState<ChannelVideo[]>(
    FALLBACK_CHANNEL_VIDEOS.slice(0, 3),
  )
  const [playingId, setPlayingId] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    fetchLatestChannelVideos(3).then((latest) => {
      if (active && latest.length > 0) {
        setVideos(latest)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id="resources" className="relative bg-white py-16 sm:py-24">
      <div className="w-full">
        {/* Section Heading */}
        <div className="px-4 text-center">
          <h2 className="text-3xl font-medium tracking-tight text-gray-800 sm:text-4xl">
            Our Free Trading Resources
          </h2>
          <p className="mt-2.5 text-sm text-gray-500">
            Get access to our free videos on trading from our Market Gain Academy mentors.
          </p>
        </div>

        {/* 3-Column Video Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {videos.map((video) =>
            playingId === video.id ? (
              <div
                key={video.id}
                className="aspect-video overflow-hidden bg-black shadow-md"
              >
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                key={video.id}
                onClick={() => setPlayingId(video.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setPlayingId(video.id)
                  }
                }}
                className="group relative aspect-video cursor-pointer overflow-hidden bg-slate-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                  onError={(e) => {
                    e.currentTarget.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
                  }}
                  alt={video.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />

                {/* Center Red Play Button */}
                <div className="relative z-10 flex h-full items-center justify-center">
                  <div className="flex h-12 w-16 items-center justify-center rounded-xl bg-red-600 shadow-lg transition group-hover:scale-105 group-hover:bg-red-500">
                    <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7-11-7Z" />
                    </svg>
                  </div>
                </div>

                {/* Bottom YouTube-style Bar */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-end bg-gradient-to-t from-black/75 to-transparent px-3 pb-2.5 pt-4 text-[10px] text-white">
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
                </div>
              </div>
            ),
          )}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-10 flex justify-center">
          <a
            href={CHANNEL_VIDEOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0f347a] to-[#16a34a] px-8 py-3.5 text-sm font-medium text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <span>View All Videos</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </div>

      {/* Scroll-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="absolute bottom-6 right-5 flex h-10 w-10 items-center justify-center rounded-full border-r-2 border-[#16a34a] bg-[#0f347a] text-white shadow-md transition hover:bg-[#154296]"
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
    </section>
  )
}
