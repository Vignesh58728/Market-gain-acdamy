import { useEffect, useState } from 'react'
import { TopBar } from './components/TopBar'
import { Navbar } from './components/Navbar'
import { LiveMarketTicker } from './components/LiveMarketTicker'
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { FreeResourcesSection } from './components/FreeResourcesSection'
import { LiveMarketNewsSection } from './components/LiveMarketNewsSection'
import { MainCoursesSection } from './components/MainCoursesSection'
import { GetStartedBanner } from './components/GetStartedBanner'
import { TestimonialsSection } from './components/TestimonialsSection'
import { EmiBannerSection } from './components/EmiBannerSection'
import { TrainingDetailsBanner } from './components/TrainingDetailsBanner'
import { GoogleReviewsAndCtaSection } from './components/GoogleReviewsAndCtaSection'
import { Footer } from './components/Footer'
import { AboutPage } from './components/AboutPage'
import { CoursesPage } from './components/CoursesPage'
import { CourseDetailPage } from './components/CourseDetailPage'
import { FreeResourcesPage } from './components/FreeResourcesPage'
import { MarketViewPage } from './components/MarketViewPage'
import { EbookPage } from './components/EbookPage'
import { TradingFloorPage } from './components/TradingFloorPage'
import { GalleryPage } from './components/GalleryPage'
import { TestimonialsPage } from './components/TestimonialsPage'
import { ContactPage } from './components/ContactPage'
import { SendMessageWidget } from './components/SendMessageWidget'

type PageKey =
  | 'home'
  | 'about'
  | 'courses'
  | 'beginner-stock'
  | 'price-action'
  | 'options-mastery'
  | 'live-mentorship'
  | 'resources'
  | 'market'
  | 'ebook'
  | 'trading-floor'
  | 'gallery'
  | 'testimonials'
  | 'contact'

const PAGE_TITLES: Record<PageKey, string> = {
  home: 'Market Gain Academy | Stock Market Training & Live Trading Floor',
  about: 'About Us | Market Gain Academy',
  courses: 'Courses | Market Gain Academy',
  'beginner-stock': 'Beginner Stock Market Course | Market Gain Academy',
  'price-action': 'Price Action Trading Course | Market Gain Academy',
  'options-mastery': 'Options Trading Mastery | Market Gain Academy',
  'live-mentorship': 'Live Trading Mentorship | Market Gain Academy',
  resources: 'Free Trading Resources | Market Gain Academy',
  market: 'Sensex & Nifty Live Chart | Market Gain Academy',
  ebook: 'E-Books | Market Gain Academy',
  'trading-floor': 'Trading Floor | Market Gain Academy',
  gallery: 'Gallery | Market Gain Academy',
  testimonials: 'Testimonials | Market Gain Academy',
  contact: 'Contact Us | Market Gain Academy',
}

function getInitialPage(): PageKey {
  const hash = window.location.hash.replace('#', '') as PageKey
  return hash in PAGE_TITLES ? hash : 'home'
}

function App() {
  const [activePage, setActivePage] = useState<PageKey>(getInitialPage)

  useEffect(() => {
    document.title = PAGE_TITLES[activePage]
  }, [activePage])

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageKey
      if (hash in PAGE_TITLES) {
        setActivePage(hash)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleNavigate = (page: PageKey) => {
    setActivePage(page)
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <TopBar />
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <LiveMarketTicker onSelectMarket={() => handleNavigate('market')} />
      <main>
        {activePage === 'about' ? (
          <AboutPage />
        ) : activePage === 'courses' ? (
          <CoursesPage />
        ) : activePage === 'beginner-stock' ||
          activePage === 'price-action' ||
          activePage === 'options-mastery' ||
          activePage === 'live-mentorship' ? (
          <CourseDetailPage key={activePage} courseSlug={activePage} />
        ) : activePage === 'resources' ? (
          <FreeResourcesPage />
        ) : activePage === 'market' ? (
          <MarketViewPage />
        ) : activePage === 'ebook' ? (
          <EbookPage />
        ) : activePage === 'trading-floor' ? (
          <TradingFloorPage />
        ) : activePage === 'gallery' ? (
          <GalleryPage />
        ) : activePage === 'testimonials' ? (
          <TestimonialsPage />
        ) : activePage === 'contact' ? (
          <ContactPage />
        ) : (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <LiveMarketNewsSection />
            <FreeResourcesSection />
            <AboutSection onViewMore={() => handleNavigate('about')} />
            <MainCoursesSection />
            <GetStartedBanner onGetStarted={() => handleNavigate('courses')} />
            <TestimonialsSection />
            <EmiBannerSection />
            <TrainingDetailsBanner />
            <GoogleReviewsAndCtaSection />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsAppButton />
      <SendMessageWidget />
    </div>
  )
}

export default App
