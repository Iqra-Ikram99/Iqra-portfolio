import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import projImg from '../assets/profile.jpg'
import rentalImg from '../assets/rental-platform.jpeg'
import universityImg from '../assets/university-system.jpeg'
import calculatorImg from '../assets/calculator.jpeg'
import todoImg from '../assets/todo-app.png'


const projects = [
  {
    title: 'Rental Marketplace Platform',
    desc: 'A full-stack MERN rental platform enabling users to list, browse, and book properties. Features JWT auth, image uploads, search/filter, and real-time booking management.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT', 'Tailwind CSS'],
    live: 'https://rental-mern-project-demo-vercel.vercel.app/',
    github: 'https://github.com/Iqra-Ikram99',
    image: rentalImg, // Use sample asset (replace with your project image path in public/images or import other assets)
    fallbackColor: 'from-blue-500/20 to-purple-500/20',
    accent: 'bg-blue-500',
  },
  {
    title: 'University Management System',
    desc: 'Comprehensive university management web app with modules for student registration, course management, grade tracking, and admin dashboards.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'REST API', 'Express.js'],
    live: 'https://university-management-theta.vercel.app/',
    github: 'https://github.com/Iqra-Ikram99',
    image: universityImg,
    fallbackColor: 'from-green-500/20 to-teal-500/20',
    accent: 'bg-green-500',
  },
  {
    title: 'Advanced Scientific Calculator',
    desc: 'Feature-rich scientific calculator with support for complex mathematical expressions, history log, keyboard input, and responsive design.',
    tags: ['React.js', 'JavaScript', 'CSS3', 'Math.js'],
    live: 'https://calculator-lovat-five-12.vercel.app/',
    github: 'https://github.com/Iqra-Ikram99',
    image: calculatorImg,
    fallbackColor: 'from-yellow-500/20 to-orange-500/20',
    accent: 'bg-yellow-500',
  },
  {
    title: 'Interactive To-Do List Manager',
    desc: 'A clean, intuitive task manager with drag-and-drop reordering, categories, priorities, local persistence, and smooth micro-animations.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'LocalStorage'],
    live: 'https://todo-list-pink-ten-22.vercel.app/',
    github: 'https://github.com/Iqra-Ikram99',
    image: todoImg,
    fallbackColor: 'from-pink-500/20 to-red-500/20',
    accent: 'bg-pink-500',
  },
]


function ProjectImage({ image, title, fallbackColor }) {
  const [imageError, setImageError] = useState(false)

  if (imageError || !image) {
    // Fallback to gradient if image fails to load or doesn't exist
    return (
      <div className={`w-full h-44 rounded-xl bg-gradient-to-br ${fallbackColor} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="absolute border border-white/30 rounded-lg"
              style={{
                width: `${60 + i * 15}%`,
                height: `${40 + i * 10}%`,
                top: `${i * 8}%`,
                left: `${i * 5}%`,
              }}
            />
          ))}
        </div>
        <div className="text-center z-10 px-4">
          <div className="text-4xl mb-2">🚀</div>
          <span className="text-xs font-bold text-gray-600 dark:text-gray-300 bg-white/70 dark:bg-gray-800/70 rounded-full px-3 py-1">
            {title}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-44 rounded-xl overflow-hidden relative">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        onError={() => setImageError(true)}
      />
    </div>
  )
}

export default function Projects() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-main dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Header remains the same */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="section-label justify-center">
            <span className="w-5 h-px bg-yellow-accent" />
            Portfolio
            <span className="w-5 h-px bg-yellow-accent" />
          </div>
          <h2 className="section-title">
            Featured{' '}
            <span className="section-title-italic">Projects</span>
          </h2>
          <p className="text-text-muted dark:text-gray-400 mt-4 max-w-xl mx-auto text-sm md:text-base">
            A selection of real-world applications I've built using the MERN stack and modern web technologies.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              className="card overflow-hidden group"
            >
              {/* Project Image */}
              <div className="mb-5 relative overflow-hidden rounded-xl">
                <ProjectImage 
                  image={p.image} 
                  title={p.title} 
                  fallbackColor={p.fallbackColor}
                />
                
                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hovered === i ? 1 : 0 }}
                  className="absolute inset-0 bg-green-primary/80 rounded-xl flex items-center justify-center gap-4"
                >
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-primary hover:scale-110 transition-transform shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiExternalLink size={20} />
                  </a>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-yellow-accent rounded-full flex items-center justify-center text-green-primary hover:scale-110 transition-transform shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiGithub size={20} />
                  </a>
                </motion.div>
              </div>

              <h3 className="font-bold text-lg text-text-main dark:text-white mb-2 group-hover:text-green-primary dark:group-hover:text-green-300 transition-colors">
                {p.title}
              </h3>
              <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed mb-4">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-green-primary/10 dark:bg-green-primary/20 text-green-primary dark:text-green-300 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary text-xs justify-center"
                >
                  <FiExternalLink size={14} />
                  Live Demo
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-outline text-xs justify-center"
                >
                  <FiGithub size={14} />
                  GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}