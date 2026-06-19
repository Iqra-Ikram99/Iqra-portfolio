import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiGithub } from 'react-icons/fi'
import { HiOutlineLocationMarker } from 'react-icons/hi'
// To use your own photo, place it at src/assets/profile.jpg and update this import:
import profileImg from '../assets/profile.jpg'


const badges = [
  { label: 'React.js', color: 'bg-blue-50 text-blue-600 border-blue-100', delay: 0 },
  { label: 'Node.js', color: 'bg-green-50 text-green-700 border-green-100', delay: 0.3 },
  { label: 'Express.js', color: 'bg-gray-50 text-gray-700 border-gray-200', delay: 0.6 },
  { label: 'MongoDB', color: 'bg-emerald-50 text-emerald-700 border-emerald-100', delay: 0.9 },
  { label: 'JavaScript', color: 'bg-yellow-50 text-yellow-700 border-yellow-100', delay: 1.2 },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 flex items-center relative overflow-hidden bg-bg-main dark:bg-gray-900"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-yellow-accent" />
        <div className="absolute bottom-20 right-40 w-32 h-32 rounded-full bg-green-primary" />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Label */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
              <span className="w-6 h-px bg-yellow-accent" />
              <span className="text-yellow-accent font-semibold text-sm tracking-wider uppercase">
                Hello There!
              </span>
              <span className="w-6 h-px bg-yellow-accent" />
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-main dark:text-white leading-tight mb-2"
            >
              I'm{' '}
              <span className="font-display italic text-green-primary dark:text-green-300">
                Iqra Ikram,
              </span>
            </motion.h1>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-main dark:text-white leading-tight mb-2"
            >
              MERN Stack Developer
            </motion.h2>
            <motion.h3
              variants={itemVariants}
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-main dark:text-white leading-tight mb-6"
            >
              Based in Pakistan.
            </motion.h3>

            {/* Location */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 text-text-muted dark:text-gray-400 text-sm mb-6"
            >
              <HiOutlineLocationMarker className="text-yellow-accent" size={16} />
              <span>Lahore, Pakistan</span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-text-muted dark:text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-lg"
            >
              Full-Stack MERN Developer passionate about building scalable web applications,
              secure REST APIs, responsive interfaces, and user-focused digital experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
              <button onClick={scrollToProjects} className="btn-primary">
                View My Projects
                <FiArrowRight size={16} />
              </button>
              <button onClick={scrollToContact} className="btn-outline">
                Hire Me
              </button>
            </motion.div>

            {/* Badges Row */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span
                  key={badge.label}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${badge.color} dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300`}
                >
                  {badge.label}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="order-1 lg:order-2 relative flex justify-center"
          >
            {/* Yellow circle background */}
            <div className="absolute w-72 h-72 md:w-80 md:h-80 rounded-full bg-yellow-accent/20 dark:bg-yellow-accent/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute w-56 h-56 md:w-64 md:h-64 rounded-full bg-yellow-accent/30 dark:bg-yellow-accent/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

            {/* Profile Image */}
            <div className="relative z-10">
              <div className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                <img
                  src={profileImg}
                  alt="Iqra Ikram"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=faces'
                  }}
                />
              </div>

              {/* Floating badges around image */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-8 bg-white dark:bg-gray-800 shadow-lg rounded-full px-4 py-2 flex items-center gap-2 border border-gray-100 dark:border-gray-700"
              >
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs font-semibold text-text-main dark:text-gray-200 whitespace-nowrap">
                  Available for Work
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 -right-6 bg-green-primary text-white shadow-lg rounded-2xl px-4 py-2"
              >
                <span className="text-xs font-bold whitespace-nowrap">Full Stack Dev</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/2 -right-12 bg-yellow-accent shadow-lg rounded-2xl px-3 py-2"
              >
                <span className="text-xs font-bold text-green-primary whitespace-nowrap">MERN Stack</span>
              </motion.div>

              {/* Decorative dots */}
              <div className="absolute -bottom-8 -left-8 grid grid-cols-4 gap-1.5">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-green-primary/20 dark:bg-green-400/20" />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
