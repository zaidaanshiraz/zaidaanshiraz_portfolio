import { useEffect, useRef } from 'react'

export default function Hero() {
  const typingRef = useRef(null)

  useEffect(() => {
    const typingElement = typingRef.current
    const texts = ['AI Developer', 'Full Stack Developer', 'Data Science Student', 'Problem Solver']
    let textIndex = 0
    let charIndex = 0
    let isDeleting = false

    function typeText() {
      const currentText = texts[textIndex]
      if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1)
        charIndex--
      } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1)
        charIndex++
      }

      let typeSpeed = isDeleting ? 50 : 100

      if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000
        isDeleting = true
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        textIndex = (textIndex + 1) % texts.length
        typeSpeed = 500
      }

      setTimeout(typeText, typeSpeed)
    }

    const timer = setTimeout(typeText, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-container">
          <div className="hero-content slide-in-left">
            <div className="hero-greeting">Hello, I'm</div>
            <h1 className="hero-title">Mohammed Zaidaan Shiraz</h1>
            <h2 className="hero-subtitle">
              <span id="typing-text" ref={typingRef}></span>
              <span className="typing-cursor" />
            </h2>
            <p className="hero-description">A passionate Computer Science student specializing in Data Science, with hands-on experience in full-stack web development and generative AI. I love building efficient solutions and creating engaging user experiences.</p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="#projects" className="btn btn-secondary">View My Work</a>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/mohammed-zaidaan-shiraz-89a234268/" target="_blank" rel="noreferrer" className="social-link linkedin" data-icon="💼"></a>
              <a href="https://github.com/zaidaanshiraz" target="_blank" rel="noreferrer" className="social-link github" data-icon="🐙"></a>
              <a href="mailto:zaidaanshiraz8@gmail.com" className="social-link email" data-icon="✉️"></a>
            </div>
          </div>
          <div className="hero-image slide-in-right">
            <div className="hero-image-container">
              <div className="hero-image-bg" />
              <img src="https://media.licdn.com/dms/image/v2/D5603AQFzweUqO81osA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1731257284862?e=1758758400&v=beta&t=xcCkPR2GpFptls2D8JhII5DZvXDgI04xXD7dPZqEntk" alt="Mohammed Zaidaan Shiraz" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
