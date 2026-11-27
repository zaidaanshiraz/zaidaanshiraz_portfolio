import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Sparkles, X } from 'lucide-react'

const navItems = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Stack', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export default function Navbar({ activeSection = '' }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav-shell ${scrolled ? 'nav-shell-scrolled' : ''}`}>
      <div className={`nav-pill ${scrolled ? 'nav-pill-scrolled' : ''}`}>
        <a href="#" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-bracket">&lt;</span>MZS<span className="logo-bracket">/&gt;</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                className={`nav-item ${isActive ? 'is-active' : ''}`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeNavPill"
                    className="nav-active-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="nav-item-text">{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="nav-cta-wrap">
          <a href="#projects" className="nav-cta-btn">
            <Sparkles size={13} />
            <span>Flagship Work</span>
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          type="button"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mobile-nav-drawer"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
