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
import { SendMessageWidget } from './components/SendMessageWidget'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />
        <FreeResourcesSection />
        <AboutSection />
        <CoursesAudienceSection />
        <MainCoursesSection />
        <CourseDetailsBoxesSection />
        <GetStartedBanner />
        <TestimonialsSection />
        <EmiBannerSection />
      </main>
      <SendMessageWidget />
    </div>
  )
}

export default App
