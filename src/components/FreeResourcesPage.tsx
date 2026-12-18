import { useState } from 'react'
import logo from '../assets/logo.jpg'

interface TutorialVideo {
  id: string
  title: string
  youtubeId: string
  youtubeUrl: string
}

const QUESTION_BOXES = [
  'Are you a novice trader looking for some professional help?',
  'Not entirely sure if trading is for you but want to learn more?',
  'Are you already a trader but want to raise your game?',
  'Are you a struggling trader losing money in trading?',
]

const TUTORIAL_VIDEOS: TutorialVideo[] = [
  {
    id: 'tut-1',
    title: 'Intraday Trading Strategies!! Share Market',
    youtubeId: 'voAzvhY0NH0',
    youtubeUrl: 'https://youtu.be/voAzvhY0NH0?si=lFOeIXUERFTx-afe',
  },
  {
    id: 'tut-2',
    title: 'Introduction To Candle Stick Pattern',
    youtubeId: 'dyfhD7JAp1o',
    youtubeUrl: 'https://youtu.be/dyfhD7JAp1o?si=IOXJCOzgnFdREdXV',
  },
  {
    id: 'tut-3',
    title: 'How Support and Resistance Is Formed?',
    youtubeId: 'XpP8apQdqCQ',
    youtubeUrl: 'https://youtu.be/XpP8apQdqCQ?si=R-uRtB6fPzCa8vx6',
  },
  {
    id: 'tut-4',
    title: '5 Types Of Trading Methods | Trading Guide',
    youtubeId: 'voAzvhY0NH0',
    youtubeUrl: 'https://youtu.be/voAzvhY0NH0?si=lFOeIXUERFTx-afe',
  },
  {
    id: 'tut-5',
    title: 'Price Action & Risk Management Basics',
    youtubeId: 'dyfhD7JAp1o',
    youtubeUrl: 'https://youtu.be/dyfhD7JAp1o?si=IOXJCOzgnFdREdXV',
  },
  {
    id: 'tut-6',
    title: 'Introduction to Option Trading Strategies',
    youtubeId: 'XpP8apQdqCQ',
    youtubeUrl: 'https://youtu.be/XpP8apQdqCQ?si=R-uRtB6fPzCa8vx6',
  },
]

const BLOG_POSTS = [
  {
    date: 'February 13, 2026',
    title: 'PRE-MARKET REPORT – 13 FEBRUARY 2026',
    excerpt: 'HERE ARE SOME FACTS TO KNOW BEFORE MARKET OPENS...',
  },
  {
    date: 'February 12, 2026',
    title: 'PRE-MARKET REPORT – 12 FEBRUARY 2026',
    excerpt: 'HERE ARE SOME FACTS TO KNOW BEFORE MARKET OPENS...',
  },
  {
    date: 'February 11, 2026',
    title: 'PRE-MARKET REPORT – 11 FEBRUARY 2026',
    excerpt: 'HERE ARE SOME FACTS TO KNOW BEFORE MARKET OPENS...',
  },
  {
    date: 'February 10, 2026',
    title: 'PRE-MARKET REPORT – 10 FEBRUARY 2026',
    excerpt: 'HERE ARE SOME FACTS TO KNOW BEFORE MARKET OPENS...',
  },
]

export function FreeResourcesPage() {
  const [playingId, setPlayingId] = useState<string | null>(null)

  return (
    <div className="bg-white">
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-[#0a1324] py-20 text-center text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-20 right-0 h-80 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060c18]/70 via-[#0a152a]/75 to-[#050a14]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-300 sm:text-sm">
            Free Trading Resources
          </p>
          <h1 className="mt-3 text-3xl font-normal leading-snug tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Learn Cutting-Edge Trading Strategies
            <br />
            to Dominate the Markets
          </h1>
        </div>
      </section>

      {/* 2. Free Trading Videos and Tutorials */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
              Free Trading Videos and Tutorials
            </h2>
            <p className="mx-auto mt-4 max-w-4xl text-sm leading-relaxed text-gray-500">
              Your trading knowledge plays a huge role in shaping your success.
              Learning how to trade isn&apos;t rocket science and doesn&apos;t
              have to cost a fortune. In fact, you have access to plenty of our
              free trading videos, tutorials and other resources at Market Gain
              Academy. You can find content suitable for all levels (beginner to
              professional trader) to enhance your understanding of the
              financial markets, their strategies and available trading tools.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {QUESTION_BOXES.map((question) => (
              <div
                key={question}
                className="flex min-h-[84px] items-center justify-center rounded-xs bg-[#0f347a] px-6 py-5 text-center text-sm font-medium text-white shadow-xs transition hover:bg-[#154296]"
              >
                {question}
              </div>
            ))}
          </div>

          <div className="mt-4 flex min-h-[84px] items-center justify-center rounded-xs bg-[#16a34a] px-6 py-5 text-center text-sm font-medium text-white shadow-xs transition hover:bg-[#15803d]">
            Do you want to commit to learning to trade and get the best return
            on investment?
          </div>
        </div>
      </section>

      {/* 3. Trading Tutorials ( Tamil ) */}
      <section id="tutorials-grid" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
            Trading Tutorials ( Tamil )
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TUTORIAL_VIDEOS.map((video) =>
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

                  <div className="relative z-10 flex h-full items-center justify-center">
                    <div className="flex h-12 w-16 items-center justify-center rounded-xl bg-red-600 shadow-lg transition group-hover:scale-105 group-hover:bg-red-500">
                      <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7-11-7Z" />
                      </svg>
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-end bg-gradient-to-t from-black/75 to-transparent px-3 pb-2.5 pt-4 text-[10px] text-white">
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 rounded bg-black/75 px-2 py-1 text-[10px] font-medium text-white transition hover:bg-black"
                    >
                      <span>Watch on</span>
                      <span className="font-bold tracking-tight text-white">
                        YouTube
                      </span>
                    </a>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 4. Blog */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-normal tracking-tight text-gray-900 sm:text-4xl">
              Blog
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-gray-500">
              If you prefer to read up on trading education and gain knowledge
              from the written word, this free resource is for you. Our blog
              covers many topics from trading basics to advanced trading
              strategies and can help you become a better trader.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.title}
                className="overflow-hidden rounded-sm border border-gray-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative flex flex-col items-center justify-center border-b border-gray-100 bg-white px-4 py-6">
                  <span className="absolute right-3 top-3 rounded-full bg-[#0f347a] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    Market Gain Academy
                  </span>
                  <img
                    src={logo}
                    alt="Market Gain Academy"
                    className="mt-3 h-16 w-auto object-contain"
                  />
                  <p className="mt-3 text-center font-serif text-[10px] font-bold tracking-wide text-gray-800">
                    {post.title}
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs text-gray-400">{post.date}</p>
                  <h3 className="mt-2 text-sm font-bold leading-snug text-gray-900">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Dark CTA Strip */}
      <section className="w-full bg-[#0a1324] py-14 text-center text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-normal leading-snug tracking-tight text-white sm:text-3xl">
            Gain insight into the trading markets with our free trading
            <br className="hidden sm:inline" /> resources
          </h2>
          <div className="mt-7">
            <a
              href="#tutorials-grid"
              className="inline-block rounded-xs bg-[#16a34a] px-8 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#15803d]"
            >
              Click Here
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
