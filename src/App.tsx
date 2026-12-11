import type { ComponentType } from 'react'
import { useEffect } from 'react'
import { useReveal } from './lib/hooks'
import { useRoute } from './lib/router'
import { Nav } from './components/Nav'
import { Ticker } from './components/Ticker'
import { Hero } from './components/Hero'
import { Pipeline } from './components/Pipeline'
import { Logos } from './components/Logos'
import { Problem } from './components/Problem'
import { Reliability } from './components/Reliability'
import { StackSection } from './components/StackSection'
import { Command } from './components/Command'
import { StatsBand } from './components/StatsBand'
import { Customers } from './components/Customers'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { ProductPage } from './pages/Product'
import { HowItWorksPage } from './pages/HowItWorks'
import { RuntimePage } from './pages/Runtime'
import { PricingPage } from './pages/Pricing'
import { DocsPage } from './pages/Docs'
import { NotFoundPage } from './pages/NotFound'
import { DesignSystemPage } from './pages/DesignSystem'

const routes: Record<string, { page: ComponentType; title: string }> = {
  '/': { page: Home, title: 'One control plane for every agent you run' },
  '/product': { page: ProductPage, title: 'Product' },
  '/how-it-works': { page: HowItWorksPage, title: 'How it works' },
  '/runtime': { page: RuntimePage, title: 'Runtime' },
  '/pricing': { page: PricingPage, title: 'Pricing' },
  '/docs': { page: DocsPage, title: 'Docs' },
  '/design-system': { page: DesignSystemPage, title: 'Design system' },
}

function Home() {
  return (
    <>
      <Ticker />
      <Hero />
      <Pipeline />
      <Logos />
      <Problem />
      <Reliability />
      <StackSection />
      <Command />
      <StatsBand />
      <Customers />
      <FAQ />
      <FinalCTA />
    </>
  )
}

export default function App() {
  const path = useRoute()
  const route = routes[path]
  const Page = route?.page ?? NotFoundPage
  const sheetRef = useReveal<HTMLDivElement>(path)

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' })
    })
    return () => cancelAnimationFrame(frame)
  }, [path])

  useEffect(() => {
    document.title = route
      ? route.title === 'One control plane for every agent you run'
        ? `Signal — ${route.title}`
        : `${route.title} — Signal`
      : 'Not found — Signal'
  }, [path, route])

  return (
    <div className="sheet" ref={sheetRef}>
      {path !== '/design-system' && <Nav path={path} />}
      <main>
        <Page />
      </main>
      <Footer />
    </div>
  )
}
