import { useState, useRef, useEffect } from 'react'

const SOCIALS = [
  {
    href: 'https://github.com/amanv1703', label: 'GitHub', cls: 'github-btn',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
  },
  {
    href: 'https://linkedin.com/in/aman-verma-2966b6298', label: 'LinkedIn', cls: 'linkedin-btn',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  {
    href: 'https://leetcode.com/u/aman_verma_1703', label: 'LeetCode', cls: 'leetcode-btn',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>,
  },
  {
    href: 'mailto:amanver6664@gmail.com', label: 'Email', cls: 'mail-btn',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.subject || !form.message) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return
    setStatus('sending')
    setTimeout(() => {
      setStatus('success')
      setTimeout(() => {
        setStatus('idle')
        setForm({ name: '', email: '', subject: '', message: '' })
      }, 5000)
    }, 1800)
  }

  return (
    <section id="contact" className="contact section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Get in touch</div>
          <h2 className="section-title">Let's Build Something <span className="gradient-text">Amazing Together</span></h2>
          <p className="section-subtitle">Open for internships, collaborations, and exciting opportunities</p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info-col reveal">
            <div className="contact-info-card glass-card">
              <h3>Contact Information</h3>
              <div className="contact-details">
                <a href="mailto:amanver6664@gmail.com" className="contact-detail-item">
                  <div className="contact-detail-icon">📧</div>
                  <div>
                    <span className="contact-detail-label">Email</span>
                    <span className="contact-detail-value">amanver6664@gmail.com</span>
                  </div>
                </a>
                <a href="tel:+916265966593" className="contact-detail-item">
                  <div className="contact-detail-icon">📱</div>
                  <div>
                    <span className="contact-detail-label">Phone</span>
                    <span className="contact-detail-value">+91 6265966593</span>
                  </div>
                </a>
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">📍</div>
                  <div>
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">Budni, Madhya Pradesh, India</span>
                  </div>
                </div>
              </div>
              <div className="social-links">
                <h4>Connect with me</h4>
                <div className="social-grid">
                  {SOCIALS.map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                      className={`social-btn ${s.cls} magnetic-btn`} aria-label={s.label}>
                      {s.icon}
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-col reveal">
            <div className="contact-form-card glass-card">
              <h3>Send a Message</h3>
              {status === 'success' ? (
                <div className="form-success">
                  <div className="success-icon">✅</div>
                  <h4>Message Sent!</h4>
                  <p>Thanks for reaching out. I'll get back to you soon!</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input id="contact-name" name="name" type="text" placeholder="John Doe"
                      value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Your Email</label>
                    <input id="contact-email" name="email" type="email" placeholder="john@example.com"
                      value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <input id="contact-subject" name="subject" type="text" placeholder="Internship Opportunity / Collaboration"
                      value={form.subject} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea id="contact-message" name="message" rows="5" placeholder="Hi Aman, I'd love to discuss..."
                      value={form.message} onChange={handleChange} required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full magnetic-btn" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending...' : 'Send Message 🚀'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
