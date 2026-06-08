import { useEffect, useRef } from 'react'

const SKILLS = [
  {
    icon: '🎨',
    title: 'Frontend',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    icon: '⚙️',
    title: 'Backend',
    tags: ['Node.js', 'Express.js'],
  },
  {
    icon: '🗄️',
    title: 'Database',
    tags: ['MongoDB', 'MySQL'],
  },
  {
    icon: '💻',
    title: 'Programming Languages',
    tags: ['Java', 'C++'],
  },
  {
    icon: '🧠',
    title: 'Core Concepts',
    tags: ['Data Structures & Algorithms', 'OOP', 'DBMS'],
  },
  {
    icon: '🛠️',
    title: 'Tools',
    tags: ['Git', 'GitHub', 'VS Code'],
  },
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.skill-category')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.25 }
    )
    cards?.forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">What I work with</div>
          <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
          <p className="section-subtitle">A curated toolkit built through hands-on projects and continuous learning</p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <div key={skill.title} className="skill-category glass-card reveal">
              <div className="skill-cat-header">
                <div className="skill-cat-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
              </div>
              <div className="skill-tags">
                {skill.tags.map(tag => (
                  <span key={tag} className="skill-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

