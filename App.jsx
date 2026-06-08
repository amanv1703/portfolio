import { useState, useEffect } from 'react'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Coding from './components/Coding'
import Achievements from './components/Achievements'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'

// ── Global scroll progress bar ──────────────────────────────────────────────
function useScrollProgress() {
  useEffect(() => {
    const bar = document.createElement('div')
    bar.id = 'scroll-progress'
    bar.style.width = '0'
    document.body.appendChild(bar)

    const onScroll = () => {
      const winH = document.documentElement.scrollHeight - window.innerHeight
      bar.style.width = ((window.scrollY / winH) * 100) + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      bar.remove()
    }
  }, [])
}

// ── Global 3-D card tilt ─────────────────────────────────────────────────────
function useCardTilt() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.currentTarget
      const { left, top, width, height } = card.getBoundingClientRect()
      const x = e.clientX - left - width / 2
      const y = e.clientY - top - height / 2
      card.style.transform = `perspective(1000px) rotateX(${(-y / height) * 8}deg) rotateY(${(x / width) * 8}deg) translateY(-4px)`
    }
    const onLeave = (e) => {
      e.currentTarget.style.transform = ''
    }

    // Attach after a tick so all cards are rendered
    const timer = setTimeout(() => {
      document.querySelectorAll('.glass-card').forEach((card) => {
        card.addEventListener('mousemove', onMove)
        card.addEventListener('mouseleave', onLeave)
      })
    }, 300)

    return () => {
      clearTimeout(timer)
      document.querySelectorAll('.glass-card').forEach((card) => {
        card.removeEventListener('mousemove', onMove)
        card.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])
}

// ── Global magnetic buttons ──────────────────────────────────────────────────
function useMagneticButtons() {
  useEffect(() => {
    const onMove = (e) => {
      const btn = e.currentTarget
      const { left, top, width, height } = btn.getBoundingClientRect()
      const x = e.clientX - left - width / 2
      const y = e.clientY - top - height / 2
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
    }
    const onLeave = (e) => {
      const btn = e.currentTarget
      btn.style.transition = 'transform 0.45s cubic-bezier(0.4,0,0.2,1)'
      btn.style.transform = ''
      setTimeout(() => { btn.style.transition = '' }, 450)
    }

    const timer = setTimeout(() => {
      document.querySelectorAll('.magnetic-btn').forEach((btn) => {
        btn.addEventListener('mousemove', onMove)
        btn.addEventListener('mouseleave', onLeave)
      })
    }, 300)

    return () => {
      clearTimeout(timer)
      document.querySelectorAll('.magnetic-btn').forEach((btn) => {
        btn.removeEventListener('mousemove', onMove)
        btn.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])
}

// ── Console branding ─────────────────────────────────────────────────────────
function useConsoleBranding() {
  useEffect(() => {
    console.log(
      '%c🚀 Aman Verma Portfolio',
      'font-size:22px;font-weight:900;background:linear-gradient(135deg,#3B82F6,#8B5CF6,#06B6D4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;padding:6px 0'
    )
    console.log('%cFull Stack Developer | Problem Solver | CSE Student', 'color:#60a5fa;font-size:13px')
    console.log('%c⚛️  Built with React + Vite', 'color:#a78bfa;font-size:12px')
    console.log('%c💻 GitHub: github.com/amanv1703', 'color:#22d3ee;font-size:12px')
  }, [])
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  useScrollProgress()
  useCardTilt()
  useMagneticButtons()
  useConsoleBranding()

  return (
    <>
      <Loader loading={loading} />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Coding />
        <Achievements />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
