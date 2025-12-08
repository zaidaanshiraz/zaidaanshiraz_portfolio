import { useState, useEffect } from 'react';

const allProjects = [
    {
      id: 1,
      title: "Multi-Class Animal Classification",
      description: "A deep learning model that classifies 90 different animal species from images using TensorFlow and the MobileNetV2 architecture with transfer learning.",
      image: "https://miro.medium.com/1*e8ic2cbrn5ZsryAP9BAvGw.jpeg",
      tags: ["Python", "TensorFlow", "Keras", "Deep Learning"],
      category: "Deep Learning"
    },
    {
      id: 2,
      title: "Supermarket Sales EDA",
      description: "Comprehensive Exploratory Data Analysis (EDA) on a supermarket sales dataset, uncovering insights and trends using Python, Pandas, and Seaborn.",
      image: "https://img.freepik.com/premium-psd/futuristic-grocery-store-interior_328062-9713.jpg",
      tags: ["Python", "Pandas", "Seaborn", "Data Analysis"],
      category: "Data Analysis"
    },
    {
      id: 3,
      title: "Personal Finance Manager (Moneta)",
      description: "A full-stack web application designed as a personal finance assistant to help users track income, expenses, and manage budgets effectively.",
      image: "https://blog.board.com/wp-content/uploads/2024/03/2718x1024_Blog_header_Finance-Predictions-2024-1920x723.jpg",
      tags: ["React", "Node.js", "MongoDB", "Full Stack"],
      category: "Full Stack"
    },
    {
      id: 4,
      title: "MERN Stack Social Media App",
      description: "A full-stack social media app with features like post creation, friend management, and dark mode. Built with modern React patterns and Node.js backend.",
      image: "https://bernardmarr.com/wp-content/uploads/2022/02/What-Is-Social-Media-2.0-Simple-Explanation-And-Examples.jpg",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      category: "Full Stack"
    },
    {
      id: 5,
      title: "Stable Diffusion Workflow Optimization",
      description: "Optimizing AI workflows using ComfyUI and ControlNets for high-quality generative visuals. Advanced prompt engineering and model fine-tuning.",
      image: "https://image.cdn2.seaart.me/temp-convert-webp/highwebp/2024-08-25/cr5d5k5e878c73fdpg4g/b7d78a933b487a891310a86f6a5bd319_low.webp",
      tags: ["Stable Diffusion", "ComfyUI", "Python", "AI"],
      category: "AI & Generative"
    },
    {
      id: 6,
      title: "Population Analysis & Visualization",
      description: "Data analysis project exploring population statistics across countries with visualizations including growth trends, distributions, and world population shares.",
      image: "https://mostly-web-mostly-website-assets.s3.eu-central-1.amazonaws.com/wp-content/uploads/2023/01/synthetic-population-data.png",
      tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      category: "Data Analysis"
    },
    {
      id: 7,
      title: "Titanic Dataset EDA",
      description: "Comprehensive data cleaning and exploratory data analysis on the famous Titanic dataset, revealing survival patterns and passenger demographics.",
      image: "https://www.googleapis.com/download/storage/v1/b/kaggle-user-content/o/inbox%2F11299784%2F6530245ff6b6d097af8cb56c86b79943%2Fpxfuel.jpg?generation=1682007437079315&alt=media",
      tags: ["Python", "Pandas", "Matplotlib", "Data Analysis"],
      category: "Data Analysis"
    },
    {
      id: 8,
      title: "Iris Species Classifier",
      description: "Interactive Streamlit web application for classifying Iris flower species using Logistic Regression with real-time predictions and user-friendly interface.",
      image: "https://www.researchgate.net/publication/367220930/figure/fig1/AS:11431281113694842@1674035105600/Three-species-of-IRIS-flower.jpg",
      tags: ["Python", "Streamlit", "Scikit-learn", "Machine Learning"],
      category: "Machine Learning"
    },
    {
      id: 9,
      title: "US Traffic Accident Analysis",
      description: "Comprehensive analysis of US traffic accidents identifying patterns related to road conditions, weather, time of day, and geospatial hotspots.",
      image: "https://w0.peakpx.com/wallpaper/746/889/HD-wallpaper-crash-stunt-race-chasing-action-friction-damage-racing-video-game-adventure-car-crash-n-burn-jump-thumbnail.jpg",
      tags: ["Python", "Pandas", "Geopandas", "Data Visualization"],
      category: "Data Analysis"
    },
    {
      id: 10,
      title: "To-Do Flask App with MongoDB",
      description: "Developed a comprehensive task management application with full CRUD operations using Flask framework and MongoDB for data persistence.",
      image: "https://www.lifewire.com/thmb/e0pGqMQcs4fNXW-mq1wbn78U99Q=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/The-10-best-to-do-list-apps-of-2022-01-1b13014990844e9c98669f8c84f297cf.jpg",
      tags: ["Python", "Flask", "MongoDB", "HTML/CSS"],
      category: "Full Stack"
    },
    {
      id: 11,
      title: "Cold Email Generator",
      description: "Jupyter Notebook project for generating personalized cold email templates using NLP techniques. Analyzes recipient data and creates targeted outreach messages automatically.",
      image: "/cold-email-generator.png",
      tags: ["Jupyter Notebook", "NLP", "Python", "Automation"],
      category: "NLP & Automation"
    },
    {
      id: 12,
      title: "Fake Job Detection",
      description: "Machine learning model to detect fraudulent job postings using NLP and classification algorithms. Analyzes job descriptions and metadata to identify suspicious listings.",
      image: "/Fake_job_Detector.png",
      tags: ["Python", "Machine Learning", "NLP", "Scikit-learn"],
      category: "Machine Learning"
    },
    {
      id: 13,
      title: "Smart IT Help Desk Classifier",
      description: "Jupyter Notebook-based intelligent system for classifying IT support tickets. Uses machine learning to automatically categorize and route help desk requests to appropriate teams.",
      image: "/Smart_IT_Help_Desk_Classifier.png",
      tags: ["Jupyter Notebook", "Machine Learning", "Text Classification", "NLP"],
      category: "Machine Learning"
    },
    {
      id: 14,
      title: "Guardian-Mail",
      description: "TypeScript email security application with advanced threat detection. Provides real-time email validation and security analysis for enterprise use.",
      image: "/Guardian_mail.png",
      tags: ["TypeScript", "Email Security", "Cybersecurity", "REST API"],
      category: "Security"
    },
    {
      id: 15,
      title: "Fake News Detector",
      description: "Advanced NLP system for detecting and classifying misinformation in news articles. Uses deep learning and ensemble methods for high accuracy. Built as interactive Jupyter notebook.",
      image: "/Fake_news_Detector.png",
      tags: ["Jupyter Notebook", "Deep Learning", "NLP", "TensorFlow"],
      category: "Deep Learning"
    },
    {
      id: 16,
      title: "Heart Disease Prediction",
      description: "Healthcare analytics project predicting cardiovascular disease risk using patient medical data. Implements multiple ML algorithms for classification and risk assessment.",
      image: "/Heart_disease_detection.png",
      tags: ["Python", "Pandas", "Scikit-learn", "Healthcare AI"],
      category: "Machine Learning"
    },
    {
      id: 17,
      title: "Snap S P A C E - Image Gallery App",
      description: "Full-stack image gallery web application with secure authentication and cloud storage. Features photo upload, management, and sharing with responsive design built with Flask.",
      image: "/SnapSpace Image gallery.png",
      tags: ["Flask", "PostgreSQL", "Python", "Full Stack"],
      category: "Full Stack"
    }
  ];

