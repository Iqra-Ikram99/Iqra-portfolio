import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiCode, FiServer, FiDatabase, FiTool, FiZap } from "react-icons/fi";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiVscodium,
  SiVercel,
} from "react-icons/si";

const categories = [
  {
    label: "Frontend",
    icon: <FiCode size={18} />,
    skills: [
      {
        name: "React.js",
        percent: 88,
        icon: <SiReact className="text-blue-500" />,
      },
      {
        name: "JavaScript",
        percent: 85,
        icon: <SiJavascript className="text-yellow-500" />,
      },
      {
        name: "HTML5",
        percent: 95,
        icon: <SiHtml5 className="text-orange-500" />,
      },
      {
        name: "CSS3",
        percent: 90,
        icon: <FiZap className="text-blue-600" />,
      },
      {
        name: "Tailwind CSS",
        percent: 85,
        icon: <SiTailwindcss className="text-cyan-500" />,
      },
    ],
  },
  {
    label: "Backend",
    icon: <FiServer size={18} />,
    skills: [
      {
        name: "Node.js",
        percent: 82,
        icon: <SiNodedotjs className="text-green-600" />,
      },
      {
        name: "Express.js",
        percent: 80,
        icon: <SiExpress className="text-gray-600" />,
      },
      {
        name: "REST APIs",
        percent: 83,
        icon: <FiCode className="text-purple-500" />,
      },
      {
        name: "JWT Auth",
        percent: 78,
        icon: <SiJsonwebtokens className="text-pink-500" />,
      },
    ],
  },
  {
    label: "Database",
    icon: <FiDatabase size={18} />,
    skills: [
      {
        name: "MongoDB",
        percent: 80,
        icon: <SiMongodb className="text-green-500" />,
      },
    ],
  },
  {
    label: "Tools",
    icon: <FiTool size={18} />,
    skills: [
      { name: "Git", percent: 85, icon: <SiGit className="text-red-500" /> },
      {
        name: "GitHub",
        percent: 87,
        icon: <SiGithub className="text-gray-800 dark:text-white" />,
      },
      {
        name: "Postman",
        percent: 80,
        icon: <SiPostman className="text-orange-600" />,
      },
      {
        name: "VS Code",
        percent: 92,
        icon: <SiVscodium className="text-blue-500" />,
      },
      {
        name: "Vercel",
        percent: 82,
        icon: <SiVercel className="text-gray-800 dark:text-white" />,
      },
    ],
  },
];

function SkillBar({ name, percent, icon, inView }) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-sm font-medium text-text-main dark:text-white">
          <span className="text-base">{icon}</span>
          {name}
        </div>
        <span className="text-xs font-bold text-green-primary dark:text-green-300">
          {percent}%
        </span>
      </div>
      <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-green-primary to-green-light"
          initial={{ width: 0 }}
          animate={inView ? { width: `${percent}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-850"
    >
      <div className="max-w-6xl mx-auto" ref={ref}>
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
            My Expertise
            <span className="w-5 h-px bg-yellow-accent" />
          </div>
          <h2 className="section-title">
            <span className="section-title-italic">Skills</span> & Technologies
          </h2>
          <p className="text-text-muted dark:text-gray-400 mt-4 max-w-xl mx-auto text-sm md:text-base">
            The tools and technologies I use to build modern, performant web
            applications.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="card"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-9 h-9 rounded-xl bg-green-primary/10 dark:bg-green-primary/20 flex items-center justify-center text-green-primary dark:text-green-300">
                  {cat.icon}
                </div>
                <span className="font-bold text-text-main dark:text-white text-sm uppercase tracking-wide">
                  {cat.label}
                </span>
              </div>
              {cat.skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} inView={inView} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
