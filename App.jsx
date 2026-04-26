import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Data ───────────────────────────────────────────────────────────────────

const SKILLS = [
  { name: 'C / C++', level: 90, cat: 'CORE', color: '#00f5ff' },
  { name: 'Python', level: 85, cat: 'CORE', color: '#00f5ff' },
  { name: 'Java', level: 80, cat: 'CORE', color: '#00f5ff' },
  { name: 'React / Node.js', level: 82, cat: 'WEB', color: '#b400ff' },
  { name: 'HTML / CSS / JS', level: 88, cat: 'WEB', color: '#b400ff' },
  { name: 'MySQL / MongoDB', level: 78, cat: 'DATA', color: '#0066ff' },
  { name: 'AI / ML Basics', level: 75, cat: 'AI', color: '#ff6b00' },
  { name: 'Arduino / Raspberry Pi', level: 80, cat: 'IOT', color: '#00ff88' },
  { name: 'Docker / Linux / Git', level: 76, cat: 'DEVOPS', color: '#ffcc00' },
  { name: 'DSA & Algorithms', level: 92, cat: 'CS', color: '#00f5ff' },
]

const PROJECTS = [
  {
    id: 'PROJ-001',
    name: 'IoT Health Monitoring System',
    alias: 'PulseLine',
    status: 'DEPLOYED',
    type: 'HARDWARE',
    tech: ['Arduino', 'IoT Sensors', 'Raspberry Pi', 'Embedded C'],
    desc: 'Real-time patient vitals tracking system measuring heart rate & SpO2 with live data display. Built with precision hardware-software integration.',
    color: '#00ff88',
  },
  {
    id: 'PROJ-002',
    name: 'Autopsy – Forensics Case Analyzer',
    alias: 'DeadReckoning',
    status: 'ACTIVE',
    type: 'SOFTWARE',
    tech: ['React', 'Node.js', 'MongoDB', 'REST API'],
    desc: 'Full-stack web application for managing and tracking forensic case data with secure access controls and analytical dashboards.',
    color: '#00f5ff',
  },
  {
    id: 'PROJ-003',
    name: 'Algorithm Visualizer',
    alias: 'MatrixView',
    status: 'ACTIVE',
    type: 'SOFTWARE',
    tech: ['JavaScript', 'HTML/CSS', 'Animations', 'Canvas API'],
    desc: 'Interactive visualization engine for sorting and searching algorithms — making complex CS concepts visually intuitive and educational.',
    color: '#b400ff',
  },
  {
    id: 'PROJ-004',
    name: 'Smart Dustbin',
    alias: 'AutoWaste',
    status: 'DEPLOYED',
    type: 'HARDWARE',
    tech: ['Arduino', 'Ultrasonic Sensors', 'Servo Motor'],
    desc: 'Autonomous sensor-based waste management unit with hands-free operation. Prototype showcased at National Science Day 2026.',
    color: '#ffcc00',
  },
  {
    id: 'PROJ-005',
    name: 'Web-based E-Commerce Platform',
    alias: 'NexStore',
    status: 'ACTIVE',
    type: 'SOFTWARE',
    tech: ['React', 'Node.js', 'MySQL', 'Stripe API'],
    desc: 'Full-stack e-commerce solution with product listings, dynamic cart, and checkout pipeline — production-ready and scalable.',
    color: '#ff6b00',
  },
  {
    id: 'PROJ-006',
    name: 'Expense Tracker',
    alias: 'FinFlow',
    status: 'COMPLETED',
    type: 'SOFTWARE',
    tech: ['React', 'Firebase', 'Chart.js'],
    desc: 'Real-time personal finance tracker with visual analytics, budget alerts, and cross-device sync via Firebase.',
    color: '#0066ff',
  },
]

