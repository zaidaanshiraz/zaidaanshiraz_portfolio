import SocialIcons from './SocialIcons'

export default function Contact(){
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">Ready to start a conversation? I'm always open to discussing new opportunities and ideas</p>
        </div>
        <div className="contact-content fade-in">
          <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out!</p>
          <div className="contact-info">
            <div className="contact-item">
              <i className="fas fa-map-marker-alt" />
              <span>Bangalore, India</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone" />
              <a href="tel:+917829416547">+91-7829416547</a>
            </div>
            <div className="contact-item">
              <i className="fas fa-envelope" />
              <a href="mailto:zaidaanshiraz8@gmail.com">zaidaanshiraz8@gmail.com</a>
            </div>
          </div>
          <div className="hero-cta">
            <a href="mailto:YOUR_EMAIL_HERE" className="btn btn-primary">Send Message</a>
            <a href="https://www.linkedin.com/in/YOUR_USERNAME_HERE" target="_blank" rel="noreferrer" className="btn btn-secondary">Connect on LinkedIn</a>
          </div>
          <div className="mt-6 flex justify-center">
            <SocialIcons />
          </div>
        </div>
      </div>
    </section>
  )
}
