import React from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight } from 'react-icons/fi'
import profileImg from '../assets/profile.jpg'

const stats = [
  { value: '4+', label: 'Projects Completed' },
  { value: '1000+', label: 'Coding Hours' },
  { value: 'MERN', label: 'Stack Developer' },
  { value: '95%', label: 'Responsive Compatibility' },
]

const skillTags = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB',
  'JavaScript', 'REST APIs', 'Tailwind CSS', 'Git',
]

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-green-primary dark:bg-gray-800 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white/5 -translate-x-32 -translate-y-32" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-white/5 translate-x-40 translate-y-40" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Circle bg */}
            <div className="absolute w-72 h-72 rounded-full bg-yellow-accent/25 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

            {/* Profile image */}
            <div className="relative z-10 w-64 h-64 rounded-full overflow-hidden border-4 border-yellow-accent shadow-2xl">
              <img
                src={profileImg}
                alt="Iqra Ikram"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Floating skill tags */}
            {skillTags.map((tag, i) => {
              const positions = [
                '-top-2 left-4', 'top-4 -right-4', '-bottom-4 right-8',
                '-bottom-2 left-0', 'top-1/3 -left-8', 'top-2/3 -right-6',
                'top-1/2 left-2', '-top-4 right-4',
              ]
              const delays = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]
              return (
                <motion.span
                  key={tag}
                  className={`absolute ${positions[i]} bg-white/90 dark:bg-gray-800/90 text-green-primary dark:text-green-300 text-xs font-bold rounded-full px-3 py-1.5 shadow-md`}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: delays[i], ease: 'easeInOut' }}
                >
                  {tag}
                </motion.span>
              )
            })}
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-px bg-yellow-accent" />
              <span className="text-yellow-accent font-semibold text-sm uppercase tracking-wider">
                About Me
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
              Who is{' '}
              <span className="font-display italic text-yellow-accent">Iqra Ikram?</span>
            </h2>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-10 mt-5">
              I am a Full-Stack MERN Developer focused on building responsive and scalable web
              applications. I enjoy solving real-world problems through clean code and intuitive
              user experiences. With a strong foundation in both frontend and backend technologies,
              I bring ideas to life from conception to deployment.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-accent mb-1">{s.value}</div>
                  <div className="text-white/70 text-xs leading-tight">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Download CV */}
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-yellow-accent text-green-primary font-bold px-6 py-3 rounded-full hover:bg-yellow-light transition-all duration-300 shadow-lg hover:-translate-y-0.5"
              >
                <FiDownload size={18} />
                Download CV
              </a>
              <a
                href="https://github.com/Iqra-Ikram99"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors"
              >
                View GitHub <FiArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
