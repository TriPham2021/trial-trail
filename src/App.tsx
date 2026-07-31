import { CrimesSection } from './components/CrimesSection'
import { FaqSection } from './components/FaqSection'
import { Hero } from './components/Hero'
import { QuotesSection } from './components/QuotesSection'
import { SiteHeader } from './components/SiteHeader'
import { SiteFooter } from './components/SiteFooter'
import { TimelineSection } from './components/TimelineSection'
import { VictimsSection } from './components/VictimsSection'

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#0b0b0b] text-zinc-100">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <CrimesSection />
        <VictimsSection />
        <TimelineSection />
        <QuotesSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
