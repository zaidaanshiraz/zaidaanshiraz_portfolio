import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="nav-container">
        <a href="#" className="logo">&lt;/MZS&gt;</a>
        <nav>
          <ul className={`nav-menu ${open ? 'active' : ''}`}>
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#skills" className="nav-link">Skills</a></li>
            <li><a href="#experience" className="nav-link">Experience</a></li>
            <li><a href="#projects" className="nav-link">Projects</a></li>
            <li><a href="#certifications" className="nav-link">Certifications</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <i className={`fas ${open ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </header>
  )
}