const categories = ['All Projects', 'Data Analysis', 'Deep Learning', 'Machine Learning', 'Full Stack', 'NLP & Automation', 'AI & Generative', 'Security'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [filteredProjects, setFilteredProjects] = useState(allProjects);

  useEffect(() => {
    console.log('Category changed to:', selectedCategory);
    if (selectedCategory === 'All Projects') {
      setFilteredProjects([...allProjects]);
    } else {
      const updated = allProjects.filter(project => project.category === selectedCategory);
      console.log('Filtered projects:', updated.length);
      setFilteredProjects([...updated]);
    }
  }, [selectedCategory]);

  const handleCategoryClick = (category) => {
    console.log('Button clicked:', category);
    setSelectedCategory(category);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="projects-wrapper">
          <div className="section-header fade-in">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Some of my recent work that showcases my skills and creativity</p>
          </div>

          {/* Category Filter Buttons */}
          <div className="fade-in" style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '2rem',
            justifyContent: 'center'
          }}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={selectedCategory === category ? 'category-btn-active' : 'category-btn'}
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
                  textTransform: 'capitalize',
                  boxShadow: selectedCategory === category ? '0 0 20px -5px rgba(0, 212, 255, 0.3)' : 'none'
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects && filteredProjects.length > 0 ? (
              filteredProjects.map(project => (
                <div key={`${selectedCategory}-${project.id}`} className="project-card">
                  <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
                  <div className="project-content">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={`${project.id}-${tag}`} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                <p>No projects found in this category ({selectedCategory})</p>
                <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Available: {filteredProjects.length} projects</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
