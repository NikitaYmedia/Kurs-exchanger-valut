import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Trends from './components/Trends'
import About from './components/About'
import Faq from './components/Faq'
import MobileApp from './components/MobileApp'
import Footer from './components/Footer'
import RatesProvider from '../shared/context/RatesProvider'
import RatesTicker from './components/RatesTicker'
import { useReveal } from './hooks/useReveal'
import './styles/animations.css'

function App() {
  useReveal()

  return (
    <RatesProvider>
      <Header />
      <main>
        <Hero />
        <RatesTicker />
        <Features />
        <HowItWorks />
        <Trends />
        <About />
        <MobileApp />
        <Faq />
      </main>
      <Footer />
    </RatesProvider>
  )
}

export default App
