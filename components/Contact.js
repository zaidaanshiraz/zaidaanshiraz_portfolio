import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import SocialIcons from './SocialIcons'
import { Reveal, SpotlightCard } from './motion/MotionPrimitives'

const EMAIL = 'zaidaanshiraz8@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Open to analytics, data engineering, applied AI, and full-stack software engineering roles
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <SpotlightCard className="contact-card" spotlightColor="rgba(34, 211, 238, 0.16)">
            <p className="text-slate-300" style={{ maxWidth: '560px', margin: '0 auto' }}>
              Want to walk through my retail data warehouse architecture, test a live Hybrid RAG demo,
              or discuss an upcoming opportunity? I&apos;d love to connect.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={16} className="text-cyan-400" />
                <span>Bengaluru, India</span>
              </div>
              <div className="contact-item">
                <Phone size={16} className="text-cyan-400" />
                <a href="tel:+917829416547">+91-7829416547</a>
              </div>
              <div className="contact-item">
                <Mail size={16} className="text-cyan-400" />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>

            <div className="hero-cta" style={{ justifyContent: 'center', marginBottom: '1.5rem' }}>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${EMAIL}`}
                className="btn btn-primary"
              >
                <Mail size={15} />
                <span>Send Email</span>
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-secondary"
              >
                {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.linkedin.com/in/zaidaanshiraz/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                LinkedIn
              </motion.a>
            </div>

            <div className="mt-4 flex justify-center">
              <SocialIcons />
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}
