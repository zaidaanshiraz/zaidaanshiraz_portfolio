import React from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'

export default function SocialIcons({ size = 22, className = '' }) {
  const btnClasses =
    'transition-all duration-200 inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:scale-105 hover:border-cyan-400/70 hover:bg-cyan-500/15 hover:text-white shadow-lg shadow-black/30'

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        aria-label="LinkedIn Profile"
        href="https://www.linkedin.com/in/zaidaanshiraz/"
        target="_blank"
        rel="noopener noreferrer"
        className={btnClasses}
        title="LinkedIn — zaidaanshiraz"
      >
        <FaLinkedin size={size} />
      </a>

      <a
        aria-label="GitHub Profile"
        href="https://github.com/zaidaanshiraz"
        target="_blank"
        rel="noopener noreferrer"
        className={btnClasses}
        title="GitHub — zaidaanshiraz"
      >
        <FaGithub size={size} />
      </a>

      <a
        aria-label="Send Email"
        href="mailto:zaidaanshiraz8@gmail.com"
        className={btnClasses}
        title="Email — zaidaanshiraz8@gmail.com"
      >
        <HiOutlineMail size={size} />
      </a>
    </div>
  )
}
