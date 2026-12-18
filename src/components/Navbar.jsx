import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Menu, X } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'

const navItems = [
  { name: 'Profile', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Work', href: '#projects' },
  { name: 'Expertise', href: '#skills' },
  { name: 'Credentials', href: '#certifications' },
  { name: 'Services', href: '#services' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isConnectOpen, setIsConnectOpen] = useState(false)

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-[100] h-16 border-b border-white/10 bg-[#0d1526]/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,.22)]"
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            onClick={() => scrollToSection('#home')}
            className="text-xl sm:text-2xl font-bold text-dark-900 dark:text-white"
          >
            Noufiya<span className="text-primary-500">.Nazeem</span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(item.href)}
                className="text-dark-700 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* Header Connect Button & Mobile Menu */}
          <div className="flex items-center gap-3 relative">
            <div className="relative hidden md:block">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => setIsConnectOpen((open) => !open)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,.24)] hover:bg-primary-700 transition-colors"
                aria-expanded={isConnectOpen}
              >
                Let's Connect
                <span aria-hidden="true" className="text-xs">⌄</span>
              </motion.button>

              <AnimatePresence>
                {isConnectOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 top-12 w-64 rounded-lg border border-white/10 bg-[#111827] p-2 shadow-2xl"
                  >
                    <a
                      href="https://wa.me/971561223698?text=Hello%20Noufiya%2C%20I'd%20like%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsConnectOpen(false)}
                      className="flex items-center gap-3 rounded-md px-3 py-3 text-white hover:bg-white/10 transition-colors"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-xs font-bold">WA</span>
                      <span>
                        <span className="block text-sm font-semibold">WhatsApp</span>
                        <span className="text-xs text-slate-400">Chat instantly</span>
                      </span>
                    </a>
                    <a
                      href="mailto:noufnoufiyanazeem@gmail.com?subject=Project%20Inquiry"
                      onClick={() => setIsConnectOpen(false)}
                      className="flex items-center gap-3 rounded-md px-3 py-3 text-white hover:bg-white/10 transition-colors"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600"><Mail className="h-4 w-4" /></span>
                      <span>
                        <span className="block text-sm font-semibold">Email</span>
                        <span className="text-xs text-slate-400">Open email app</span>
                      </span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-full glass dark:glass-dark hover:bg-white/20 dark:hover:bg-dark-700/50 transition-colors duration-200"
            >
              {isOpen ? (
                <X className="w-5 h-5 text-dark-700 dark:text-white" />
              ) : (
                <Menu className="w-5 h-5 text-dark-700 dark:text-white" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass dark:glass-dark rounded-lg mt-2 overflow-hidden"
            >
              <div className="px-4 py-2 space-y-2">
                {navItems.map((item) => (
                  <motion.button
                    key={item.name}
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left py-2 px-3 rounded-md text-dark-700 dark:text-white hover:bg-white/20 dark:hover:bg-dark-700/50 transition-colors duration-200 font-medium"
                  >
                    {item.name}
                  </motion.button>
                ))}
                <a
                  href="https://wa.me/971561223698?text=Hello%20Noufiya%2C%20I'd%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="block w-full rounded-md bg-[#25D366] px-3 py-2 text-left font-semibold text-white"
                >
                  Let's Connect on WhatsApp
                </a>
                <a
                  href="mailto:noufnoufiyanazeem@gmail.com?subject=Project%20Inquiry"
                  onClick={() => setIsOpen(false)}
                  className="block w-full rounded-md bg-primary-600 px-3 py-2 text-left font-semibold text-white"
                >
                  Connect by Email
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
} 