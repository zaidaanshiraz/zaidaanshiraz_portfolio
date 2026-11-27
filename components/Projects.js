import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Star } from 'lucide-react'
import { EASE_OUT_EXPO, Reveal, SpotlightCard } from './motion/MotionPrimitives'

const PROJECT_LINKS = {
  retailiq: {
    github: 'https://github.com/zaidaanshiraz/RetailIQ-Retail-Data-Warehouse-and-Hybrid-RAG-Assistant',
    liveDemo: 'https://retailiq-web.calmbeach-d7d4bd69.centralindia.azurecontainerapps.io',
  },
  pulseroute: {
    github: 'https://github.com/zaidaanshiraz/PulseRoute-Last-Mile-SLA-Forensics-AI-Operations-Copilot',
    liveDemo: 'https://pulseroute-api.calmbeach-d7d4bd69.centralindia.azurecontainerapps.io',
  },
  cartledger: {
    github: 'https://github.com/zaidaanshiraz/CartLedger-E-Commerce-Pricing-Guardrail-Simulator-Revenue-Leakage-Intelligence',
    liveDemo: 'https://cartledger-api.calmbeach-d7d4bd69.centralindia.azurecontainerapps.io',
  },
  deallock: {
    github: 'https://github.com/zaidaanshiraz/deallock',
    liveDemo: null,
  },
}

