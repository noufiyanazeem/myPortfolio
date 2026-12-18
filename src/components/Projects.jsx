import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

// Helpers to sort projects by period end date ("Present" treated as current date)
const parseMonthYear = (value) => {
  if (!value) return new Date(0)
  if (!value.includes('/')) {
    const year = parseInt(value, 10)
    return Number.isNaN(year) ? new Date(0) : new Date(year, 0, 1)
  }
  const [mm, yyyy] = value.split('/').map((t) => t.trim())
  const month = parseInt(mm, 10)
  const year = parseInt(yyyy, 10)
  if (Number.isNaN(month) || Number.isNaN(year)) return new Date(0)
  return new Date(year, month - 1, 1)
}

const getPeriodEndDate = (period) => {
  if (!period || typeof period !== 'string') return new Date(0)
  if (!period.includes('-') && !period.toLowerCase().includes('present')) {
    return parseMonthYear(period)
  }
  const parts = period.split('-').map((p) => p.trim())
  const end = parts[1] || ''
  if (end.toLowerCase().includes('present')) return new Date()
  return parseMonthYear(end)
}

const sortProjectsByEndDateDesc = (list) => {
  return [...list].sort((a, b) => getPeriodEndDate(b.period) - getPeriodEndDate(a.period))
}
const projects = [
  {
    id: 8,
    title: 'Kahkashan Businessmen Services Website',
    description: 'Website for a Dubai business setup, PRO and visa services company, built with Next.js, including deployment, domain and DNS configuration, SSL and business email setup.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Next.js', 'Nginx', 'DNS', 'SSL', 'Business Email'],
    liveUrl: 'https://www.kahkashan.ae/',
    featured: true,
    period: '2026'
  },
  {
    id: 9,
    title: 'Gevyra Global Trading Platform',
    description: 'Designed and developed a trading platform for Gevyra Global, including application development, API integration, secure deployment and ongoing server and security management.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Next.js', 'Node.js', 'REST APIs', 'VPS', 'Security'],
    liveUrl: 'https://gevyra.com/',
    featured: true,
    period: '2026'
  },
  {
    id: 10,
    title: 'Gevyra IT Solutions',
    description: 'Built and deployed the Gevyra IT Solutions website with production infrastructure, DNS, SSL and ongoing maintenance.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Web Development', 'DNS', 'SSL', 'Deployment', 'Maintenance'],
    liveUrl: 'https://gevyra.ae/',
    featured: true,
    period: '2026'
  },
  {
    id: 13,
    title: 'Gevyra Marketing',
    description: 'Developed the Gevyra marketing website and handled hosting, domain configuration, deployment and security setup.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Web Development', 'Hosting', 'DNS', 'SSL', 'Security'],
    liveUrl: 'https://gevyra.in/',
    featured: true,
    period: '2026'
  },
  {
    id: 14,
    title: 'Bonafx Trading Platform',
    description: 'Built a trading web platform for Bonafx, including backend management, payment gateway integration, server administration and infrastructure security.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Payment Gateway', 'Backend', 'DNS', 'SSL', 'Server Administration'],
    liveUrl: 'https://bonafx.com/',
    featured: true,
    period: '2026'
  },
  {
    id: 15,
    title: 'GTech Digital Platform',
    description: 'Designed, developed and deployed the GTech website, with domain and hosting configuration and production monitoring.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Web Development', 'Hosting', 'DNS', 'SSL', 'Monitoring'],
    liveUrl: 'https://www.g-tech.me/',
    featured: true,
    period: '2026'
  },
  {
    id: 16,
    title: 'PPB Commercial Brokerage & Trading',
    description: 'Created and maintained the PPB commercial brokerage and trading website, covering responsive development, deployment, domain setup and production security.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Responsive Web', 'Deployment', 'DNS', 'SSL', 'Security'],
    liveUrl: 'https://ppb.ae/',
    featured: true,
    period: '2026'
  },
  {
    id: 11,
    title: "Accountants' Office Dashboard",
    description: 'Full-stack accounting dashboard for daily office accounting operations, record management and secure user access.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Dashboard', 'Full-Stack', 'Database', 'Authentication'],
    featured: false,
    period: '2026'
  },
  {
    id: 12,
    title: 'Live Chat & AI Chatbot Platform',
    description: 'AI-powered support chatbot with an admin dashboard for live conversation monitoring and real-time agent takeover from the bot.',
    image: '/api/placeholder/400/250',
    category: 'AI & ML',
    tech: ['AI Chatbot', 'Live Chat', 'Admin Dashboard', 'Real-time'],
    featured: true,
    period: '2026'
  },
  {
    id: 1,
    title: 'Hugging Face RAG Document QA',
    description: 'Built a full-stack AI Q&A system for querying PDFs using embeddings and LLMs. Backend: Python, Flask, PyPDF2, FAISS, sentence-transformers for PDF ingestion, text chunking, and vector search. Frontend: Next.js for PDF upload, document selection, question submission, and real-time answer display. Integrated Hugging Face Transformers QA pipeline for AI-powered answers.',
    image: '/api/placeholder/400/250',
    category: 'AI & ML',
    tech: ['Python', 'Flask', 'FAISS', 'Hugging Face', 'Next.js', 'PyPDF2', 'Vector Search'],
    liveUrl: '#',
    // githubUrl: '#',
    featured: true,
    period: '2025'
  },
  {
    id: 2,
    title: 'AI-Powered ATS Resume Analyzer',
    description: 'Built an ATS-powered resume analysis system using Google Gemini LLM, Streamlit, and Python. Integrated Google AI Studio API key authentication and securely managed environment variables using .env. Used Gemini 2.x models to evaluate resumes and generate structured JSON outputs. Implemented PDF text extraction using PyPDF2 and automated job description comparison. Designed a clean, user-friendly Streamlit web interface for uploading resumes and viewing AI-generated insights.',
    image: '/api/placeholder/400/250',
    category: 'AI & ML',
    tech: ['Google Gemini LLM', 'Streamlit', 'Python', 'PyPDF2', 'Google AI Studio'],
    liveUrl: '#',
    githubUrl: 'https://github.com/noufiyanazeem/atstrackingsystem',
    featured: true,
    period: '2025'
  },
  {
    id: 3,
    title: 'AI Customer Support Chatbot',
    description: 'Built a real-time AI chatbot using Groq’s LLaMA 3.1 model for fast and accurate natural-language answers. Developed a chat API using Next.js App Router, delivering multi-turn conversations without predefined rules. Stored user queries and chatbot responses in Supabase for analytics and conversation history. Designed a modern UI using Tailwind CSS with seamless message streaming and error handling. Supports general knowledge queries, math, and customer support FAQs with high accuracy.',
    image: '/api/placeholder/400/250',
    category: 'AI & ML',
    tech: ['Groq LLaMA 3.1', 'Supabase', 'Next.js', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: 'https://github.com/noufiyanazeem/aicustomerchatbot',
    featured: true,
    period: '2025'
  },
  {
    id: 4,
    title: 'AI-Powered Web Automation - Tourism Platform',
    description: 'Designed, developed, and deployed a responsive tourism web platform featuring interactive UI cards, wishlist, cart, and booking functionalities. Built the frontend entirely using Firebase AI Studio with Next.js, and managed the backend using Supabase for authentication, data storage, and booking management. Utilized AI tools like Cursor AI, Firebase AI Studio, ChatGPT, and Gemini to accelerate development, streamline debugging, and assist in code generation. Version-controlled using Git for structured and maintainable development. Handled branding and design work, creating all visual assets including logos, business cards, and UI visuals.',
    image: '/api/placeholder/400/250',
    category: 'Web Development',
    tech: ['Next.js', 'Supabase', 'Firebase AI Studio', 'WhatsApp API', 'Git', 'Cursor AI', 'ChatGPT', 'Gemini'],
    liveUrl: 'https://dubai-horizon-v3.vercel.app/',
    githubUrl: '#',
    featured: true,
    period: '2025'
  },
  {
    id: 5,
    title: 'HR Analytics Dashboard',
    description: 'Built an interactive HR dashboard visualizing attrition, tenure, and demographics. Applied data modelling and DAX to compute real-time KPIs such as attrition rate and average salary. Enhanced HR decision-making through data-driven insights and visual storytelling.',
    image: '/api/placeholder/400/250',
    category: 'Data Analytics',
    tech: ['Power BI', 'Excel', 'Data Modeling', 'DAX Measures'],
    // liveUrl: '#',
    // githubUrl: '#',
    featured: true,
    period: '2024'
  },
  {
    id: 6,
    title: 'Two-Player Games Suite',
    description: 'Designed a Python-based multi-game app with scoreboard, sound, and offline mode, achieving 20+ installs in the first month. Interactive and dynamic collection of classic two-player games implemented in Python.',
    image: '/api/placeholder/400/250',
    category: 'Game Development',
    tech: ['Python', 'Pygame', 'Game Development'],
    liveUrl: '#',
    githubUrl: 'https://github.com/noufiyanazeem/TwoPlayerGame',
    featured: false,
    period: '2024'
  },
  ]

