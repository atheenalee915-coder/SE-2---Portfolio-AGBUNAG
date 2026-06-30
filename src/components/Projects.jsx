import RevealOnScroll from './RevealOnScroll'

const techTags = ['React', 'JSX', 'CSS', 'Auth', 'CORS', 'MongoDB Atlas']

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <RevealOnScroll>
          <h2 className="section-title">Featured Project</h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="project-card">
            <div className="project-image">
              <span className="project-image-placeholder">Project Preview</span>
            </div>
            <div className="project-info">
              <h3>Full Stack Portfolio</h3>
              <p>
                A dynamic personal blog website where users can post content and interact with one another.
                It features a dedicated admin monitoring panel to oversee activities and manage the platform
                effectively.
              </p>
              <div className="project-tags">
                {techTags.map((tag) => (
                  <span className="project-tag" key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href="https://github.com/Paryamiel/thefolioMARIE2"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Repository
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}