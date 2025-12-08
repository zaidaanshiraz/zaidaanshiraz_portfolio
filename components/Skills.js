import { useState } from 'react';

const skillsData = {
  'Programming Languages': [
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', level: 'Intermediate' },
    { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', level: 'Basic' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', level: 'Intermediate' }
  ],
  'Database': [
    { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', level: 'Intermediate' },
    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', level: 'Basic' }
  ],
  'Data Science': [
    { name: 'Power BI', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/New_Power_BI_Logo.svg/1200px-New_Power_BI_Logo.svg.png', level: 'Intermediate' },
    { name: 'Tableau', icon: 'https://logos-world.net/wp-content/uploads/2021/10/Tableau-Symbol.png', level: 'Basic' },
    { name: 'Generative AI', icon: 'https://striking-kindness-e0d93214bb.media.strapiapp.com/Stable_Diffusion_logo_2b68efd6c7.png', level: 'Basic' },
    { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg', level: 'Intermediate' },
    { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', level: 'Intermediate' }
  ],
  'Full Stack Development': [
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', level: 'Basic' },
    { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', level: 'Basic' },
    { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', level: 'Basic' },
    { name: 'Flask', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg', level: 'Basic' },
    { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', level: 'Intermediate' },
    { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', level: 'Intermediate' }
  ],
  'Cloud Computing & DevOps': [
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', level: 'Intermediate' },
    { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', level: 'Intermediate' },
    { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', level: 'Basic' }
  ],
  'Other': [
    { name: 'Hardware & Troubleshooting', icon: 'https://wallpapers.com/images/hd/high-end-gaming-p-c-internal-components-0cx8lrn33eii92cn.png', level: 'Intermediate' },
    { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', level: 'Basic' }
  ]
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('Programming Languages');
  const categories = Object.keys(skillsData);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle">The tools and technologies I use to bring ideas to life</p>
        </div>

        {/* Category Filter Buttons */}
        <div className="fade-in" style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '3rem',
          justifyContent: 'center'
        }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: '0.6rem 1.2rem',
                borderRadius: '8px',
                border: selectedCategory === category ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                background: selectedCategory === category ? 'linear-gradient(to right, rgba(0, 212, 255, 0.3), rgba(168, 85, 247, 0.3))' : 'rgba(255, 255, 255, 0.05)',
                color: selectedCategory === category ? 'var(--text-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                boxShadow: selectedCategory === category ? '0 0 20px -5px rgba(0, 212, 255, 0.3)' : 'none'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {skillsData[selectedCategory].map((skill, index) => (
            <div key={`${selectedCategory}-${skill.name}`} className="skill-card">
              <div className="skill-icon"><img src={skill.icon} alt={skill.name} loading="lazy"/></div>
              <div className="skill-name">{skill.name}</div>
              <div className="skill-level">{skill.level}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
