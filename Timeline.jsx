import { useEffect, useRef } from 'react'

const TIMELINE_ITEMS = [
  {
    year: '2020–2021',
    title: '🏫 Class 10th Completed',
    desc: 'Completed secondary education (Class 10th) with a score of 84%, building a solid foundation in mathematics and analytical thinking.',
    tags: ['Secondary Education', 'Science & Math', 'Foundation'],
    type: '',
  },
  {
    year: '2022–2023',
    title: '🏫 Class 12th Completed',
    desc: 'Completed senior secondary education (Class 12th) with a score of 77%, focusing on Physics, Chemistry, and Mathematics (PCM).',
    tags: ['Senior Secondary', 'PCM', 'Analytical Skills'],
    type: '',
  },
  {
    year: '2023',
    title: '🎓 B.Tech Computer Science Engineering',
    desc: 'Started B.Tech in Computer Science Engineering at Bansal College of Engineering, centering on foundational programming languages and computing concepts.',
    tags: ['CSE', 'B.Tech', 'Algorithms', 'College life'],
    type: '',
  },
  {
    year: '2024',
    title: '🌐 Web Development Fundamentals',
    desc: 'Learned HTML, CSS, JavaScript, and React.js to design and develop responsive and modern user interfaces.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Frontend'],
    type: '',
  },
  {
    year: '2025',
    title: '🚀 Built Full Stack Projects & Improved DSA',
    desc: 'Created dynamic full-stack applications using Node.js, Express.js, and MongoDB. Solved 275+ DSA problems on LeetCode.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'LeetCode', 'DSA'],
    type: '',
  },
  {
    year: '2026',
    title: '📈 Expanding React, Node.js & Problem Solving',
    desc: 'Currently expanding skills in advanced React architectures, robust Node.js backend patterns, and consistently solving algorithmic challenges.',
    tags: ['Advanced React', 'Node.js', 'System Design', 'Consistent Coding'],
    type: 'active',
  },
  {
    year: '2027',
    title: '🎯 Internships & Placement Opportunities',
    desc: 'Targeting software engineering internships and placement opportunities to build high-quality web applications at scale.',
    tags: ['Internships', 'Placements', 'Software Engineering', 'Industry Ready'],
    type: 'future',
  },
]

export default function Timeline() {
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
    <section id="timeline" className="timeline-section section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">My Journey</div>
          <h2 className="section-title">Academic & <span className="gradient-text">Development Journey</span></h2>
          <p className="section-subtitle">From educational milestones to building robust full-stack applications</p>
        </div>

        <div className="timeline">
          {TIMELINE_ITEMS.map((item) => (
            <div key={item.year} className={`timeline-item reveal ${item.type}`}>
              <div className="timeline-marker">
                <div className="timeline-dot" />
                <div className="timeline-year">{item.year}</div>
              </div>
              <div className="timeline-content glass-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="timeline-tags">
                  {item.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

