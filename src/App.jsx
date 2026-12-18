import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import WorkExperience from './components/WorkExperience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Services from './components/Services'
import Contact from './components/Contact'
import NetworkBackground from './components/NetworkBackground'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    document.documentElement.classList.add('dark')

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#11111f] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white">Loading Portfolio...</h2>
        </motion.div>
      </div>
    )
  }

  return (
      <div className="relative min-h-screen overflow-hidden bg-dark-900">
        <NetworkBackground />
        <div className="fixed inset-x-0 top-0 z-[100]">
          <Navbar />
        </div>
        <main className="relative z-10">
          <Hero />
          <About />
          <WorkExperience />
          <Education />
          <Projects />
          <Skills />
          <Certifications />
          <Services />
          <Contact />
        </main>
        <motion.a
          href="https://wa.me/971561223698?text=Hello%20Noufiya%2C%20I'd%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open WhatsApp chat"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 1.2 }}
          whileHover={{ y: -4, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="fixed bottom-5 right-5 z-[110] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_rgba(37,211,102,.38)] hover:bg-[#20bd5a] transition-colors"
        >
          <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 fill-current">
            <path d="M16.01 3C8.84 3 3 8.82 3 15.99c0 2.28.6 4.51 1.74 6.47L3 29l6.68-1.75a13 13 0 0 0 6.33 1.62C23.17 28.87 29 23.05 29 15.99S23.17 3 16.01 3Zm7.5 18.31c-.33.92-1.91 1.76-2.65 1.87-.68.1-1.55.14-2.5-.15-.58-.18-1.32-.43-2.27-.84-3.99-1.72-6.59-5.73-6.79-6-.2-.27-1.62-2.15-1.62-4.1 0-1.95 1.02-2.91 1.38-3.31.36-.4.79-.5 1.05-.5h.76c.24.01.57-.09.89.68.33.78 1.12 2.73 1.22 2.93.1.2.17.43.03.7-.13.27-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.41.42-.17.82.23.4 1.04 1.71 2.23 2.77 1.53 1.36 2.82 1.78 3.22 1.98.4.2.63.17.86-.1.23-.27 1-1.16 1.27-1.56.27-.4.53-.33.89-.2.36.13 2.31 1.09 2.71 1.29.4.2.66.3.76.47.1.17.1.99-.23 1.91Z" />
          </svg>
        </motion.a>
      </div>
  )
}

export default App
