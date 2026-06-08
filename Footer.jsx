export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-text">AV</span>
            <span>Aman Verma</span>
          </div>
          <p className="footer-tagline">Full Stack Developer | Problem Solver | Computer Science Engineer</p>
          <div className="footer-links">
            {['#home', '#about', '#projects', '#contact'].map(href => (
              <button key={href} onClick={() => scrollTo(href)}>
                {href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
              </button>
            ))}
          </div>
          <p className="footer-copy">© 2025 Aman Verma. Crafted with ❤️ and lots of ☕</p>
        </div>
      </div>
    </footer>
  )
}
