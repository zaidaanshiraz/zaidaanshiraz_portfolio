import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useSpring } from 'framer-motion'

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1]

/**
 * Top hairline reading-progress bar driven by Framer Motion spring physics.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress-bar"
      style={{ scaleX, transformOrigin: '0% 50%' }}
    />
  )
}

/**
 * Layered obsidian aurora + subtle dot-grid backdrop with slow organic drift.
 */
export function AmbientCanvas() {
  return (
    <div className="ambient-canvas" aria-hidden="true">
      <div className="ambient-grid" />
      <motion.div
        className="ambient-orb orb-cyan"
        animate={{ x: [0, 36, -18, 0], y: [0, 22, -16, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-orb orb-indigo"
        animate={{ x: [0, -32, 20, 0], y: [0, -24, 18, 0], scale: [1, 0.94, 1.07, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-orb orb-emerald"
        animate={{ x: [0, 24, -24, 0], y: [0, -18, 14, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/**
 * Viewport-triggered smooth reveal block.
 */
export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Cursor-tracking glassmorphic Spotlight Card (Linear / Vercel style).
 */
export function SpotlightCard({ children, className = '', spotlightColor = 'rgba(34, 211, 238, 0.14)' }) {
  const cardRef = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0, active: false })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`spotlight-card ${className}`}
    >
      <div
        className="spotlight-glow"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="spotlight-inner">{children}</div>
    </div>
  )
}

/**
 * Smooth numeric counter that animates once when scrolled into view.
 */
export function AnimatedCounter({ target, suffix = '', duration = 1200 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let startTime = null
    let frameId

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, target, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}
