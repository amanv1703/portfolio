import { useEffect, useRef } from 'react'

const INFO_ITEMS = [
  { icon: '👤', label: 'Name', value: 'Aman Verma' },
  { icon: '📍', label: 'Location', value: 'Budni, Sehore, MP, India' },
  { icon: '🎓', label: 'Degree', value: 'B.Tech CSE' },
  { icon: '🏫', label: 'College', value: 'Bansal College of Engineering' },
  { icon: '🏛️', label: 'University', value: 'RGPV' },
  { icon: '📅', label: 'Graduation', value: '2027' },
  { icon: '⭐', label: 'Current CGPA', value: '7.61', className: 'cgpa' },
  { icon: '📧', label: 'Email', value: 'amanver6664@gmail.com' },
]

function useReveal(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.15 }
    )
    const elements = ref.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [ref])
}

export default function About() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Get to know me</div>
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
          <p className="section-subtitle">Passionate developer building the future, one line at a time</p>
        </div>

        <div className="about-grid">
          <div className="about-text-col reveal">
            <p className="about-text">
              Hello, I'm <strong className="gradient-text">Aman Verma</strong>, a Computer Science Engineering student with a strong passion for Full Stack Development and problem-solving.
            </p>
            <p className="about-text">
              I enjoy building modern web applications that combine beautiful user experiences with reliable backend systems. My learning journey revolves around web technologies, software engineering principles, and Data Structures &amp; Algorithms.
            </p>
            <p className="about-text">
              I continuously challenge myself through coding platforms, personal projects, and practical development experiences.
            </p>
            <p className="about-text">
              My goal is to become a software engineer capable of building impactful products used by thousands of people.
            </p>
            <div className="about-cta-row">
              <button className="btn btn-primary magnetic-btn" onClick={() => scrollTo('#projects')}>
                <span>See My Work</span>
              </button>
              <button className="btn btn-ghost magnetic-btn" onClick={() => scrollTo('#contact')}>
                <span>Get In Touch</span>
              </button>
            </div>
          </div>

          <div className="about-info-col reveal">
            <div className="info-card glass-card">
              <div className="info-grid">
                {INFO_ITEMS.map((item) => (
                  <div className="info-item" key={item.label}>
                    <span className="info-icon">{item.icon}</span>
                    <div>
                      <span className="info-label">{item.label}</span>
                      <span className={`info-value ${item.className || ''}`}>{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
