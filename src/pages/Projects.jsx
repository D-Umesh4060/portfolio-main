import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const PROJECTS = [
  {
    title: 'Nike Fashions',
    desc: 'A modern and responsive Nike-fashions built with React and Framer Motion, showcasing with smooth animations and interactive UI.',
    ss: '/Nike-fashions.png',
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'HTML', 'CSS'],
    live: '#',
    code: 'https://github.com/D-Umesh4060/Nike-main'
  },
  {
  title: 'Fresh Mart',
  desc: 'Fresh Mart built with React and Tailwind. By Using this appliction we can add items or grocerys and add to addtocart, it will showing entaier prices of the Grocery',
  ss: '/FreshMart.png',
  tech: ['React js', 'JavaScript', 'Tailwind', 'HTML5', 'CSS'],
  live: ' https://d-umesh4060.github.io/freshMart-main/',
  code: 'https://github.com/D-Umesh4060/freshMart-main'
  },
  {
    title: 'D-Electronics',
    desc: 'A modern and responsive D-Electronics built with React and Framer Motion, showcasing with smooth animations and interactive UI.',
    ss: '/DElectronics.png',
    tech: ['React', 'Tailwind', 'HTML', 'Framer Motion', ],
    live: ' https://d-umesh4060.github.io/delectronics-main/',
    code: 'https://github.com/D-Umesh4060/delectronics-main'
  },
  {
  title: '💼 Portfolio Website',
  desc: 'A modern and responsive portfolio built with React and Framer Motion, showcasing projects, skills, and achievements with smooth animations and interactive UI.',
  ss: '/portfolio.png',
  tech: ['React', 'Framer Motion', 'Tailwind CSS'],
  live: '#',
  code: '#'
  },
  {
    title: 'Weather Application',
    desc: 'This Weather applicatio built with React.js, by Using this app we find any city location from here. Mainly used for this application google weather api key to find Humidity and Windspeed of a City',
    ss: '/Weather.png',
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    live: 'https://d-umesh4060.github.io/weather-checking-Application/',
    code: 'https://github.com/D-Umesh4060/weather-checking-Application'
  },
  {
    title: 'To-Do-List',
    desc: 'A modern and responsive TO-DO-List built with React , HTML5, CSS3 and JavaScript.',
    ss: '/TO-DO.png',
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    live: 'https://d-umesh4060.github.io/To-Do-List/',
    code: 'https://github.com/D-Umesh4060/To-Do-List'
  },
  {
    title: 'Rolex - Watches',
    desc: 'A modern and responsive Rolex - Watch application built with HTML5, CSS3, JavaScript and TailWind',
    ss: '/Rolex-watch.png',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind'],
    live: 'https://d-umesh4060.github.io/Rolex-main/',
    code: 'https://github.com/D-Umesh4060/Rolex-main'
  },
  {
    title: 'Chatbot',
    desc: 'A modern and responsive Chatbot application built with HTML5, CSS3, JavaScript and BootStrap',
    ss: '/Chatbot.png',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    live: 'https://d-umesh4060.github.io/Chatbot-main/',
    code: 'https://github.com/D-Umesh4060/Chatbot-main'
  }
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 30 }}>
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>
        <p className="text-gray-400 mb-10">
          A collection of my major works — blending React, research.
        </p>

        <div className="projects-grid" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background: 'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                border: '1px solid rgba(0,255,255,0.1)',
                borderRadius: 16,
                padding: 16,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0,255,255,0.08)'
              }}
            >
              <motion.div className="ss" whileHover={{ scale: 1.05 }} style={{ borderRadius: 12, overflow: 'hidden' }}>
                <img
                  src={p.ss}
                  alt={p.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: 12
                  }}
                />
              </motion.div>

              <div style={{ marginTop: 12 }}>
                <h3 style={{ fontSize: 18, color: '#0ea5e9', marginBottom: 6 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#bbb', marginBottom: 8, lineHeight: 1.6 }}>{p.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0,255,255,0.05)',
                        border: '1px solid rgba(0,255,255,0.1)',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        color: '#aaf'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <motion.a
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    whileHover={{ scale: 1.08 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'rgba(255,255,255,0.05)',
                      color: '#0ea5e9',
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 13,
                      border: '1px solid rgba(0,255,255,0.1)',
                      textDecoration: 'none'
                    }}
                  >
                    <Github size={14} /> Code
                  </motion.a>
                  <motion.a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    whileHover={{ scale: 1.08 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'linear-gradient(90deg, #06b6d4, #0891b2)',
                      color: '#fff',
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 13,
                      textDecoration: 'none'
                    }}
                  >
                    <ExternalLink size={14} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
