import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT_EXPO, Reveal, SpotlightCard } from './motion/MotionPrimitives'

const skillsData = {
  'Data & SQL Engineering': [
    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', level: 'Star Schema & pgvector' },
    { name: 'SQLite / ANSI SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg', level: 'CTEs & Window Functions' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', level: 'Core Language' },
    { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', level: 'ETL & Data Validation' },
    { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg', level: 'Numerical Computing' },
    { name: 'Excel Analytics', icon: '/icons/excel.svg', level: 'SUMPRODUCT & KPIs' },
  ],
  'AI, RAG & Automation': [
    { name: 'Hybrid RAG (pgvector)', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', level: 'HNSW + Text-to-SQL' },
    { name: 'Gemini / Groq / Ollama', icon: '/icons/gemini.svg', level: '4-Tier AI Failover' },
    { name: 'n8n Automation', icon: '/icons/n8n.svg', level: 'Webhooks & AI Workflows' },
    { name: 'Scikit-Learn / XGBoost', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg', level: 'SHAP & Isolation Forest' },
    { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', level: 'Deep Learning / CV' },
  ],
  'Backend & Full-Stack': [
    { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', level: 'Async REST APIs' },
    { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', level: 'App & Pages Router' },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', level: 'Interactive Dashboards' },
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', level: 'Type-Safe Full-Stack' },
    { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', level: 'Responsive UI Systems' },
    { name: 'Prisma ORM', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg', level: 'Schema & Queries' },
  ],
  'BI, Cloud & DevOps': [
    { name: 'Power BI (DAX)', icon: '/icons/powerbi.svg', level: 'Star Schema & Measures' },
    { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', level: 'Multi-Stage & Compose' },
    { name: 'Microsoft Azure', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', level: 'Container Apps' },
    { name: 'GitHub Actions', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg', level: 'CI/CD & GHCR' },
    { name: 'Pytest', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg', level: '102+ Automated Tests' },
    { name: 'Git & GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', level: 'PRs & Collaboration' },
  ],
}

export default function Skills() {
  const categories = Object.keys(skillsData)
  const [selectedCategory, setSelectedCategory] = useState(categories[0])

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Core Capabilities</span>
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle">
            Production data engineering, operational BI, applied AI, and cloud tooling used across my internships and flagship systems
          </p>
        </Reveal>

        <div className="tab-rail" role="tablist" aria-label="Skill categories">
          {categories.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`tab-pill ${active ? 'is-active' : ''}`}
              >
                {active ? (
                  <motion.span
                    layoutId="skillTabIndicator"
                    className="tab-pill-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                ) : null}
                <span className="tab-pill-label">{category}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="skills-grid"
          >
            {skillsData[selectedCategory].map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.045, duration: 0.35, ease: EASE_OUT_EXPO }}
              >
                <SpotlightCard className="skill-card">
                  <div className="skill-icon">
                    <img src={skill.icon} alt={skill.name} loading="lazy" />
                  </div>
                  <div className="skill-name">{skill.name}</div>
                  <div className="skill-level">{skill.level}</div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
