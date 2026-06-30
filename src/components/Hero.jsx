export default function Hero() {
  const handleExploreClick = (e) => {
    e.preventDefault()
    const target = document.querySelector('#projects')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleContactClick = (e) => {
    e.preventDefault()
    const target = document.querySelector('#contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="hero">
      {/* Floating gradient orbs */}
      <div className="hero-orb hero-orb--1"></div>
      <div className="hero-orb hero-orb--2"></div>
      <div className="hero-orb hero-orb--3"></div>

      <div className="hero-content">
        <h1 className="hero-name">Joana.</h1>
        <p className="hero-subtitle">Computer Science Student</p>
        <p className="hero-tagline">Welcome to My Portfolio</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary" onClick={handleExploreClick}>
            Explore My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="#contact" className="btn-outline" onClick={handleContactClick}>
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  )
}