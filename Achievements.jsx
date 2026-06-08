import { useEffect, useRef } from 'react'

const ACHIEVEMENTS = [
  {
    icon: '🥈', badge: 'Silver', badgeClass: 'silver',
    title: 'State-Level Drop Roball Championship',
    desc: 'Represented and achieved Silver Medal in the State-Level Drop Roball Championship, demonstrating competitive spirit and excellence.',
    tag: 'Sports Achievement',
  },
  {
    icon: '🏋️', badge: '2nd Prize', badgeClass: 'gold',
    title: 'State-Level Weightlifting Competition',
    desc: 'Secured 2nd Prize at the State-Level Weightlifting Competition, reflecting discipline, dedication and physical excellence.',
    tag: 'Sports Achievement',
  },
  {
    icon: '☁️', badge: 'Google', badgeClass: 'blue',
    title: 'Google Arcade',
    desc: 'Completed Google Arcade program with hands-on Cloud Labs and earned multiple Skill Badges in Google Cloud technologies.',
    tag: 'Technology Achievement',
  },
  {
    icon: '📈', badge: 'Learning', badgeClass: 'purple',
    title: 'Continuous Learner',
    desc: 'Actively learning Full Stack Development and DSA. Maintaining consistent growth mindset with 275+ problems solved.',
    tag: 'Development',
  },
]

const CERTS = [
  { icon: '☁️', title: 'Google Arcade', desc: 'Cloud Computing & Skill Badges', issuer: 'Google Cloud' },
  { icon: '💼', title: 'Microsoft Office', desc: 'Office Suite Certification', issuer: 'Microsoft' },
  { icon: '🤝', title: 'Soft Skills Certification', desc: 'Professional Communication & Skills', issuer: 'TCS iON' },
]

export default function Achievements() {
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
    <section id="achievements" className="achievements section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Recognition & Awards</div>
          <h2 className="section-title">Achievements &amp; <span className="gradient-text">Certifications</span></h2>
          <p className="section-subtitle">Accomplishments beyond the code editor</p>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.title} className="achievement-card glass-card reveal">
              <div className="achievement-icon">{a.icon}</div>
              <div className={`achievement-badge ${a.badgeClass}`}>{a.badge}</div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <div className="achievement-tag">{a.tag}</div>
            </div>
          ))}
        </div>

        <div className="certs-section">
          <h3 className="certs-title">Certifications</h3>
          <div className="certs-grid">
            {CERTS.map((c) => (
              <div key={c.title} className="cert-card glass-card reveal">
                <div className="cert-icon">{c.icon}</div>
                <div className="cert-info">
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                  <span className="cert-issuer">{c.issuer}</span>
                </div>
                <div className="cert-verified">✓ Verified</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