const flagshipProjects = [
  {
    id: 'retailiq',
    rank: 'TOP #1 · FLAGSHIP',
    accent: 'cyan',
    spotlight: 'rgba(34, 211, 238, 0.16)',
    filterTags: ['Top 3', 'AI & RAG', 'Data & SQL'],
    image: '/projects/retailiq.jpg',
    title: 'RetailIQ — Retail Data Warehouse & Hybrid RAG Platform',
    datasetBadge: 'Real Public Dataset · 51,290 Orders',
    pipeline: ['51K CSV', 'Postgres Star Schema', 'pgvector + Read-Only SQL', '4-Tier AI Failover', 'Azure'],
    description:
      'Modeled 51,290 Global Superstore order lines ($12.64M revenue, 7 markets) into a 3-layer PostgreSQL 16 star schema with 100% revenue reconciliation. Built a read-only Hybrid RAG Copilot combining guardrailed Text-to-SQL with pgvector HNSW + Full-Text RRF search and automatic failover across Gemini, Groq, OpenRouter, and Ollama.',
    metrics: [
      { value: '51,290', label: 'Reconciled Rows' },
      { value: '$12.64M', label: 'Verified Revenue' },
      { value: '4-Tier', label: 'AI Failover' },
      { value: '0', label: 'Orphan Keys' },
    ],
    tags: ['PostgreSQL 16', 'pgvector', 'Hybrid RAG', 'Next.js 16', 'TypeScript', 'Python ETL', 'Docker', 'Azure'],
    githubUrl: PROJECT_LINKS.retailiq.github,
    liveUrl: PROJECT_LINKS.retailiq.liveDemo,
    liveLabel: 'Live on Azure',
    featuredTopThree: true,
  },
  {
    id: 'pulseroute',
    rank: 'TOP #2 · SUPPLY CHAIN',
    accent: 'emerald',
    spotlight: 'rgba(16, 185, 129, 0.16)',
    filterTags: ['Top 3', 'Data & SQL', 'AI & RAG'],
    image: '/projects/pulseroute.jpg',
    title: 'PulseRoute — Last-Mile Delivery & SLA Forensics Platform',
    datasetBadge: 'Synthetic Logistics · 5,200 Dispatches',
    pipeline: ['DQ Audit (1,723 Fixes)', '4-Table SQL Star', 'FastAPI + SQL Copilot', '3PL Simulator', '71/71 CI'],
    description:
      'Audited 5,200 Indian last-mile dispatches (₹38.85M GMV) across 15 cities and 8 couriers, programmatically fixing 1,723 broken tracking anomalies (252 date-math errors, 99 SLA contradictions, 233 mislabeled reasons). Built a 4-table SQL star schema, read-only SQL Copilot, Power BI DAX suite, and 3PL carrier rebalancing simulator.',
    metrics: [
      { value: '1,723', label: 'DQ Bugs Fixed' },
      { value: '28.06%', label: 'SLA Breach Found' },
      { value: '~180 bps', label: 'Simulated Lift' },
      { value: '71/71', label: 'CI Tests Pass' },
    ],
    tags: ['Python', 'FastAPI', 'SQL Star Schema', 'Pandas', 'Scikit-Learn', 'Power BI DAX', 'Docker', 'Azure'],
    githubUrl: PROJECT_LINKS.pulseroute.github,
    liveUrl: PROJECT_LINKS.pulseroute.liveDemo,
    liveLabel: 'Live on Azure',
    featuredTopThree: true,
  },
  {
    id: 'cartledger',
    rank: 'TOP #3 · RETAIL FINANCE',
    accent: 'amber',
    spotlight: 'rgba(245, 158, 11, 0.15)',
    filterTags: ['Top 3', 'Data & SQL'],
    image: '/projects/cartledger.svg',
    title: 'CartLedger — E-Commerce Revenue Leakage & Pricing Simulator',
    datasetBadge: 'Synthetic Ledger · 3,000 Orders',
    pipeline: ['8-Table Schema', '16 SQL Case Files', 'EXPLAIN Plan Profiler', '8% Cap Simulator', '23/23 Tests'],
    description:
      'Engineered an 8-table e-commerce SQL database (₹17.15M gross sales) with 16 executable SQL Case Files and live EXPLAIN QUERY PLAN profiling. Uncovered ₹1.37M in unpaid shipped orders, 5 loss-making SKUs, and 79.36% order-grain overcounting — plus an interactive discount-cap & payment recovery simulator.',
    metrics: [
      { value: '16', label: 'SQL Case Files' },
      { value: '₹1.37M', label: 'Leakage Found' },
      { value: '+₹848.5K', label: 'Profit Lift' },
      { value: '23/23', label: 'Tests Pass' },
    ],
    tags: ['SQL (SQLite)', 'CTEs & Windows', 'FastAPI', 'Plotly.js', 'Power BI', 'Pytest', 'Docker', 'Azure'],
    githubUrl: PROJECT_LINKS.cartledger.github,
    liveUrl: PROJECT_LINKS.cartledger.liveDemo,
    liveLabel: 'Live on Azure',
    featuredTopThree: true,
  },
  {
    id: 'deallock',
    rank: 'PROJECT #4 · BACKEND SYSTEMS',
    accent: 'violet',
    spotlight: 'rgba(139, 92, 246, 0.16)',
    filterTags: ['Backend Systems', 'AI & RAG'],
    image: '/projects/deallock.svg',
    title: 'DealLock — Concurrency-Safe Retail Promo & Checkout Engine',
    datasetBadge: 'Demo Catalog · 10-Worker Race Simulator',
    pipeline: ['Idempotency Gate', 'SELECT FOR UPDATE', 'Margin Floor Engine', 'Gemini Guardrails', '8/8 Tests'],
    description:
      'Built an async FastAPI + PostgreSQL checkout engine preventing flash-sale double-charges and coupon over-redemption via Idempotency Keys (INSERT ON CONFLICT RETURNING) and deadlock-safe SELECT FOR UPDATE row locking. Includes deterministic Decimal promo stacking, hard minimum margin floors, and guardrailed Gemini NL promo drafting.',
    metrics: [
      { value: 'FOR UPDATE', label: 'Row Locking' },
      { value: 'SHA-256', label: 'Idempotency' },
      { value: 'Margin Floor', label: 'Cost Guard' },
      { value: '8/8', label: 'Unit Tests' },
    ],
    tags: ['Python', 'FastAPI (Async)', 'PostgreSQL', 'SQLAlchemy 2.0', 'Gemini AI', 'Pytest', 'Docker'],
    githubUrl: PROJECT_LINKS.deallock.github,
    liveUrl: PROJECT_LINKS.deallock.liveDemo,
    featuredTopThree: false,
  },
]

