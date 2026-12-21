import { useState } from 'react'
import { TopBar } from './components/TopBar'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { FreeResourcesSection } from './components/FreeResourcesSection'
import { LiveMarketNewsSection } from './components/LiveMarketNewsSection'
import { CoursesAudienceSection } from './components/CoursesAudienceSection'
import { MainCoursesSection } from './components/MainCoursesSection'
import { CourseDetailsBoxesSection } from './components/CourseDetailsBoxesSection'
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
  | 'ebook'
  | 'trading-floor'
  | 'gallery'
  | 'testimonials'
  | 'contact'

function App() {
  const [activePage, setActivePage] = useState<PageKey>('home')

  const handleNavigate = (page: PageKey) => {
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <TopBar />
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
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
            <HeroSection />
            <LiveMarketNewsSection />
            <FreeResourcesSection />
            <AboutSection onViewMore={() => handleNavigate('about')} />
            <CoursesAudienceSection />
            <MainCoursesSection />
            <CourseDetailsBoxesSection />
            <GetStartedBanner />
            <TestimonialsSection />
            <EmiBannerSection />
            <TrainingDetailsBanner />
            <GoogleReviewsAndCtaSection />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
      <SendMessageWidget />
    </div>
  )
}

export default App
