import { motion } from 'framer-motion'
import { Code2, CloudCog, ShieldCheck, Bot, Database, Globe2 } from 'lucide-react'

const services = [
  {
    title: 'Full-Stack Development',
    description: 'Modern web applications, dashboards and business platforms built with React, Next.js and Node.js.',
    icon: Code2,
  },
  {
    title: 'AI & Automation',
    description: 'AI chatbots, workflow automation and data-driven solutions designed for practical business operations.',
    icon: Bot,
  },
  {
    title: 'Server & Cloud Infrastructure',
    description: 'VPS setup, Nginx, PM2, deployment, monitoring, updates and reliable production hosting.',
    icon: CloudCog,
  },
  {
    title: 'Security & Domain Management',
    description: 'DNS, SSL/TLS, Cloudflare, access controls and security configuration for live websites.',
    icon: ShieldCheck,
  },
  {
    title: 'Database & API Integration',
    description: 'Supabase, PostgreSQL, REST APIs, payment gateways and secure application integrations.',
    icon: Database,
  },
  {
    title: 'Domain, Hosting & Email',
    description: 'Domain registration and transfers, cPanel or Plesk management, business email and deliverability setup.',
    icon: Globe2,
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding scroll-mt-16">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm uppercase tracking-[0.18em] text-primary-400 font-bold mb-3">What I Offer</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-800 dark:text-white mb-4">Services</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
            End-to-end technology services from software development and automation to infrastructure and security.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="modern-card dark:modern-card-dark p-6"
            >
              <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center mb-5">
                <service.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-dark-800 dark:text-white mb-3">{service.title}</h3>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