const TIMELINE = [
  { year: '2022', title: 'WBBSE Secondary ✓', detail: 'Academic foundation secured. System boot initiated.', color: '#00f5ff' },
  { year: '2024', title: 'WBCHSE Higher Secondary ✓', detail: 'Core modules loaded. Dev journey activated.', color: '#b400ff' },
  { year: '2024', title: 'BTech CSE @ Techno India University', detail: 'Main system enrolled. Full-stack life begins.', color: '#00f5ff' },
  { year: '2024', title: 'CodSoft Web Dev Internship', detail: 'First deployment in the wild. Real-world protocols engaged.', color: '#00ff88' },
  { year: '2024', title: 'GDG On Campus — Solution Challenge 1st', detail: 'Competitive dominance established. Mission success.', color: '#ffcc00' },
  { year: '2025', title: 'Rank 145 @ GeeksForGeeks DSA', detail: '400+ problems annihilated across LeetCode, CF, HackerRank.', color: '#ff6b00' },
  { year: '2025', title: 'Robokirti 2025 | Bharat Agentic AI Hackathon', detail: 'Hardware + AI fusion. Multi-domain hackathon circuits activated.', color: '#b400ff' },
  { year: '2026', title: 'AI/ML Intern @ Pinnacle Labs', detail: 'Deep learning modules loading. Intelligent systems online.', color: '#00f5ff' },
]

const ACHIEVEMENTS = [
  '🏆 1st Place — Geek Ignite Summit (GFG Quiz Competition)',
  '🏆 1st Place — GDG On Campus Solution Challenge',
  '🎯 Rank 145 — GeeksForGeeks DSA',
  '⚡ 400+ Problems — LeetCode, Codeforces, HackerRank',
  '🚀 Sreejan Hackathon Participant',
  '🤖 Bharat Agentic AI Hackathon',
  '☁️ Google Cloud Arcade Challenge',
  '🔬 National Science Day — Poster & Model Competition 2026',
]

// ─── Custom Cursor ───────────────────────────────────────────────────────────

function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const moveCursor = (e) => {
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top = e.clientY + 'px'
      }
      if (ringRef.current) {
        ringRef.current.style.left = e.clientX + 'px'
        ringRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}

// ─── Particle Background ─────────────────────────────────────────────────────

