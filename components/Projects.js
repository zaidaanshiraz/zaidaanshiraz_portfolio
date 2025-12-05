export default function Projects(){
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="projects-wrapper">
          <div className="section-header fade-in">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Some of my recent work that showcases my skills and creativity</p>
          </div>
          <div className="projects-grid">
            <div className="project-card fade-in">
              <img src="https://miro.medium.com/1*e8ic2cbrn5ZsryAP9BAvGw.jpeg" alt="Animal Classification" className="project-image" loading="lazy" />
              <div className="project-content">
                <h3 className="project-title">Multi-Class Animal Classification</h3>
                <p className="project-description">A deep learning model that classifies 90 different animal species from images using TensorFlow and the MobileNetV2 architecture with transfer learning.</p>
                <div className="project-tags">
                  <span className="project-tag">Python</span>
                  <span className="project-tag">TensorFlow</span>
                  <span className="project-tag">Keras</span>
                </div>
              </div>
            </div>

            <div className="project-card fade-in">
              <img src="https://img.freepik.com/premium-psd/futuristic-grocery-store-interior_328062-9713.jpg" alt="Supermarket Sales EDA" className="project-image" loading="lazy" />
              <div className="project-content">
                <h3 className="project-title">Supermarket Sales EDA</h3>
                <p className="project-description">Comprehensive Exploratory Data Analysis (EDA) on a supermarket sales dataset, uncovering insights and trends using Python, Pandas, and Seaborn.</p>
                <div className="project-tags">
                  <span className="project-tag">Python</span>
                  <span className="project-tag">Pandas</span>
                </div>
              </div>
            </div>

            <div className="project-card fade-in">
              <img src="https://blog.board.com/wp-content/uploads/2024/03/2718x1024_Blog_header_Finance-Predictions-2024-1920x723.jpg" alt="Personal Finance Manager" className="project-image" loading="lazy" />
              <div className="project-content">
                <h3 className="project-title">Personal Finance Manager (Moneta)</h3>
                <p className="project-description">A full-stack web application designed as a personal finance assistant to help users track income, expenses, and manage budgets effectively.</p>
                <div className="project-tags">
                  <span className="project-tag">React</span>
                  <span className="project-tag">Node.js</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
