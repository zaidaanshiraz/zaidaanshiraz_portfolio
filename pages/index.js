import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import FloatingContact from '../components/FloatingContact'
import CertificatesSection from '../components/CertificatesSection'
import { AmbientCanvas, ScrollProgressBar } from '../components/motion/MotionPrimitives'

export default function Home() {
  const [activeSection, setActiveSection] = useState('')
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    )

    sections.forEach((sec) => sectionObserver.observe(sec))

    const onScroll = () => setShowScrollTop(window.scrollY > 360)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      sectionObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <ScrollProgressBar />
      <AmbientCanvas />
      <Navbar activeSection={activeSection} />
      <FloatingContact />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <CertificatesSection />
        <Contact />
      </main>

      <Footer />

      <button
        className={`scroll-top ${showScrollTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        type="button"
      >
        <ArrowUp size={18} />
      </button>
    </>
  )
}
