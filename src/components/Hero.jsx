import { motion } from 'framer-motion'
import { ChevronDown, Download, ExternalLink } from 'lucide-react'

export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="mt-16 min-h-[calc(100vh-4rem)] flex items-center relative overflow-hidden bg-[#0d1526] text-white scroll-mt-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(37,99,235,.22),transparent_28%),radial-gradient(circle_at_20%_70%,rgba(14,165,233,.16),transparent_24%)]" />

      <div className="container-custom px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16 relative z-10">
        <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-10 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm uppercase tracking-[0.18em] text-[#93c5fd] font-bold mb-5">Software Developer & Infrastructure Engineer</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-6">
              Hi, I'm <span className="text-[#60a5fa]">Noufiya Nazeem</span>
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white/90 mb-5">
              I build digital products and reliable infrastructure.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-8">
              Full-stack developer delivering web applications, AI solutions, secure servers, domain systems and production deployments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold shadow-[0_12px_30px_rgba(37,99,235,.24)]"
              >
                View My Work <ExternalLink className="w-4 h-4" />
              </motion.button>
              <motion.a
                href="/NoufiyaNazeemResume.pdf"
                download="NoufiyaNazeem-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-white/20 bg-white/[0.06] text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Download CV <Download className="w-4 h-4" />
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-10 border-t border-white/10 pt-6"
            >
              <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4">
                {[
                  { value: '6+', label: 'Years of Experience' },
                  { value: '50+', label: 'Full-Stack Applications' },
                  { value: '5+', label: 'Countries' },
                  { value: '10x', label: 'Faster with AI Workflows' },
                ].map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <p className="text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</p>
                    <p className="mt-1 text-xs sm:text-sm leading-tight text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="absolute inset-10 rounded-lg bg-blue-500/10 blur-3xl" />
            <div className="relative w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-none lg:w-[min(32rem,42vw)] aspect-[4/5] overflow-hidden rounded-t-lg border border-blue-400/20 border-b-4 border-b-[#3b82f6] bg-[#111827]">
              <img src="/p.jpeg" alt="Noufiya Nazeem" className="w-full h-full object-cover object-top grayscale-[15%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1526] via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        <motion.button
          onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 p-2 text-slate-400"
          aria-label="Scroll to about"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </div>
    </section>
  )
} 