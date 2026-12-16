import { TopBar } from './components/TopBar'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { FreeResourcesSection } from './components/FreeResourcesSection'
import { SendMessageWidget } from './components/SendMessageWidget'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />
        <FreeResourcesSection />
      </main>
      <SendMessageWidget />
    </div>
  )
}

export default App
