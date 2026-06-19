import React from 'react'
import { motion } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi'
import { FiBook, FiCalendar, FiMapPin } from 'react-icons/fi'

const coursework = [
  'Web Development',
  'Software Engineering',
  'Database Systems',
  'Data Structures',
  'Object-Oriented Programming',
  'Computer Networks',
  'Operating Systems',
  'Algorithms & Complexity',
]

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-850">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="section-label justify-center">
            <span className="w-5 h-px bg-yellow-accent" />
            Background
            <span className="w-5 h-px bg-yellow-accent" />
          </div>
          <h2 className="section-title">
            My{' '}
            <span className="section-title-italic">Education</span>
          </h2>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Left accent line */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-green-primary to-yellow-accent rounded-full" />

          <div className="ml-8 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-green-primary/10 dark:bg-green-primary/20 flex items-center justify-center text-green-primary dark:text-green-300">
                    <HiAcademicCap size={24} />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-yellow-accent uppercase tracking-wider">
                      Bachelor's Degree
                    </span>
                    <h3 className="font-bold text-lg text-text-main dark:text-white">
                      B.S. in Information Technology
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-text-muted dark:text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <FiMapPin size={13} className="text-green-primary" />
                    University of Education
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiCalendar size={13} className="text-green-primary" />
                     2026
                  </span>
                </div>
              </div>

              <div className="flex-shrink-0">
                <span className="inline-flex items-center gap-1.5 bg-yellow-accent/15 text-yellow-dark dark:text-yellow-400 text-xs font-bold px-4 py-2 rounded-full border border-yellow-accent/30">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-accent" />
                  Complete
                </span>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-700 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <FiBook size={15} className="text-green-primary" />
                <span className="text-sm font-semibold text-text-main dark:text-white uppercase tracking-wider">
                  Relevant Coursework
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className="text-xs px-3 py-1.5 rounded-full bg-bg-main dark:bg-gray-700 text-text-muted dark:text-gray-300 font-medium border border-gray-100 dark:border-gray-600 hover:border-green-primary hover:text-green-primary dark:hover:text-green-300 transition-colors cursor-default"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
