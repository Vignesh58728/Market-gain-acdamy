import { useState } from 'react'
import { TopBar } from './components/TopBar'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { FreeResourcesSection } from './components/FreeResourcesSection'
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
import { FreeResourcesPage } from './components/FreeResourcesPage'
import { SendMessageWidget } from './components/SendMessageWidget'
import { AdPopupModal } from './components/AdPopupModal'

function App() {
  const [activePage, setActivePage] = useState<'home' | 'about' | 'courses' | 'resources'>('home')

  const handleNavigate = (page: 'home' | 'about' | 'courses' | 'resources') => {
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
        ) : activePage === 'resources' ? (
          <FreeResourcesPage />
        ) : (
          <>
            <HeroSection />
            <FreeResourcesSection />
            <AboutSection />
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
      <Footer />
      <SendMessageWidget />
      <AdPopupModal />
    </div>
  )
}

export default App
