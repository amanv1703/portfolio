import { useEffect, useRef } from 'react'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17L17 7M17 7H7M17 7v10"/>
  </svg>
)

const PROJECTS = [
  {
    num: '01',
    icon: '🏦',
    title: 'Bank Management System',
    desc: 'Developed a full-stack banking application that enables users to create accounts, deposit funds, withdraw money, and check account balances.',
    features: ['Account Creation', 'Deposit & Withdrawal', 'Database Integration', 'Responsive UI', 'REST API Architecture'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    link: 'https://github.com/amanv1703',
  },
  {
    num: '02',
    icon: '🌤️',
    title: 'Weather Application',
    desc: 'Built a responsive weather application that fetches real-time weather information using OpenWeather API with a clean, intuitive interface.',
    features: ['Real-Time Weather', 'Humidity Tracking', 'Wind Speed Info', 'Forecast Data', 'Responsive Design'],
    tech: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API'],
    link: 'https://github.com/amanv1703',
  },
  {
    num: '03',
    icon: '🛍️',
    title: 'Local Fashion Marketplace',
    desc: 'Built a responsive React web application for discovering products from nearby clothing stores with a modern user interface, product listings, search and filter functionality, and interactive animations.',
    features: ['Product Discovery', 'Search & Filter', 'Responsive Design', 'Modern UI', 'Interactive Animations'],
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    link: 'https://github.com/amanv1703',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.15 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="projects section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">What I've built</div>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">Real-world applications showcasing full-stack development skills</p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div key={p.num} className="project-card glass-card reveal">
              <div className="project-card-content">
                <div className="project-card-header">
                  <div className="project-number">{p.num}</div>
                  <div className="project-links">
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="GitHub">
                      <GithubIcon />
                    </a>
                  </div>
                </div>
                <div className="project-icon">{p.icon}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-features">
                  {p.features.map(f => <span key={f} className="feature-tag">✓ {f}</span>)}
                </div>
                <div className="project-tech">
                  {p.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
                </div>
              </div>
              <div className="project-footer">
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-small btn-primary magnetic-btn">
                  <span>View on GitHub</span>
                  <ArrowIcon />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

