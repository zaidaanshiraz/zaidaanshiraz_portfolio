import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Cloud, Cpu, Database, Layers } from 'lucide-react'
import SocialIcons from './SocialIcons'
import { EASE_OUT_EXPO } from './motion/MotionPrimitives'

const ROLES = [
  'Data & Analytics Engineer',
  'Applied AI & Hybrid RAG Builder',
  'Full-Stack Software Developer',
  'SQL & BI Systems Architect',
]

const ORBIT_BADGES = [
  { icon: Database, label: 'PostgreSQL + pgvector', pos: 'orbit-tl', delay: 0 },
  { icon: Cpu, label: 'Hybrid RAG · 4-Tier AI', pos: 'orbit-tr', delay: 0.6 },
  { icon: Cloud, label: 'Docker · Azure Apps', pos: 'orbit-bl', delay: 1.2 },
  { icon: Layers, label: 'FastAPI · Next.js 16', pos: 'orbit-br', delay: 1.8 },
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-container">
          {/* Left Column */}
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            <motion.div
              className="hero-status-pill"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.45 }}
            >
              <span className="status-dot" />
              <span>B.E. CSE (Data Science) · Bengaluru, India</span>
            </motion.div>

            <h1 className="hero-title">
              Mohammed Zaidaan{' '}
              <span className="hero-title-accent">Shiraz</span>
            </h1>

            <div className="hero-role-rotator" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={ROLES[roleIdx]}
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className="hero-subtitle"
                >
                  {ROLES[roleIdx]}
                </motion.h2>
              </AnimatePresence>
            </div>

            <p className="hero-description">
              Designing end-to-end retail data warehouses, fail-safe Hybrid RAG copilots,
              last-mile SLA analytics, and production web software. Proven across hands-on
              internships at{' '}
              <strong className="text-slate-100">Blitz Electric Mobility</strong>,{' '}
              <strong className="text-slate-100">Learner&apos;s Byte</strong>, and{' '}
              <strong className="text-slate-100">HostUp Cloud Technologies</strong>.
            </p>

            <div className="hero-cta">
              <motion.a
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="btn btn-primary"
              >
                <span>Explore Flagship Work</span>
                <ArrowRight size={16} />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#experience"
                className="btn btn-secondary"
              >
                Internship Journey
              </motion.a>
            </div>

            <div className="hero-highlights">
              <div className="highlight-chip">
                <span className="chip-val">3</span>
                <span className="chip-lbl">Tech Internships</span>
              </div>
              <div className="highlight-chip">
                <span className="chip-val">4</span>
                <span className="chip-lbl">Retail &amp; AI Systems</span>
              </div>
              <div className="highlight-chip">
                <span className="chip-val">102+</span>
                <span className="chip-lbl">Passing Tests</span>
              </div>
            </div>

            <div className="social-links" style={{ marginTop: '1.75rem' }}>
              <SocialIcons />
            </div>
          </motion.div>

          {/* Right Column: Interactive Portrait + Floating Tech HUD */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_OUT_EXPO }}
          >
            <div className="hero-stage">
              <div className="hero-ring ring-outer" />
              <div className="hero-ring ring-inner" />

              <div className="hero-image-container">
                <div className="hero-image-bg" />
                <img
                  src="/1731257284862.jpg"
                  alt="Mohammed Zaidaan Shiraz"
                  loading="eager"
                />
              </div>

              {ORBIT_BADGES.map((badge) => {
                const Icon = badge.icon
                return (
                  <motion.div
                    key={badge.label}
                    className={`orbit-badge ${badge.pos}`}
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 4.4,
                      delay: badge.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Icon size={13} className="text-cyan-400" />
                    <span>{badge.label}</span>
                  </motion.div>
                )
              })}
            </div>

            <motion.div
              className="hero-hud-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease: EASE_OUT_EXPO }}
            >
              <div className="hud-header">
                <CheckCircle2 size={14} className="text-emerald-400" />
                <span>Verified Engineering Snapshot</span>
              </div>
              <div className="hud-grid">
                <div>
                  <span className="hud-k">Warehouse</span>
                  <span className="hud-v">51.2K Rows · $12.6M</span>
                </div>
                <div>
                  <span className="hud-k">Ops Audit</span>
                  <span className="hud-v">15.9K Blitz Orders</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
