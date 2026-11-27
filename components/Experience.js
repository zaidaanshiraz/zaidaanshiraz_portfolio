import { Briefcase, ExternalLink, GraduationCap } from 'lucide-react'
import { Reveal, SpotlightCard } from './motion/MotionPrimitives'

const experienceItems = [
  {
    period: 'Jun 2026 – Aug 2026',
    role: 'Technology Intern — Operational & Financial Analytics',
    company: 'Blitz Electric Mobility',
    location: 'Remote · Indonesia Operations',
    badge: 'Analytics & BI',
    kind: 'work',
    accent: 'rgba(34, 211, 238, 0.14)',
    metrics: ['15,946 Orders (73 Cols)', '9,000+ P&L Rows', 'Metabase #22 & #8'],
    summary:
      'Owned Operational Failure Decomposition for last-mile delivery SLAs and built an interactive Group P&L financial reporting prototype.',
    bullets: [
      'Analyzed 15,946 operational delivery records (73 columns) in Excel (COUNTIF, COUNTIFS, SUMPRODUCT) and SQL/Metabase across Pickup (60m), Drop-off (120m), and E2E SLA stages, converting UTC timestamps to WIB (CONVERT_TZ).',
      'Audited order status codes (Delivered 11, Pickup Failed 8, Rerouted 16, Cancelled 15) and investigated a 2.25 pp delivery success mismatch across Metabase reports (66.21% vs 63.96%) by standardizing SQL filters & denominators.',
      'Built and deployed a Python/Streamlit Group P&L Dashboard prototype over a 9,000+ row SharePoint workbook and evaluated SharePoint-to-Lark Base synchronization workflows.',
    ],
    tech: ['SQL', 'Metabase', 'Microsoft Excel', 'Python', 'Streamlit', 'SharePoint', 'Lark Base'],
    link: {
      label: 'Streamlit Group P&L Prototype',
      url: 'https://group-pl-dashboard-kpddn9eorddiondpn3abu9.streamlit.app/',
    },
  },
  {
    period: 'Jan 2026 – May 2026',
    role: 'AI Research & Development Intern',
    company: "Learner's Byte",
    location: 'Bengaluru, India',
    badge: 'Generative AI & ETL',
    kind: 'work',
    accent: 'rgba(139, 92, 246, 0.15)',
    metrics: ['1 Completed AI Capstone', '5 Functional Modules', 'n8n + Groq Llama 3'],
    summary:
      'Built generative AI workflows, low-code n8n ETL automations, and an AI-powered automotive lead management & recommendation system.',
    bullets: [
      'Engineered an AI-Powered Automotive Lead Management & Recommendation System using n8n webhooks, Groq API (Llama 3), Google Sheets sync, and a Chart.js frontend across 5 modules: lead intake, AI vehicle recommendation, comparison, lead scoring, and analytics.',
      'Cleaned, transformed, and validated datasets using Python & Pandas and automated structured reporting pipelines with n8n.',
      'Applied structured JSON, zero-shot, and few-shot prompting; explored Notion AI inbox automation; completed multi-language OOP assignments in Python, Java, and C# via CodeXpert.',
    ],
    tech: ['n8n', 'Groq API (Llama 3)', 'Python', 'Pandas', 'Chart.js', 'Google Sheets API', 'REST / Webhooks', 'Java / C#'],
    link: {
      label: 'AI Automotive Capstone Repo',
      url: 'https://github.com/zaidaanshiraz/-AI-Automotive-Recommendation-and-Lead-Automation-System',
    },
  },
  {
    period: 'Aug 2025 – Oct 2025',
    role: 'Software Development Engineer Intern',
    company: 'HostUp Cloud Technologies Pvt. Ltd.',
    location: 'Bengaluru, India',
    badge: 'Full-Stack SDE',
    kind: 'work',
    accent: 'rgba(16, 185, 129, 0.14)',
    metrics: ['2 Production Apps', '5+ UI Modules Shipped', 'REST APIs & Git PRs'],
    summary:
      'Contributed production frontend modules, API integrations, and collaborative GitHub workflows across two core corporate web applications.',
    bullets: [
      'Delivered 5+ production UI modules across HUC-MAIN (Reusable Footer, News Page, Hosted Private Cloud, Domain Registration) and HUC-STATUS (Admin Incident History).',
      'Built responsive React, Next.js, TypeScript, and Tailwind CSS interfaces with search, filtering, pagination, and dynamic JSON API rendering.',
      'Debugged REST APIs with Postman, resolved multi-developer GitHub merge conflicts, gained exposure to Prisma ORM backend integration, and assisted with physical Ethernet server infrastructure labeling.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'Bun', 'Postman', 'Git / GitHub'],
  },
  {
    period: 'Jan 2025 – May 2025',
    role: 'Artificial Intelligence Intern',
    company: 'Edunet Foundation',
    location: 'Remote',
    badge: 'ML & Full-Stack',
    kind: 'work',
    accent: 'rgba(245, 158, 11, 0.14)',
    metrics: ['90-Species Vision Model', 'MERN Stack', 'ComfyUI'],
    summary:
      'Built full-stack MERN modules alongside deep learning computer vision and generative AI optimization workflows.',
    bullets: [
      'Trained a 90-class Animal Classification deep learning model using TensorFlow, Keras, and MobileNetV2 transfer learning.',
      'Optimized Stable Diffusion & ComfyUI generative pipelines and built full-stack MERN components.',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'React', 'Node.js', 'MongoDB', 'ComfyUI'],
  },
  {
    period: 'Dec 2022 – 2026',
    role: 'B.E. in Computer Science & Engineering (Data Science)',
    company: 'Atria Institute of Technology',
    location: 'Bengaluru, India',
    badge: 'Education',
    kind: 'edu',
    accent: 'rgba(99, 102, 241, 0.15)',
    metrics: ['Data Science Specialization', 'SQL · ML · Cloud'],
    summary:
      'Undergraduate engineering degree focused on relational data modeling, SQL analytics, Python engineering, applied AI/RAG, and cloud containerization.',
    bullets: [
      'Applied coursework across DBMS, Data Warehousing, Machine Learning, Distributed Systems, and Modern Full-Stack Engineering.',
    ],
    tech: ['Data Science', 'DBMS & SQL', 'Machine Learning', 'Software Engineering'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Career Trajectory</span>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-subtitle">
            Hands-on delivery across operational last-mile analytics, generative AI automation, and production software engineering
          </p>
        </Reveal>

        <div className="timeline-rail">
          <div className="timeline-spine" aria-hidden="true" />
          {experienceItems.map((item, idx) => (
            <Reveal key={`${item.company}-${item.period}`} delay={idx * 0.06} className="timeline-entry">
              <div className={`timeline-node ${item.kind === 'edu' ? 'node-edu' : ''}`} aria-hidden="true">
                {item.kind === 'edu' ? <GraduationCap size={14} /> : <Briefcase size={13} />}
              </div>

              <SpotlightCard className="exp-card" spotlightColor={item.accent}>
                <div className="exp-card-top">
                  <div>
                    <div className="exp-meta-row">
                      <span className="exp-period">{item.period}</span>
                      <span className="exp-badge">{item.badge}</span>
                    </div>
                    <h3 className="exp-role">{item.role}</h3>
                    <div className="exp-company">
                      <span>{item.company}</span>
                      <span className="exp-dot">•</span>
                      <span className="exp-location">{item.location}</span>
                    </div>
                  </div>

                  <div className="exp-metrics">
                    {item.metrics.map((m) => (
                      <span key={m} className="exp-metric-pill">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="exp-summary">{item.summary}</p>

                <ul className="exp-bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="exp-footer">
                  <div className="exp-tech-row">
                    {item.tech.map((t) => (
                      <span key={t} className="exp-tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  {item.link ? (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-link"
                    >
                      <span>{item.link.label}</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : null}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
