import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiGithub, FiSend, FiCheck } from 'react-icons/fi'

const info = [
  {
    icon: <FiMail size={20} />,
    label: 'Email',
    value: 'iqraikram1399@gmail.com',
    href: 'mailto:iqraikram1399@gmail.com',
  },
  {
    icon: <FiMapPin size={20} />,
    label: 'Location',
    value: 'Lahore, Pakistan',
    href: null,
  },
  {
    icon: <FiGithub size={20} />,
    label: 'GitHub',
    value: 'github.com/Iqra-Ikram99',
    href: 'https://github.com/Iqra-Ikram99',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate form send
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    }, 1500)
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-main dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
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
            Get In Touch
            <span className="w-5 h-px bg-yellow-accent" />
          </div>
          <h2 className="section-title">
            Let's Build Something{' '}
            <span className="section-title-italic">Amazing</span>{' '}
            Together
          </h2>
          <p className="text-text-muted dark:text-gray-400 mt-4 max-w-xl mx-auto text-sm md:text-base">
            Have a project in mind or want to collaborate? I'd love to hear from you.
            Let's create something great together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* CTA Card */}
            <div className="bg-green-primary rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 translate-x-16 -translate-y-16" />
              <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-yellow-accent/10 -translate-x-8 translate-y-8" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-yellow-accent rounded-2xl flex items-center justify-center mb-5">
                  <FiSend size={24} className="text-green-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ready to start a project?</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  I'm currently open to new opportunities and freelance projects.
                  Let's discuss your vision and bring it to life.
                </p>
              </div>
            </div>

            {/* Info Items */}
            {info.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-green-primary/10 dark:bg-green-primary/20 flex items-center justify-center text-green-primary dark:text-green-300 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs text-text-muted dark:text-gray-400 font-medium mb-0.5">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-text-main dark:text-white hover:text-green-primary dark:hover:text-green-300 transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm font-semibold text-text-main dark:text-white">
                      {item.value}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-6">
                Send Me a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-text-muted dark:text-gray-400 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Iqra Ikram"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-bg-main dark:bg-gray-700 text-text-main dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-primary/30 focus:border-green-primary transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-muted dark:text-gray-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="iqraikram1399@gmail.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-bg-main dark:bg-gray-700 text-text-main dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-primary/30 focus:border-green-primary transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-muted dark:text-gray-400 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-bg-main dark:bg-gray-700 text-text-main dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-primary/30 focus:border-green-primary transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                    status === 'sent'
                      ? 'bg-green-500 text-white'
                      : 'bg-green-primary text-white hover:bg-green-light hover:-translate-y-0.5 shadow-md hover:shadow-lg'
                  } disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {status === 'sending' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : status === 'sent' ? (
                    <>
                      <FiCheck size={16} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <FiSend size={16} />
                      Send Message
                    </>
                  )}
                </button>

                {status === 'sent' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-green-600 dark:text-green-400 font-medium"
                  >
                    Thanks for reaching out! I'll get back to you soon. 🎉
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
