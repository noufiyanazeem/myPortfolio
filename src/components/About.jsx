import { motion } from 'framer-motion'
import { Download, Code, Brain, Zap, Server } from 'lucide-react'

const expertiseAreas = [
  {
    icon: Code,
    title: 'Full-Stack Development',
    description: 'Web applications, backends and admin dashboards with Next.js, React and Node.js, plus API and payment gateway integration.'
  },
  {
    icon: Server,
    title: 'Servers & Hosting',
    description: 'VPS administration on Ubuntu, Linux and Windows Server with Nginx, PM2, cPanel, WHM and Plesk, including deployments and updates.'
  },
  {
    icon: Zap,
    title: 'Domains, DNS, SSL & Email',
    description: 'Domain management, DNS, SSL/TLS, Cloudflare, and business email with SMTP, Mailgun, SPF, DKIM and DMARC.'
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    description: 'AI chatbots with live-chat dashboards, WhatsApp automation with Pabbly, and AI-assisted development.'
  }
]

export default function About() {
  return (
    <section id="about" className="section-padding scroll-mt-16">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white mb-4">
Profile
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-dark-800 dark:text-white mb-6">
              Software Developer & Infrastructure Engineer
            </h3>
            <div className="space-y-4 text-dark-600 dark:text-dark-300 text-lg leading-relaxed">
              <p>
                Results-driven IT professional with hands-on experience in full-stack web development, data analysis, IT operations,
                and technical project coordination. Skilled in developing web applications, dashboards, and business solutions,
                alongside managing production infrastructure, Linux and Windows servers, hosting environments, domains, DNS,
                SSL/TLS, and Cloudflare.
              </p>
              <p>
                Experienced in API and payment gateway integrations, database management (Supabase, PostgreSQL, and MySQL),
                email infrastructure, security monitoring, deployment, and technical troubleshooting. Adept at managing multiple
                projects, coordinating cross-functional teams, maintaining technical documentation, and ensuring efficient
                business operations.
              </p>
              <p>
                Proficient in modern development technologies and AI-assisted tools, including Cursor AI, GitHub Copilot,
                ChatGPT, and Gemini, with a strong ability to adapt, analyse problems, and deliver reliable solutions.
                Based in Dubai, UAE, and committed to leveraging technical expertise and analytical capabilities to drive
                operational efficiency and business growth.
              </p>
            </div>
            
            <motion.a
              href="/NoufiyaNazeemResume.pdf"
              download="NoufiyaNazeem-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 inline-flex cursor-pointer"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Work Experience & Expertise */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >




            {/* Expertise Areas */}
            {expertiseAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * (index + 2) }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="glass dark:glass-dark p-6 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                    <area.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-dark-800 dark:text-white mb-2">
                      {area.title}
                    </h4>
                    <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
} 