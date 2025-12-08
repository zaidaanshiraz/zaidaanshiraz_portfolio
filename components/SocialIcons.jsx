import React from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'

// Reusable social icons component
// Props:
// - size: icon size in px (default 32)
// - className: additional wrapper classes
export default function SocialIcons({ size = 32, className = '' }) {
  const linkBase = 'transition transform duration-200 ease-in-out inline-flex items-center justify-center rounded-full border';
  const btnClasses = `${linkBase} w-12 h-12 bg-gray-800 border-gray-700 text-white hover:scale-110 hover:bg-blue-600`;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        aria-label="LinkedIn Profile"
        href="https://www.linkedin.com/in/zaidaanshiraz/"
        target="_blank"
        rel="noopener noreferrer"
        className={btnClasses}
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.35)' }}
      >
        <FaLinkedin size={size} color="#ffffff" />
      </a>

      <a
        aria-label="GitHub Profile"
        href="https://github.com/zaidaanshiraz"
        target="_blank"
        rel="noopener noreferrer"
        className={btnClasses}
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.35)' }}
      >
        <FaGithub size={size} color="#ffffff" />
      </a>

      <a
        aria-label="Send Email"
        href="mailto:YOUR_EMAIL_HERE"
        className={btnClasses}
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.35)' }}
      >
        <HiOutlineMail size={size} color="#ffffff" />
      </a>
    </div>
  )
}
