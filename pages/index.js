import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import FloatingContact from '../components/FloatingContact'

export default function Home() {
  useEffect(() => {
    // Intersection Observer for animations
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      })
    }, observerOptions)

    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => observer.observe(el))

    // Active nav links
    const sections = document.querySelectorAll('.section')
    const navLinks = document.querySelectorAll('.nav-link')
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.remove('active')
            if (link.getAttribute('href') && link.getAttribute('href').substring(1) === entry.target.id) {
              link.classList.add('active')
            }
          })
        }
      })
    }, { threshold: 0.5 })

    sections.forEach(section => sectionObserver.observe(section))

    // Certifications toggle (handled by button in DOM)
    const toggleCertsBtn = document.getElementById('toggle-certs')
    const moreCerts = document.getElementById('more-certs')
    if (toggleCertsBtn && moreCerts) {
      let certsVisible = false
      toggleCertsBtn.addEventListener('click', () => {
        certsVisible = !certsVisible
        if (certsVisible) {
          moreCerts.style.display = 'grid'
          toggleCertsBtn.textContent = 'Show Less'
        } else {
          moreCerts.style.display = 'none'
          toggleCertsBtn.textContent = 'Show All Certifications'
        }
      })
    }

    // Scroll to top
    const scrollTopBtn = document.getElementById('scrollTop')
    if (scrollTopBtn) {
      const onScroll = () => {
        if (window.scrollY > 300) scrollTopBtn.classList.add('show')
        else scrollTopBtn.classList.remove('show')
      }
      window.addEventListener('scroll', onScroll)
      scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
      return () => window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <div className="animated-bg" />
      <Navbar />
      <FloatingContact />
      <main>
        <Hero />
        <About />
        <Skills />
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header fade-in">
              <h2 className="section-title">Experience & Education</h2>
              <p className="section-subtitle">My professional journey and academic background</p>
            </div>
            <div className="timeline">
              <div className="timeline-item fade-in">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-date">Aug 2025 - Present</div>
                  <h3 className="timeline-title">Software Developer Internship</h3>
                  <div className="timeline-company">Hostup Cloud Technologies Private Limited</div>
                  <p>Working on innovative cloud solutions and software development projects.</p>
                </div>
              </div>
              <div className="timeline-item fade-in">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-date">Jan 2025 - May 2025</div>
                  <h3 className="timeline-title">Artificial Intelligence Internship</h3>
                  <div className="timeline-company">Edunet Foundation (Remote)</div>
                  <ul>
                    <li>Full-stack Developer (MERN)</li>
                    <li>Artificial Intelligence (Stable Diffusion & ComfyUI)</li>
                    <li>Multiclass Animal Classification Model (Python, TensorFlow)</li>
                  </ul>
                </div>
              </div>
              <div className="timeline-item fade-in">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-date">Dec 2022 – Currently Pursuing</div>
                  <h3 className="timeline-title">Bachelor of Engineering - Computer Science (Data Science)</h3>
                  <div className="timeline-company">Atria Institute of Technology, Bangalore</div>
                  <p>Specializing in Data Science with focus on machine learning, AI, and statistical analysis.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Projects />
        <section id="certifications" className="section">
          <div className="container">
            <div className="section-header fade-in">
              <h2 className="section-title">Certifications</h2>
              <p className="section-subtitle">Professional certifications and achievements that validate my expertise</p>
            </div>
            <div className="certs-grid">
              <div className="cert-card fade-in">
                <div className="cert-icon"><i className="fas fa-robot" /></div>
                <div className="cert-info"><h4>Google AI Essentials</h4><p>Google</p></div>
              </div>
              <div className="cert-card fade-in">
                <div className="cert-icon"><i className="fas fa-cogs" /></div>
                <div className="cert-info"><h4>DevOps 101</h4><p>PhysicsWallah</p></div>
              </div>
              <div className="cert-card fade-in">
                <div className="cert-icon"><i className="fas fa-database" /></div>
                <div className="cert-info"><h4>RDBMS PostgreSQL Training</h4><p>IIT Bombay</p></div>
              </div>
            </div>
            <div id="more-certs" className="certs-grid">
              {/* hidden extra certs (migrated from original) */}
            </div>
            <button id="toggle-certs" className="show-more-btn">Show All Certifications</button>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />

      <button className="scroll-top" id="scrollTop">
        <i className="fas fa-arrow-up" />
      </button>
    </>
  )
}
