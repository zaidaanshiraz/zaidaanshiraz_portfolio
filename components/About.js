import { BarChart3, Cpu, ShieldCheck } from 'lucide-react'
import { AnimatedCounter, Reveal, SpotlightCard } from './motion/MotionPrimitives'

const STATS = [
  { target: 3, suffix: '', label: 'Industry Internships', sub: 'Blitz · Learner’s Byte · HostUp' },
  { target: 4, suffix: '', label: 'Flagship Systems', sub: 'RetailIQ · PulseRoute · CartLedger · DealLock' },
  { target: 102, suffix: '+', label: 'Automated Tests', sub: 'Pytest + GitHub Actions CI' },
  { target: 15, suffix: '+', label: 'Certifications', sub: 'Cloud · Data · AI · SQL' },
]

const PILLARS = [
  {
    num: '01',
    icon: Cpu,
    title: 'Data Warehousing & Hybrid RAG',
    desc: 'Medallion PostgreSQL star schemas paired with pgvector HNSW search, read-only SQL guardrails, and multi-provider AI failover.',
  },
  {
    num: '02',
    icon: BarChart3,
    title: 'Retail Finance & Operational BI',
    desc: 'SQL forensics, revenue leakage bridges, SLA failure decomposition, Power BI DAX measures, Metabase validation, and Streamlit apps.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Production Engineering & Cloud',
    desc: 'Async FastAPI backends, Next.js/React UI modules, pessimistic DB locking, multi-stage Docker containers, and Azure Container Apps.',
  },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Profile &amp; Engineering Philosophy</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Turning raw operational datasets and business bottlenecks into verified analytics, resilient APIs, and intuitive software
          </p>
        </Reveal>

        {/* Bento Top Row */}
        <div className="bento-about-top">
          <Reveal delay={0.05} className="bento-stats-grid">
            {STATS.map((s) => (
              <SpotlightCard key={s.label} className="stat-bento-card">
                <div className="stat-number">
                  <AnimatedCounter target={s.target} suffix={s.suffix} />
                </div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-sub">{s.sub}</div>
              </SpotlightCard>
            ))}
          </Reveal>

          <Reveal delay={0.12}>
            <SpotlightCard className="about-story-card" spotlightColor="rgba(99, 102, 241, 0.16)">
              <span className="story-kicker">End-to-End Builder</span>
              <p>
                I am a Computer Science (Data Science) engineer at{' '}
                <strong className="text-white">Atria Institute of Technology, Bengaluru</strong>,
                obsessed with building analytics and software systems that hold up under real-world
                messiness — broken tracking logs, join fan-outs, API outages, and flash-sale race
                conditions.
              </p>
              <p style={{ marginTop: '0.95rem' }}>
                Across my three internships, I delivered{' '}
                <strong className="text-white">5+ production React/Next.js UI modules</strong> at{' '}
                <strong className="text-cyan-300">HostUp Cloud Technologies</strong>, built an{' '}
                <strong className="text-white">AI automotive lead &amp; n8n automation capstone</strong>{' '}
                at <strong className="text-cyan-300">Learner&apos;s Byte</strong>, and analyzed{' '}
                <strong className="text-white">15,946 delivery records</strong> in SQL/Metabase and
                Excel plus a deployed Streamlit Group P&amp;L app at{' '}
                <strong className="text-cyan-300">Blitz Electric Mobility</strong>.
              </p>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Bento Bottom Row: 3 Value Pillars */}
        <div className="bento-pillars">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <Reveal key={pillar.num} delay={0.08 * (idx + 1)}>
                <SpotlightCard className="pillar-card">
                  <div className="pillar-top">
                    <div className="pillar-icon">
                      <Icon size={18} />
                    </div>
                    <span className="pillar-num">{pillar.num}</span>
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.desc}</p>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
