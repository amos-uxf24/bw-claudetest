import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Brands from './components/Brands'
import Process from './components/Process'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Brands />
        <Process />
      </main>
      <Footer />
    </div>
  )
}