const catalogProjects = [
  {
    id: 'animal-classification',
    title: 'Multi-Class Animal Classification',
    category: 'Deep Learning',
    categories: ['Deep Learning'],
    image: '/projects/animal-classification.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/Multi_Class_Animal_Classification',
    description:
      'A deep learning model that classifies 90 different animal species from images using TensorFlow and the MobileNetV2 architecture with transfer learning.',
    tags: ['Python', 'TensorFlow', 'Keras', 'Deep Learning'],
  },
  {
    id: 'supermarket-sales-eda',
    title: 'Supermarket Sales EDA',
    category: 'Data Analysis',
    categories: ['Data Analysis'],
    image: '/projects/supermarket-sales-eda.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/EDA-With-Python',
    description:
      'Comprehensive Exploratory Data Analysis (EDA) on a supermarket sales dataset, uncovering insights and trends using Python, Pandas, and Seaborn.',
    tags: ['Python', 'Pandas', 'Seaborn', 'Data Analysis'],
  },
  {
    id: 'moneta-finance',
    title: 'Personal Finance Manager (Moneta)',
    category: 'Full Stack',
    categories: ['Full Stack'],
    image: '/projects/moneta-finance.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/Personal_Finance_Manager',
    description:
      'A full-stack web application designed as a personal finance assistant to help users track income, expenses, and manage budgets effectively.',
    tags: ['React', 'Node.js', 'MongoDB', 'Full Stack'],
  },
  {
    id: 'mern-social-media',
    title: 'MERN Stack Social Media App',
    category: 'Full Stack',
    categories: ['Full Stack'],
    image: '/projects/mern-social-media.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/Socialify_MERN',
    description:
      'A full-stack social media app with features like post creation, friend management, and dark mode. Built with modern React patterns and Node.js backend.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'stable-diffusion-comfyui',
    title: 'Stable Diffusion Workflow Optimization',
    category: 'AI & Generative',
    categories: ['AI & Generative'],
    image: '/projects/stable-diffusion-comfyui.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/Image_Generation_using_Stable_diffusion_and_ComfyUI',
    description:
      'Optimizing AI workflows using ComfyUI and ControlNets for high-quality generative visuals. Advanced prompt engineering and model fine-tuning.',
    tags: ['Stable Diffusion', 'ComfyUI', 'Python', 'AI'],
  },
  {
    id: 'population-analysis',
    title: 'Population Analysis & Visualization',
    category: 'Data Analysis',
    categories: ['Data Analysis'],
    image: '/projects/population-analysis.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/SCT_DS_1',
    description:
      'Data analysis project exploring population statistics across countries with visualizations including growth trends, distributions, and world population shares.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'titanic-eda',
    title: 'Titanic Dataset EDA',
    category: 'Data Analysis',
    categories: ['Data Analysis'],
    image: '/projects/titanic-eda.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/SCT_DS_2',
    description:
      'Comprehensive data cleaning and exploratory data analysis on the famous Titanic dataset, revealing survival patterns and passenger demographics.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Data Analysis'],
  },
  {
    id: 'iris-classifier',
    title: 'Iris Species Classifier',
    category: 'Machine Learning',
    categories: ['Machine Learning'],
    image: '/projects/iris-classifier.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/my-streamlit-app',
    description:
      'Interactive Streamlit web application for classifying Iris flower species using Logistic Regression with real-time predictions and user-friendly interface.',
    tags: ['Python', 'Streamlit', 'Scikit-learn', 'Machine Learning'],
  },
  {
    id: 'us-traffic-accidents',
    title: 'US Traffic Accident Analysis',
    category: 'Data Analysis',
    categories: ['Data Analysis'],
    image: '/projects/us-traffic-accidents.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/SCT_DS_4',
    description:
      'Comprehensive analysis of US traffic accidents identifying patterns related to road conditions, weather, time of day, and geospatial hotspots.',
    tags: ['Python', 'Pandas', 'Geopandas', 'Data Visualization'],
  },
  {
    id: 'todo-flask-mongodb',
    title: 'To-Do Flask App with MongoDB',
    category: 'Full Stack',
    categories: ['Full Stack'],
    image: '/projects/todo-flask-mongodb.jpg',
    githubUrl: 'https://github.com/zaidaanshiraz/TO_DO_LIST_APP',
    description:
      'Developed a comprehensive task management application with full CRUD operations using Flask framework and MongoDB for data persistence.',
    tags: ['Python', 'Flask', 'MongoDB', 'HTML/CSS'],
  },
  {
    id: 'cold-email-generator',
    title: 'Cold Email Generator',
    category: 'NLP & Automation',
    categories: ['NLP & Automation'],
    image: '/cold-email-generator.png',
    githubUrl: 'https://github.com/zaidaanshiraz/cold_email_generator',
    description:
      'Jupyter Notebook project for generating personalized cold email templates using NLP techniques. Analyzes recipient data and creates targeted outreach messages automatically.',
    tags: ['Jupyter Notebook', 'NLP', 'Python', 'Automation'],
  },
  {
    id: 'fake-job-detection',
    title: 'Fake Job Detection',
    category: 'NLP & Automation',
    categories: ['NLP & Automation', 'Machine Learning'],
    image: '/Fake_job_Detector.png',
    githubUrl: 'https://github.com/zaidaanshiraz/Fake_job_detection',
    description:
      'Machine learning model to detect fraudulent job postings using NLP and classification algorithms. Analyzes job descriptions and metadata to identify suspicious listings.',
    tags: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn'],
  },
  {
    id: 'smart-it-help-desk',
    title: 'Smart IT Help Desk Classifier',
    category: 'NLP & Automation',
    categories: ['NLP & Automation', 'Machine Learning'],
    image: '/Smart_IT_Help_Desk_Classifier.png',
    githubUrl: 'https://github.com/zaidaanshiraz/Smart_IT_help_desk_classifier',
    description:
      'Jupyter Notebook-based intelligent system for classifying IT support tickets. Uses machine learning to automatically categorize and route help desk requests to appropriate teams.',
    tags: ['Jupyter Notebook', 'Machine Learning', 'Text Classification', 'NLP'],
  },
  {
    id: 'guardian-mail',
    title: 'Guardian-Mail',
    category: 'Security',
    categories: ['Security'],
    image: '/Guardian_mail.png',
    githubUrl: 'https://github.com/zaidaanshiraz/Guardian-Mail',
    description:
      'TypeScript email security application with advanced threat detection. Provides real-time email validation and security analysis for enterprise use.',
    tags: ['TypeScript', 'Email Security', 'Cybersecurity', 'REST API'],
  },
  {
    id: 'fake-news-detector',
    title: 'Fake News Detector',
    category: 'Deep Learning',
    categories: ['Deep Learning', 'NLP & Automation'],
    image: '/Fake_news_Detector.png',
    githubUrl: 'https://github.com/zaidaanshiraz/Fake_News_Detector',
    description:
      'Advanced NLP system for detecting and classifying misinformation in news articles. Uses deep learning and ensemble methods for high accuracy. Built as interactive Jupyter notebook.',
    tags: ['Jupyter Notebook', 'Deep Learning', 'NLP', 'TensorFlow'],
  },
  {
    id: 'heart-disease-prediction',
    title: 'Heart Disease Prediction',
    category: 'Machine Learning',
    categories: ['Machine Learning'],
    image: '/Heart_disease_detection.png',
    githubUrl: 'https://github.com/zaidaanshiraz/Heart_Disease_Prediction',
    description:
      'Healthcare analytics project predicting cardiovascular disease risk using patient medical data. Implements multiple ML algorithms for classification and risk assessment.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Healthcare AI'],
  },
  {
    id: 'snapspace-gallery',
    title: 'Snap S P A C E - Image Gallery App',
    category: 'Full Stack',
    categories: ['Full Stack'],
    image: '/SnapSpace Image gallery.png',
    githubUrl: 'https://github.com/zaidaanshiraz/Snap-S-P-A-C-E',
    description:
      'Full-stack image gallery web application with secure authentication and cloud storage. Features photo upload, management, and sharing with responsive design built with Flask.',
    tags: ['Flask', 'PostgreSQL', 'Python', 'Full Stack'],
  },
]

