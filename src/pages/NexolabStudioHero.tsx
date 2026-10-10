import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X, Send, CheckCircle, Menu, Sparkles, Terminal } from 'lucide-react'
import PhysicsPlayground from '../components/PhysicsPlayground'
import CyberTerminalModal from '../components/CyberTerminalModal'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4'

const ACCENT_COLOR = '#5E0ED7'

// Framer Motion Animation Variants
const fadeDown = {
  initial: { opacity: 0, y: -20 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.08,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.12,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const slideUp = {
  initial: { y: '110%' },
  animate: (wordIndex: number) => ({
    y: 0,
    transition: {
      delay: 0.35 + wordIndex * 0.12,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const NAV_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'Process', href: '#process' },
  { name: 'About', href: '#about' },
]

const STATS = [
  { number: '10', suffix: '+', label: 'DIGITAL\nPRODUCTS' },
  { number: '100', suffix: '%', label: 'PRODUCTION\nREADY' },
  { number: '04', suffix: '+', label: 'CORE\nDISCIPLINES' },
]

interface NexolabStudioHeroProps {
  onOpenProjectModal?: () => void
}

export default function NexolabStudioHero({ onOpenProjectModal }: NexolabStudioHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [internalModalOpen, setInternalModalOpen] = useState(false)
  const [playgroundOpen, setPlaygroundOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [contactSent, setContactSent] = useState(false)

  // Global Cmd+K / Ctrl+K listener for Cyber Terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    projectType: 'AI Product Development',
    budget: '$25,000 - $50,000',
    brief: '',
  })

  const openModal = () => {
    if (onOpenProjectModal) {
      onOpenProjectModal()
    } else {
      setInternalModalOpen(true)
    }
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setContactSent(true)
    setTimeout(() => {
      setContactSent(false)
      setInternalModalOpen(false)
    }, 2400)
  }

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div
      style={{ fontFamily: "'Inter', sans-serif" }}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-white text-black uppercase font-semibold select-none"
    >
      {/* ---------------- 1. TOP NAVIGATION ---------------- */}
      <header className="relative z-20 w-full flex items-center justify-between px-5 sm:px-8 md:px-12 pt-6 md:pt-8">
        {/* Left: Brand Identity */}
        <motion.div
          custom={0}
          initial="initial"
          animate="animate"
          variants={fadeDown}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div
            style={{ borderColor: ACCENT_COLOR }}
            className="w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform group-hover:scale-105"
          >
            <div style={{ backgroundColor: ACCENT_COLOR }} className="w-2.5 h-2.5 rounded-full" />
          </div>
          <span className="text-base sm:text-lg font-bold tracking-widest text-black">NEXOLAB</span>
        </motion.div>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((link, idx) => (
            <motion.button
              key={link.name}
              custom={idx + 1}
              initial="initial"
              animate="animate"
              variants={fadeDown}
              onClick={() => handleNavClick(link.href)}
              className="text-xs font-semibold tracking-widest text-black hover:opacity-60 transition-opacity uppercase cursor-pointer"
            >
              {link.name}
            </motion.button>
          ))}
        </nav>

        {/* Right: CTA & Mobile trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <motion.button
            custom={3}
            initial="initial"
            animate="animate"
            variants={fadeDown}
            onClick={() => setTerminalOpen(true)}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-black/15 bg-neutral-100/80 hover:bg-black hover:text-white text-black text-[11px] font-mono tracking-wider transition-all cursor-pointer shadow-xs active:scale-95 group"
            title="Open Cyber Terminal (⌘K)"
          >
            <Terminal className="w-3.5 h-3.5 text-[#5E0ED7] group-hover:text-purple-400 transition-colors" />
            <span>⌘K Terminal</span>
          </motion.button>

          <motion.button
            custom={4}
            initial="initial"
            animate="animate"
            variants={fadeDown}
            onClick={() => setPlaygroundOpen(true)}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/20 bg-white/70 backdrop-blur-sm text-black hover:bg-black hover:text-white text-xs font-semibold tracking-widest transition-all cursor-pointer uppercase group shadow-sm hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5E0ED7] group-hover:text-white transition-colors" />
            <span>Physics Mode</span>
          </motion.button>

          <motion.button
            custom={5}
            initial="initial"
            animate="animate"
            variants={fadeDown}
            onClick={openModal}
            style={{ backgroundColor: ACCENT_COLOR }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs font-semibold tracking-widest hover:opacity-90 transition-all hover:shadow-lg hover:shadow-purple-500/25 active:scale-95 cursor-pointer uppercase"
          >
            Start a Project
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full border border-black/20 text-black hover:bg-black/5 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="md:hidden relative z-30 mx-4 mt-3 p-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/10 shadow-2xl flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="text-left text-sm font-semibold tracking-widest text-black py-2 border-b border-black/5 hover:text-[#5E0ED7] transition-colors uppercase"
              >
                {link.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); setTerminalOpen(true) }}
              className="w-full py-2.5 rounded-full border border-black/20 text-black text-xs font-semibold tracking-widest flex items-center justify-center gap-2 uppercase hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#5E0ED7]" />
              <span>⌘K Cyber Terminal &amp; Pong</span>
            </button>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); setPlaygroundOpen(true) }}
              className="w-full py-2.5 rounded-full border border-black/20 text-black text-xs font-semibold tracking-widest flex items-center justify-center gap-2 uppercase hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#5E0ED7]" />
              <span>⚡ Physics Playground</span>
            </button>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); openModal() }}
              style={{ backgroundColor: ACCENT_COLOR }}
              className="w-full py-3 rounded-full text-white text-xs font-semibold tracking-widest flex items-center justify-center gap-2 uppercase mt-1 cursor-pointer"
            >
              Start a Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- 2. HERO — Strict Two-Column Split (4rem Gap) ---------------- */}
      <div className="relative z-10 w-full flex-1 flex items-center px-5 sm:px-8 md:px-12 lg:px-16 py-10 md:py-14">
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT COLUMN: Text container strictly constrained to the left ── */}
          <div className="relative z-20 w-full max-w-xl xl:max-w-2xl flex flex-col justify-center">
            {/* Eyebrow tag */}
            <motion.div
              custom={0}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="inline-flex items-center gap-2 mb-4 sm:mb-6"
            >
              <span style={{ backgroundColor: ACCENT_COLOR }} className="w-2.5 h-2.5 rounded-full inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-widest text-black/80">
                AI • PRODUCT • ENGINEERING • DESIGN
              </span>
            </motion.div>

            {/* Main <h1> headline with explicit line breaks */}
            <motion.h1
              custom={1}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.25rem] xl:text-[4rem] 2xl:text-[4.5rem] font-bold tracking-tight text-black leading-[0.98] mb-6 sm:mb-8"
            >
              WE BUILD DIGITAL<br />
              PRODUCT TO MOVE<br />
              BUSINESSES FORWARD.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              custom={2}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="text-xs sm:text-sm md:text-[15px] font-medium tracking-wide text-black/80 max-w-lg leading-relaxed mb-8 sm:mb-10 normal-case"
            >
              Nexolab designs, develops, and launches AI-powered SaaS platforms, web
              applications, and digital experiences for ambitious businesses and organizations.
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={3}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <button
                type="button"
                onClick={openModal}
                style={{ backgroundColor: ACCENT_COLOR }}
                className="px-8 py-3.5 rounded-full text-white text-xs font-semibold tracking-widest flex items-center gap-2 hover:opacity-90 transition-all hover:shadow-xl hover:shadow-purple-600/30 active:scale-95 cursor-pointer uppercase"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3.5 rounded-full border border-black/30 bg-white/70 backdrop-blur-sm text-black text-xs font-semibold tracking-widest flex items-center gap-2 hover:bg-black hover:text-white transition-all active:scale-95 cursor-pointer uppercase"
              >
                Explore Our Work
                <span className="text-base leading-none">&darr;</span>
              </button>

              <button
                type="button"
                onClick={() => setPlaygroundOpen(true)}
                className="px-6 py-3.5 rounded-full border border-purple-500/30 bg-purple-50/50 hover:bg-[#5E0ED7] hover:text-white text-black text-xs font-semibold tracking-widest flex items-center gap-2 transition-all active:scale-95 cursor-pointer uppercase group shadow-sm hover:shadow-purple-500/20"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#5E0ED7] group-hover:text-white group-hover:rotate-12 transition-transform" />
                <span>Playground ⚡</span>
              </button>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN: 3D Element enlarged x2, shifted to the right with zero card overlay ── */}
          <div className="relative w-full hidden lg:flex items-center justify-end">
            {/* 2x enlarged globe container shifted right */}
            <div className="relative w-full max-w-[620px] aspect-square flex items-center justify-center lg:translate-x-12 xl:translate-x-20 2xl:translate-x-28">
              <video
                src={VIDEO_URL}
                autoPlay
                loop
                muted
                playsInline
                style={{
                  mixBlendMode: 'multiply',
                  filter: 'brightness(1.05) contrast(1.06)',
                  WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 55%, transparent 75%)',
                  maskImage: 'radial-gradient(circle at 50% 50%, black 55%, transparent 75%)',
                }}
                className="w-full h-full object-contain pointer-events-none select-none bg-transparent scale-[1.6] lg:scale-[1.85] xl:scale-[2.0] transform-gpu"
              />
            </div>
          </div>

        </div>
      </div>

      {/* ---------------- 3. BOTTOM STATS & SCROLL SECTION ---------------- */}
      <footer className="relative z-10 w-full px-5 sm:px-8 md:px-12 pb-8 sm:pb-10 pt-4 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-black/10">
        {/* Stats */}
        <div className="flex items-center gap-8 sm:gap-14 md:gap-16">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              custom={idx}
              initial="initial"
              animate="animate"
              variants={fadeUp}
              className="flex items-baseline gap-2.5 sm:gap-3"
            >
              <div className="flex items-baseline">
                <span className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-black">
                  {stat.number}
                </span>
                <span style={{ color: ACCENT_COLOR }} className="text-2xl sm:text-3xl font-bold ml-0.5">
                  {stat.suffix}
                </span>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-black/75 whitespace-pre-line leading-tight">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Scroll to explore */}
        <motion.button
          custom={3}
          initial="initial"
          animate="animate"
          variants={fadeUp}
          type="button"
          onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
          className="self-start md:self-end flex items-center gap-2 text-xs font-semibold tracking-widest text-black/70 hover:text-black transition-colors uppercase cursor-pointer"
        >
          <span>Scroll to explore</span>
          <span className="inline-block animate-bounce">&darr;</span>
        </motion.button>
      </footer>

      {/* ---------------- PROJECT INQUIRY MODAL ---------------- */}
      <AnimatePresence>
        {internalModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-black/10 shadow-2xl text-black"
            >
              <button
                type="button"
                onClick={() => setInternalModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full border border-black/10 hover:bg-black/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {contactSent ? (
                <div className="py-12 flex flex-col items-center text-center">
                  <div
                    style={{ backgroundColor: `${ACCENT_COLOR}15`, color: ACCENT_COLOR }}
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  >
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight uppercase">Inquiry Received</h3>
                  <p className="text-xs font-semibold tracking-wider text-black/70 mt-2 max-w-sm uppercase">
                    Our engineering and product team will review your brief and schedule an architectural roadmap session within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="mb-2">
                    <span style={{ color: ACCENT_COLOR }} className="text-[11px] font-semibold tracking-widest uppercase block mb-1">
                      LET&apos;S BUILD
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight uppercase">Start a Project</h3>
                    <p className="text-xs font-semibold tracking-wider text-black/60 uppercase mt-1">
                      Tell us what you&apos;re working on. We&apos;ll help turn the idea into a clear, practical digital product.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold tracking-widest uppercase text-black/70 mb-1">Your Name</label>
                    <input
                      type="text" required value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="ALEX RIVERS"
                      className="w-full px-4 py-2.5 rounded-xl border border-black/15 bg-neutral-50 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold tracking-widest uppercase text-black/70 mb-1">Work Email</label>
                    <input
                      type="email" required value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="ALEX@COMPANY.COM"
                      className="w-full px-4 py-2.5 rounded-xl border border-black/15 bg-neutral-50 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-widest uppercase text-black/70 mb-1">Discipline / Scope</label>
                      <select
                        value={contactForm.projectType}
                        onChange={(e) => setContactForm({ ...contactForm, projectType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-black/15 bg-neutral-50 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7]"
                      >
                        <option value="AI Product Development">AI Product Development</option>
                        <option value="SaaS & Web Applications">SaaS & Web Applications</option>
                        <option value="MVP Development">MVP Development</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Business Automation">Business Automation</option>
                        <option value="Custom Digital Platform">Custom Digital Platform</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold tracking-widest uppercase text-black/70 mb-1">Budget Range</label>
                      <select
                        value={contactForm.budget}
                        onChange={(e) => setContactForm({ ...contactForm, budget: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-black/15 bg-neutral-50 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7]"
                      >
                        <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                        <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                        <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                        <option value="$100,000+">$100,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold tracking-widest uppercase text-black/70 mb-1">Project Goals &amp; Overview</label>
                    <textarea
                      rows={3} required value={contactForm.brief}
                      onChange={(e) => setContactForm({ ...contactForm, brief: e.target.value })}
                      placeholder="DESCRIBE YOUR PRODUCT CONCEPT, CORE USERS, AND LAUNCH TIMELINE..."
                      className="w-full px-4 py-2.5 rounded-xl border border-black/15 bg-neutral-50 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    style={{ backgroundColor: ACCENT_COLOR }}
                    className="w-full py-3.5 rounded-full text-white text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 hover:opacity-90 transition-all hover:shadow-lg hover:shadow-purple-500/25 active:scale-95 cursor-pointer mt-2"
                  >
                    Submit Project Brief
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Physics Playground Easter Egg (Option 1) */}
      <PhysicsPlayground
        isOpen={playgroundOpen}
        onClose={() => setPlaygroundOpen(false)}
      />

      {/* Cyber Terminal & Arcade Mini-Game (Option 3) */}
      <CyberTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenProjectModal={openModal}
      />
    </div>
  )
}
