import React from 'react'
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: <FiGithub size={18} />, href: 'https://github.com/Iqra-Ikram99', label: 'GitHub' },
  { icon: <FiLinkedin size={18} />, href: '#', label: 'LinkedIn' },
  { icon: <FiMail size={18} />, href: 'mailto:iqraikram1399@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToSection = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-green-primary dark:bg-gray-900 text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-yellow-accent rounded-full flex items-center justify-center">
                <span className="text-green-primary font-bold text-sm">I</span>
              </div>
              <span className="text-xl font-bold">
                IQRA<span className="text-yellow-accent">.</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              MERN Stack Developer crafting scalable web applications and digital experiences
              from Lahore, Pakistan.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-yellow-accent hover:text-green-primary flex items-center justify-center transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-yellow-accent mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/60 hover:text-white text-sm transition-colors hover:pl-1 duration-200"
                  >
                    → {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-yellow-accent mb-5">
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="text-white/60 text-sm">📍 Lahore, Pakistan</li>
              <li>
                <a
                  href="mailto:iqraikram1399@gmail.com"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  ✉️ iqraikram1399@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Iqra-Ikram99"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  🐙 github.com/Iqra-Ikram99
                </a>
              </li>
            </ul>

            <div className="mt-6 inline-flex items-center gap-2 bg-yellow-accent/15 border border-yellow-accent/30 rounded-full px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-yellow-accent text-xs font-semibold">Available for hire</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>
              © {new Date().getFullYear()} Iqra Ikram. All rights reserved.
            </p>
            <p className="flex items-center gap-1.5">
              Crafted with{' '}
              <FiHeart size={13} className="text-red-400 fill-red-400" />
              {' '}using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
