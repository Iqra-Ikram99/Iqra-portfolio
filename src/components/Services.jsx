import React from 'react'
import { motion } from 'framer-motion'
import { FiMonitor, FiServer, FiCode, FiDatabase, FiSmartphone, FiLayers } from 'react-icons/fi'

const services = [
  {
    icon: <FiMonitor size={28} />,
    title: 'Frontend Development',
    desc: 'Crafting pixel-perfect, responsive UIs with React.js, Tailwind CSS, and modern JavaScript for exceptional user experiences.',
  },
  {
    icon: <FiServer size={28} />,
    title: 'Backend Development',
    desc: 'Building robust, scalable server-side applications with Node.js and Express.js — clean architecture, secure logic.',
  },
  {
    icon: <FiCode size={28} />,
    title: 'REST API Development',
    desc: 'Designing and developing structured, secure REST APIs with JWT authentication and proper request/response handling.',
  },
  {
    icon: <FiDatabase size={28} />,
    title: 'Database Design',
    desc: 'Architecting efficient MongoDB schemas, optimizing queries, and managing data relationships for scalable applications.',
  },
  {
    icon: <FiSmartphone size={28} />,
    title: 'Responsive Web Design',
    desc: 'Every interface I build is mobile-first, tested across devices, and designed to look great at every screen size.',
  },
  {
    icon: <FiLayers size={28} />,
    title: 'Full Stack MERN Apps',
    desc: 'End-to-end MERN stack applications — from database design to deployed frontend, delivered as complete products.',
  },
]

const MarqueeTicker = () => {
  const items = ['Full Stack Development', 'REST API Design', 'MERN Stack', 'MongoDB', 'React.js', 'Node.js', 'Responsive Design', 'JWT Auth']
  return (
    <div className="w-full overflow-hidden bg-green-primary py-4 my-16">
      <div className="animate-marquee flex gap-12 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-white font-semibold text-sm uppercase tracking-widest flex items-center gap-4">
            {item}
            <span className="text-yellow-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <>
      <MarqueeTicker />

      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-main dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="section-label">
                <span className="w-5 h-px bg-yellow-accent" />
                What I Do
              </div>
              <h2 className="section-title">
                <span className="section-title-italic">Services</span>{' '}
                I Provide
              </h2>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="card group cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-primary/10 dark:bg-green-primary/20 flex items-center justify-center text-green-primary dark:text-green-300 mb-5 group-hover:bg-green-primary group-hover:text-white transition-colors duration-300">
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-3">{s.title}</h3>
                <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed mb-5">{s.desc}</p>
                <span className="text-green-primary dark:text-green-300 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <span className="text-yellow-accent">→</span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