const categories = ['All', 'AI & ML', 'Web Development', 'Data Analytics', 'Game Development']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [filteredProjects, setFilteredProjects] = useState(sortProjectsByEndDateDesc(projects))

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    const next = category === 'All'
      ? projects
      : projects.filter((project) => project.category === category)
    setFilteredProjects(sortProjectsByEndDateDesc(next))
  }

  return (
    <section id="projects" className="section-padding scroll-mt-16">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white mb-4">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
            Explore my latest work showcasing expertise in AI, web development, and automation solutions.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category
                ? 'bg-primary-600 text-white shadow-lg'
                : 'glass dark:glass-dark text-dark-700 dark:text-white hover:bg-white/20 dark:hover:bg-dark-700/50'
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group modern-card dark:modern-card-dark rounded-xl overflow-hidden hover:shadow-3xl transition-all duration-500"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/50 dark:to-primary-800/50 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-primary-600/20 flex items-center justify-center">
                    {project.id === 1 && (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mb-3">
                          <span className="text-white text-3xl font-bold">🤖</span>
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">RAG System</p>
                      </div>
                    )}
                    {project.id === 2 && (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-3">
                          <span className="text-white text-3xl font-bold">📄</span>
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">ATS Analyzer</p>
                      </div>
                    )}
                    {project.id === 3 && (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-3">
                          <span className="text-white text-3xl font-bold">💬</span>
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">AI Chatbot</p>
                      </div>
                    )}
                    {project.id === 4 && (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-3">
                          <span className="text-white text-3xl font-bold">🌐</span>
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">Web Platform</p>
                      </div>
                    )}
                    {project.id === 5 && (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-3">
                          <span className="text-white text-3xl font-bold">📊</span>
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">HR Analytics</p>
                      </div>
                    )}
                    {project.id === 6 && (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center mb-3">
                          <span className="text-white text-3xl font-bold">🎮</span>
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">Game Suite</p>
                      </div>
                    )}
                                        {[8, 9, 10, 13, 14, 15, 16].includes(project.id) && (
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-3">
                          <span className="text-white text-3xl font-bold">🌐</span>
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">Live Website</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">

                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/50 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.featured && (
                        <span className="text-xs font-medium text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/40 px-2 py-1 rounded-md">
                          Featured
                        </span>
                      )}
                      <span className="text-xs text-dark-500 dark:text-dark-400">
                        {project.period}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-dark-800 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-dark-600 dark:text-dark-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-dark-500 dark:text-dark-400 bg-dark-100 dark:bg-dark-700 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex justify-center gap-3">
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </motion.a>
                    )}

                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
} 