function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.6 + 0.2,
    }))

    let animId
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 245, 255, ${p.alpha})`
        ctx.fill()
      })

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0, 245, 255, ${0.15 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} id="particle-canvas" />
}

// ─── Scroll Progress ─────────────────────────────────────────────────────────

function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight
      const current = window.scrollY
      const p = Math.round((current / total) * 100)
      setProgress((current / total) * 100)
      setPct(p)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="fixed bottom-6 right-6 z-50 glass-panel rounded-full px-3 py-1 text-xs font-mono" style={{ color: 'var(--neon-cyan)', border: '1px solid rgba(0,245,255,0.3)' }}>
        SYS LOAD {pct}%
      </div>
    </>
  )
}

// ─── Loader ──────────────────────────────────────────────────────────────────

function Loader({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const [progress, setProgress] = useState(0)
  const [lines, setLines] = useState([])

  const bootLines = [
    '> Initializing RAVEN.SYS v2.6.0...',
    '> Loading neural core modules...',
    '> Mounting skill matrix... [OK]',
    '> Decrypting project archive... [OK]',
    '> Authenticating identity... [OK]',
    '> System ready. Welcome.',
  ]

  useEffect(() => {
    let i = 0
    const addLine = () => {
      if (i < bootLines.length) {
        setLines(prev => [...prev, bootLines[i]])
        i++
        setTimeout(addLine, 380)
      }
    }
    addLine()

    const prog = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(prog); return 100 }
        return p + 1.2
      })
    }, 35)

    setTimeout(() => setPhase(1), 2500)
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center grid-bg scanlines"
        style={{ background: 'var(--void)' }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6 }}
      >
        <ParticleBackground />
        <div className="relative z-10 w-full max-w-xl px-6">
          {/* Logo */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="font-orbitron text-5xl font-black neon-cyan glitch-text" data-text="RAVEN.SYS">
              RAVEN.SYS
            </div>
            <div className="font-mono text-xs mt-2" style={{ color: 'rgba(0,245,255,0.5)' }}>
              DIGITAL IDENTITY LAB — ANDREA SARKAR
            </div>
          </motion.div>

          {/* Terminal lines */}
          <div className="glass-panel rounded p-4 mb-6 font-mono text-xs space-y-1 min-h-[140px]">
            {lines.map((line, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ color: line.includes('[OK]') ? '#00ff88' : 'rgba(0,245,255,0.8)' }}
              >
                {line}
              </motion.div>
            ))}
            <span className="blink" style={{ color: 'var(--neon-cyan)' }}>█</span>
          </div>

          {/* Progress bar */}
          <div className="relative h-1.5 rounded-full mb-3" style={{ background: 'rgba(0,245,255,0.1)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-purple))',
                boxShadow: '0 0 10px var(--neon-cyan)',
                width: `${progress}%`,
              }}
            />
          </div>
          <div className="flex justify-between font-mono text-xs" style={{ color: 'rgba(0,245,255,0.5)' }}>
            <span>BOOT SEQUENCE</span>
            <span>{Math.round(progress)}%</span>
          </div>

          {/* Enter button */}
          {phase === 1 && progress > 95 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={onComplete}
              className="w-full mt-6 py-3 font-orbitron font-bold tracking-widest text-sm uppercase glow-border rounded"
              style={{
                color: 'var(--neon-cyan)',
                background: 'rgba(0,245,255,0.05)',
              }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0,245,255,0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              ▶ ENTER SYSTEM
            </motion.button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [active, setActive] = useState('hero')
  const links = ['hero', 'about', 'skills', 'projects', 'timeline', 'contact']

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
  }

  useEffect(() => {
    const onScroll = () => {
      links.forEach(id => {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) setActive(id)
        }
      })
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const labels = { hero: 'INIT', about: 'MEM', skills: 'CORE', projects: 'ARCH', timeline: 'LOG', contact: 'COMM' }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
      style={{ background: 'rgba(2,4,8,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(0,245,255,0.1)' }}
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="font-orbitron font-bold text-sm neon-cyan">RAVEN.SYS</div>
      <div className="flex gap-1">
        {links.map(link => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            className="px-3 py-1 font-mono text-xs rounded transition-all duration-200"
            style={{
              color: active === link ? 'var(--void)' : 'rgba(0,245,255,0.6)',
              background: active === link ? 'var(--neon-cyan)' : 'transparent',
              border: '1px solid',
              borderColor: active === link ? 'var(--neon-cyan)' : 'rgba(0,245,255,0.2)',
            }}
          >
            {labels[link]}
          </button>
        ))}
      </div>
    </motion.nav>
  )
}

// ─── Section wrapper ─────────────────────────────────────────────────────────

function Section({ id, children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add('section-visible')
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id={id} ref={ref} className={`section-hidden min-h-screen relative z-10 ${className}`}>
      {children}
    </section>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [typed, setTyped] = useState('')
  const taglines = ['Software Engineer', 'Competitive Programmer', 'IoT Builder', 'AI/ML Explorer', 'Hackathon Warrior']
  const [tIdx, setTIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const target = taglines[tIdx]
    let timeout

    if (!deleting && typed.length < target.length) {
      timeout = setTimeout(() => setTyped(target.slice(0, typed.length + 1)), 80)
    } else if (!deleting && typed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && typed.length > 0) {
      timeout = setTimeout(() => setTyped(typed.slice(0, -1)), 40)
    } else if (deleting && typed.length === 0) {
      setDeleting(false)
      setTIdx((tIdx + 1) % taglines.length)
    }

    return () => clearTimeout(timeout)
  }, [typed, deleting, tIdx])

  return (
    <section id="hero" className="min-h-screen relative z-10 flex items-center justify-center grid-bg">
      <div className="text-center px-6 max-w-4xl">
        {/* System badge */}
        <motion.div
          className="inline-flex items-center gap-2 glass-panel rounded-full px-4 py-2 mb-8 font-mono text-xs"
          style={{ color: 'rgba(0,245,255,0.7)' }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          SYSTEM ONLINE — DIGITAL IDENTITY LAB
        </motion.div>

        {/* Name */}
        <motion.h1
          className="font-orbitron font-black text-5xl md:text-7xl mb-2 glitch-text"
          data-text="ANDREA SARKAR"
          style={{ color: 'white' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          ANDREA SARKAR
        </motion.h1>

        {/* System loaded */}
        <motion.div
          className="font-mono text-sm mb-6"
          style={{ color: 'rgba(0,245,255,0.5)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          &gt; PROFILE LOADED — IDENTITY VERIFIED ✓
        </motion.div>

        {/* Typewriter tagline */}
        <motion.div
          className="font-rajdhani text-2xl md:text-3xl font-bold mb-8 h-10"
          style={{ color: 'var(--neon-cyan)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {typed}
          <span className="blink">|</span>
        </motion.div>

        {/* Sub-tagline */}
        <motion.p
          className="font-rajdhani text-lg text-gray-400 mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          I don't just build apps — I design intelligent digital experiences.
          Hardware meets software. Logic meets creativity.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="px-6 py-3 font-orbitron font-bold text-sm tracking-widest rounded"
            style={{
              background: 'var(--neon-cyan)',
              color: 'var(--void)',
              boxShadow: '0 0 20px rgba(0,245,255,0.4)',
            }}
          >
            ▶ MISSION ARCHIVE
          </a>
          <a
            href="https://github.com/ravenjovial"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 font-orbitron font-bold text-sm tracking-widest rounded glow-border"
            style={{ color: 'var(--neon-cyan)' }}
          >
            GITHUB
          </a>
          <a
            href="https://linkedin.com/in/andreasarkar"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 font-orbitron font-bold text-sm tracking-widest rounded glow-border-purple"
            style={{ color: 'var(--neon-purple)' }}
          >
            LINKEDIN
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="mt-16 font-mono text-xs text-gray-600 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span>SCROLL TO EXPLORE SYSTEM</span>
          <span>↓</span>
        </motion.div>
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  const lines = [
    'ACCESSING MEMORY LOG...',
    '> Subject: Andrea Sarkar',
    '> Classification: Engineer | Builder | Competitor',
    '> Origin: Kolkata, West Bengal, India',
    '---',
    'Born curious, wired for systems.',
    'Started with circuits, fell in love with code.',
    'Today: a full-stack builder who bridges the gap',
    'between hardware and software.',
    '---',
    '> AI/ML Intern @ Pinnacle Labs',
    '> National Kickboxer | GDG Campus Member',
    '> Techno VIVARTA Robotics Club',
    '> Campus Ambassador — Techno Billion AI',
    '---',
    'CERTIFICATIONS LOADED:',
    '• Node.js Certified Professional',
    '• Python for Data Science — Coursera',
    '• AI Prompt Engineering — Microsoft',
    '• Web Development Certification',
    '---',
    'MISSION: Build systems that matter.',
    'STATUS: Always learning. Always shipping.',
  ]

  return (
    <Section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="MEMORY CORE" title="About the System" />

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Terminal block */}
          <motion.div
            className="glass-panel rounded-xl p-6 font-mono text-xs leading-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                style={{
                  color: line.startsWith('>') ? 'var(--neon-cyan)'
                    : line.startsWith('•') ? 'rgba(0,245,255,0.7)'
                    : line === '---' ? 'rgba(0,245,255,0.2)'
                    : line.startsWith('ACCESSING') || line.startsWith('CERTIFICATIONS') || line.startsWith('MISSION') || line.startsWith('STATUS') ? '#ffcc00'
                    : 'rgba(255,255,255,0.7)',
                  borderBottom: line === '---' ? '1px solid rgba(0,245,255,0.1)' : 'none',
                  paddingBottom: line === '---' ? '4px' : '0',
                  marginBottom: line === '---' ? '4px' : '0',
                }}
              >
                {line !== '---' && line}
              </motion.div>
            ))}
            <span className="blink" style={{ color: 'var(--neon-cyan)' }}>█</span>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 content-start">
            {[
              { val: '400+', label: 'Problems Solved', color: '#00f5ff' },
              { val: '#145', label: 'GFG DSA Rank', color: '#b400ff' },
              { val: '6+', label: 'Projects Shipped', color: '#00ff88' },
              { val: '4', label: 'Languages Spoken', color: '#ffcc00' },
              { val: '2x', label: 'Hackathon Winner', color: '#ff6b00' },
              { val: '∞', label: 'Problems Left to Solve', color: '#0066ff' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="glass-panel rounded-xl p-5 text-center"
                style={{ borderColor: `${stat.color}30` }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="font-orbitron font-black text-3xl" style={{ color: stat.color, textShadow: `0 0 15px ${stat.color}` }}>
                  {stat.val}
                </div>
                <div className="font-mono text-xs mt-1 text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <Section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="SKILL MATRIX" title="Core Modules" />

        <div className="grid md:grid-cols-2 gap-4 mt-12">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={i}
              className="skill-node glass-panel rounded-xl p-4"
              style={{ borderColor: `${skill.color}30` }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ borderColor: skill.color }}
            >
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: `${skill.color}20`, color: skill.color }}>
                    {skill.cat}
                  </span>
                  <span className="font-rajdhani font-semibold text-white">{skill.name}</span>
                </div>
                <span className="font-mono text-xs" style={{ color: skill.color }}>{skill.level}%</span>
              </div>
              <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`, boxShadow: `0 0 8px ${skill.color}` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.06 + 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra tags */}
        <motion.div
          className="mt-10 flex flex-wrap gap-2 justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {['OOP', 'System Design', 'Embedded Systems', 'Data Analysis', 'Problem Solving', 'Team Collaboration', 'Algorithms', 'REST APIs'].map((tag, i) => (
            <span key={i} className="px-3 py-1 rounded-full font-mono text-xs" style={{ background: 'rgba(0,245,255,0.08)', color: 'rgba(0,245,255,0.6)', border: '1px solid rgba(0,245,255,0.15)' }}>
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function Projects() {
  const [open, setOpen] = useState(null)

  return (
    <Section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="MISSION ARCHIVE" title="Deployed Operations" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.id}
              className="mission-card glass-panel rounded-xl p-5 relative overflow-hidden"
              style={{ borderColor: `${p.color}25` }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setOpen(open === p.id ? null : p.id)}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs" style={{ color: 'rgba(0,245,255,0.4)' }}>{p.id}</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded" style={{
                  background: p.status === 'DEPLOYED' ? 'rgba(0,255,136,0.1)' : p.status === 'ACTIVE' ? 'rgba(0,245,255,0.1)' : 'rgba(255,255,255,0.05)',
                  color: p.status === 'DEPLOYED' ? '#00ff88' : p.status === 'ACTIVE' ? 'var(--neon-cyan)' : '#888',
                }}>
                  ● {p.status}
                </span>
              </div>

              {/* Name */}
              <h3 className="font-orbitron font-bold text-sm mb-1" style={{ color: p.color }}>
                {p.name}
              </h3>
              <div className="font-mono text-xs mb-3" style={{ color: 'rgba(255,255,255,0.4)' }}>
                ALIAS: {p.alias} | TYPE: {p.type}
              </div>

              {/* Expand */}
              <AnimatePresence>
                {open === p.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <p className="font-rajdhani text-sm text-gray-300 mb-3 leading-relaxed">{p.desc}</p>
                    <div className="flex flex-wrap gap-1">
                      {p.tech.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded font-mono text-xs" style={{ background: `${p.color}15`, color: p.color }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Hover prompt */}
              <div className="mt-3 font-mono text-xs" style={{ color: 'rgba(0,245,255,0.4)' }}>
                {open === p.id ? '▲ CLOSE DOSSIER' : '▼ OPEN DOSSIER'}
              </div>

              {/* Glow accent */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-10 blur-2xl" style={{ background: p.color }} />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─── Timeline ─────────────────────────────────────────────────────────────────

function Timeline() {
  return (
    <Section id="timeline" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader label="SYSTEM EVOLUTION" title="Operation Log" />

        <div className="relative mt-12 ml-4">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px timeline-line" />

          {TIMELINE.map((item, i) => (
            <motion.div
              key={i}
              className="relative pl-10 pb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Node */}
              <div
                className="absolute left-0 top-1 w-3 h-3 rounded-full -translate-x-1/2"
                style={{ background: item.color, boxShadow: `0 0 10px ${item.color}` }}
              />

              <div className="glass-panel rounded-xl p-4" style={{ borderColor: `${item.color}25` }}>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: `${item.color}20`, color: item.color }}>
                    {item.year}
                  </span>
                  <h4 className="font-orbitron font-bold text-sm text-white">{item.title}</h4>
                </div>
                <p className="font-mono text-xs text-gray-400">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <div className="mt-16">
          <div className="font-mono text-xs mb-4" style={{ color: 'rgba(0,245,255,0.5)' }}>
            &gt; ACHIEVEMENT_REGISTER.LOG
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map((ach, i) => (
              <motion.div
                key={i}
                className="glass-panel rounded-lg px-4 py-3 font-rajdhani text-sm text-gray-300"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ borderColor: 'rgba(0,245,255,0.4)', color: 'white' }}
              >
                {ach}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Section id="contact" className="py-24 px-6">
      <div className="max-w-xl mx-auto">
        <SectionHeader label="TRANSMISSION PANEL" title="Open Channel" />

        <motion.div
          className="glass-panel rounded-2xl p-8 mt-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="font-mono text-xs mb-6" style={{ color: 'rgba(0,245,255,0.6)' }}>
            &gt; INITIATING SECURE TRANSMISSION...
          </div>

          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: 'SENDER_ID', key: 'name', placeholder: 'Your name', type: 'text' },
                { label: 'RETURN_ADDRESS', key: 'email', placeholder: 'your@email.com', type: 'email' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block font-mono text-xs mb-1" style={{ color: 'var(--neon-cyan)' }}>{field.label}</label>
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    required
                    className="w-full rounded-lg px-4 py-3 font-mono text-sm outline-none focus:ring-1"
                    style={{
                      background: 'rgba(0,245,255,0.05)',
                      border: '1px solid rgba(0,245,255,0.2)',
                      color: 'white',
                      focusRingColor: 'var(--neon-cyan)',
                    }}
                  />
                </div>
              ))}
              <div>
                <label className="block font-mono text-xs mb-1" style={{ color: 'var(--neon-cyan)' }}>TRANSMISSION_DATA</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Your message..."
                  rows={4}
                  required
                  className="w-full rounded-lg px-4 py-3 font-mono text-sm outline-none resize-none"
                  style={{
                    background: 'rgba(0,245,255,0.05)',
                    border: '1px solid rgba(0,245,255,0.2)',
                    color: 'white',
                  }}
                />
              </div>
              <motion.button
                type="submit"
                className="w-full py-3 font-orbitron font-bold tracking-widest text-sm rounded-lg"
                style={{ background: 'var(--neon-cyan)', color: 'var(--void)', boxShadow: '0 0 20px rgba(0,245,255,0.3)' }}
                whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(0,245,255,0.6)' }}
                whileTap={{ scale: 0.98 }}
              >
                ▶ SEND TRANSMISSION
              </motion.button>
            </form>
          ) : (
            <motion.div
              className="text-center py-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="font-orbitron font-bold text-xl neon-cyan mb-3">TRANSMISSION SENT ✓</div>
              <div className="font-mono text-xs text-gray-400">Signal received. Response incoming.</div>
            </motion.div>
          )}

          {/* Social links */}
          <div className="mt-8 pt-6 border-t border-gray-800">
            <div className="font-mono text-xs mb-4" style={{ color: 'rgba(0,245,255,0.5)' }}>&gt; EXTERNAL NODES</div>
            <div className="flex gap-3 flex-wrap">
              {[
                { label: 'GITHUB', href: 'https://github.com/ravenjovial', color: '#00f5ff' },
                { label: 'LINKEDIN', href: 'https://linkedin.com/in/andreasarkar', color: '#b400ff' },
                { label: 'EMAIL', href: 'mailto:andreasarkar6@gmail.com', color: '#00ff88' },
              ].map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded font-mono text-xs"
                  style={{ background: `${link.color}15`, color: link.color, border: `1px solid ${link.color}30` }}
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="text-center mt-12 font-mono text-xs text-gray-600">
          <div>RAVEN.SYS v2.6.0 — ANDREA SARKAR © 2026</div>
          <div className="mt-1">END OF PROFILE. SESSION ACTIVE.</div>
        </div>
      </div>
    </Section>
  )
}

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({ label, title }) {
  return (
    <div>
      <div className="font-mono text-xs mb-2" style={{ color: 'rgba(0,245,255,0.5)' }}>
        &gt; MODULE: {label}
      </div>
      <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-white">
        {title}
      </h2>
      <div className="mt-3 h-px w-24" style={{ background: 'linear-gradient(90deg, var(--neon-cyan), transparent)' }} />
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div style={{ background: 'var(--void)', minHeight: '100vh' }}>
      <CustomCursor />

      <AnimatePresence>
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ParticleBackground />
          <ScrollProgress />
          <Nav />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Contact />
        </motion.div>
      )}
    </div>
  )
}
