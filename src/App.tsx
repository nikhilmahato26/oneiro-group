import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Divisions from './components/Divisions'
import WhyChoose from './components/WhyChoose'
import Process from './components/Process'
import Stats from './components/Stats'
import Coverage from './components/Coverage'
import Fleet from './components/Fleet'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Divisions />
        <WhyChoose />
        <Process />
        <Stats />
        <Coverage />
        <Fleet />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