const FLAGSHIP_FILTERS = ['All 4 Systems', 'Top 3', 'AI & RAG', 'Data & SQL', 'Backend Systems']

const CATALOG_CATEGORIES = [
  'All Projects',
  'Data Analysis',
  'Deep Learning',
  'Machine Learning',
  'Full Stack',
  'NLP & Automation',
  'AI & Generative',
  'Security',
]

export default function Projects() {
  const [flagshipFilter, setFlagshipFilter] = useState('All 4 Systems')
  const [catalogCategory, setCatalogCategory] = useState('All Projects')

  const visibleFlagship =
    flagshipFilter === 'All 4 Systems'
      ? flagshipProjects
      : flagshipProjects.filter((p) => p.filterTags.includes(flagshipFilter))

  const visibleCatalog =
    catalogCategory === 'All Projects'
      ? catalogProjects
      : catalogProjects.filter((p) => p.categories.includes(catalogCategory))

  const getCategoryCount = (category) => {
    if (category === 'All Projects') return catalogProjects.length
    return catalogProjects.filter((p) => p.categories.includes(category)).length
  }

  return (
    <section id="projects" className="projects-section">
      <div className="projects-wrapper">
        {/* ==================== 4 FLAGSHIP SYSTEMS ==================== */}
        <Reveal className="section-header">
          <span className="section-eyebrow">End-to-End Retail &amp; AI Portfolio</span>
          <h2 className="section-title">Flagship Engineering Projects</h2>
          <p className="section-subtitle">
            Four interconnected retail systems covering enterprise data warehousing, Hybrid RAG, supply-chain SLA forensics, SQL finance, and concurrency-safe checkout engineering
          </p>
        </Reveal>

        {/* Animated Flagship Filter Rail */}
        <div className="tab-rail" role="tablist" aria-label="Filter flagship projects">
          {FLAGSHIP_FILTERS.map((tab) => {
            const active = flagshipFilter === tab
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFlagshipFilter(tab)}
                className={`tab-pill ${active ? 'is-active' : ''}`}
              >
                {active ? (
                  <motion.span
                    layoutId="projectFilterIndicator"
                    className="tab-pill-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                ) : null}
                <span className="tab-pill-label">{tab}</span>
              </button>
            )
          })}
        </div>

        {/* Flagship Projects Grid */}
        <motion.div layout className="flagship-grid">
          <AnimatePresence mode="popLayout">
            {visibleFlagship.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
              >
                <SpotlightCard
                  className={`flagship-card accent-${project.accent}`}
                  spotlightColor={project.spotlight}
                >
                  {/* Flagship Cover Visual */}
                  <div className="flagship-cover-wrap">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="flagship-cover-img"
                      loading="lazy"
                    />
                    <div className="flagship-cover-scrim" aria-hidden="true" />
                    <div className="flagship-cover-badges">
                      <span className="flagship-rank">
                        {project.featuredTopThree ? <Star size={11} /> : null}
                        {project.rank}
                      </span>
                      <span className="flagship-dataset">{project.datasetBadge}</span>
                    </div>
                  </div>

                  <div className="flagship-body">
                    <h3 className="flagship-title">{project.title}</h3>

                    {/* Visual Architecture Flow Strip */}
                    <div className="arch-flow" aria-label="System pipeline">
                      {project.pipeline.map((node, i) => (
                        <div key={node} className="arch-step">
                          <span className="arch-node">{node}</span>
                          {i < project.pipeline.length - 1 ? (
                            <ArrowRight size={11} className="arch-arrow" />
                          ) : null}
                        </div>
                      ))}
                    </div>

                    <p className="flagship-desc">{project.description}</p>

                    <div className="flagship-metrics">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="metric-box">
                          <span className="metric-val">{m.value}</span>
                          <span className="metric-lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="project-tags" style={{ marginTop: '1rem' }}>
                      {project.tags.map((tag) => (
                        <span key={`${project.id}-${tag}`} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flagship-actions">
                      <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-btn proj-btn-primary"
                      >
                        <Github size={15} />
                        <span>View on GitHub</span>
                      </motion.a>
                      {project.liveUrl ? (
                        <motion.a
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-btn proj-btn-live"
                        >
                          <span className="live-dot" aria-hidden="true" />
                          <span>{project.liveLabel || 'Live on Azure'}</span>
                          <ExternalLink size={13} />
                        </motion.a>
                      ) : null}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ==================== CATEGORIZED PROJECT CATALOG (17 PROJECTS) ==================== */}
        <div className="catalog-divider" aria-hidden="true" />

        <Reveal className="section-header" style={{ marginBottom: '2.2rem' }}>
          <span className="section-eyebrow">Project Archive · {catalogProjects.length} Builds</span>
          <h3 className="catalog-heading">More Featured Projects</h3>
          <p className="section-subtitle">
            Explore additional work across data analysis, deep learning, machine learning, NLP &amp; automation, generative AI, security, and full-stack web apps
          </p>
        </Reveal>

        {/* 8-Category Interactive Filter Rail */}
        <div
          className="tab-rail catalog-filter-rail"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const active = catalogCategory === category
            const count = getCategoryCount(category)
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setCatalogCategory(category)}
                className={`tab-pill catalog-pill ${active ? 'is-active' : ''}`}
              >
                {active ? (
                  <motion.span
                    layoutId="catalogCategoryIndicator"
                    className="tab-pill-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                ) : null}
                <span className="tab-pill-label">
                  {category}
                  <span className="tab-pill-count">{count}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Categorized Projects Grid */}
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleCatalog.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.03, 0.24),
                  ease: EASE_OUT_EXPO,
                }}
              >
                <SpotlightCard className="project-card">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-media-wrap project-media-link"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                      loading="lazy"
                    />
                    <span className="project-category-badge">{project.category}</span>
                  </a>

                  <div className="project-content">
                    <div>
                      <h4 className="project-title">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-title-link"
                        >
                          {project.title}
                        </a>
                      </h4>
                      <p className="project-description">{project.description}</p>
                    </div>

                    <div className="project-card-bottom">
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={`${project.id}-${tag}`} className="project-tag">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="catalog-repo-link"
                      >
                        <span className="catalog-repo-left">
                          <Github size={14} />
                          <span>View on GitHub</span>
                        </span>
                        <ArrowUpRight size={14} className="catalog-repo-arrow" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
