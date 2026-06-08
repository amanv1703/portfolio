import { useEffect, useRef, useState } from 'react'

function useCounter(target, trigger) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!trigger) return
    let start = 0
    const step = target / (2000 / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, trigger])
  return count
}

export default function Coding() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const count = useCounter(275, visible)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          sectionRef.current?.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'))
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="coding" className="coding section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Coding Profiles</div>
          <h2 className="section-title">DSA & <span className="gradient-text">Problem Solving</span></h2>
          <p className="section-subtitle">Consistently sharpening algorithmic thinking through daily practice</p>
        </div>

        <div className="coding-grid">
          {/* Big stat */}
          <div className="coding-stat-big glass-card reveal">
            <div className="big-stat-number">{count}+</div>
            <div className="big-stat-label">Problems Solved</div>
            <div className="big-stat-sub">on LeetCode &amp; beyond</div>
            <div className="big-stat-glow" />
          </div>

          <div className="coding-profiles-col">
            {/* LeetCode Profile Card */}
            <div className="coding-profile-card glass-card reveal">
              <div className="cp-header">
                <div className="cp-logo leetcode-logo">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
                  </svg>
                </div>
                <div className="cp-info">
                  <h3>LeetCode</h3>
                  <a href="https://leetcode.com/u/aman_verma_1703" target="_blank" rel="noopener noreferrer" className="cp-username">@aman_verma_1703</a>
                </div>
                <a href="https://leetcode.com/u/aman_verma_1703" target="_blank" rel="noopener noreferrer" className="cp-visit-btn">Visit Profile →</a>
              </div>
              
              <div className="cp-stats">
                <div className="cp-stat">
                  <span className="cp-stat-num gradient-text">{count}+</span>
                  <span className="cp-stat-label">Problems Solved</span>
                </div>
                <div className="cp-stat">
                  <span className="cp-stat-num" style={{ color: 'var(--cyan)' }}>DSA Focus</span>
                  <span className="cp-stat-label">Core Area</span>
                </div>
                <div className="cp-stat">
                  <span className="cp-stat-num" style={{ color: 'var(--purple-light)' }}>Continuous</span>
                  <span className="cp-stat-label">Learning &amp; Growth</span>
                </div>
              </div>

              <div className="cp-tags">
                {['Data Structures & Algorithms', 'Problem Solving Skills', 'Continuous Learning'].map(t => (
                  <span key={t} className="cp-tag">{t}</span>
                ))}
              </div>
            </div>

            {/* Developer Highlights Card */}
            <div className="coding-profile-card glass-card reveal">
              <div className="cp-header">
                <div className="cp-logo developer-logo" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--blue-light)', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <div className="cp-info">
                  <h3>Developer Highlights</h3>
                  <a href="https://github.com/amanv1703" target="_blank" rel="noopener noreferrer" className="cp-username">@amanv1703</a>
                </div>
                <a href="https://github.com/amanv1703" target="_blank" rel="noopener noreferrer" className="cp-visit-btn">Visit GitHub →</a>
              </div>

              <div className="cp-stats">
                <div className="cp-stat">
                  <span className="cp-stat-num" style={{ color: 'var(--cyan)' }}>React</span>
                  <span className="cp-stat-label">Development Focus</span>
                </div>
                <div className="cp-stat">
                  <span className="cp-stat-num" style={{ color: 'var(--purple-light)' }}>Full Stack</span>
                  <span className="cp-stat-label">Projects Built</span>
                </div>
                <div className="cp-stat">
                  <span className="cp-stat-num" style={{ color: 'var(--white)' }}>MERN</span>
                  <span className="cp-stat-label">Primary Stack</span>
                </div>
              </div>

              <div className="cp-tags">
                {['React.js & Redux', 'Node.js & Express.js', 'MongoDB & SQL Databases', 'RESTful API Services'].map(t => (
                  <span key={t} className="cp-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Focus areas */}
        <div className="focus-areas">
          {[
            { icon: '🌳', title: 'Data Structures', desc: 'Arrays, Trees, Graphs, Linked Lists, Stacks & Queues' },
            { icon: '⚡', title: 'Algorithms', desc: 'Sorting, Searching, Dynamic Programming, Greedy' },
            { icon: '🧩', title: 'Problem Solving', desc: 'Breaking complex problems into elegant solutions' },
            { icon: '🏆', title: 'Competitive Programming', desc: 'Regular practice on LeetCode and coding challenges' },
          ].map(f => (
            <div key={f.title} className="focus-card glass-card reveal">
              <div className="focus-icon">{f.icon}</div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


