import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Terminal,
  X,
  Play,
  RotateCcw,
  Sparkles,
  Send,
  Trophy,
  ArrowRight,
  Code2,
  Coffee,
  Layers,
  Zap,
  Sliders,
  Flame,
  CheckCircle2,
} from 'lucide-react'

interface CyberTerminalModalProps {
  isOpen: boolean
  onClose: () => void
  onOpenProjectModal: () => void
}

type TabType = 'terminal' | 'pong' | 'matrix' | 'stack' | 'coffee'

export default function CyberTerminalModal({
  isOpen,
  onClose,
  onOpenProjectModal,
}: CyberTerminalModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('pong')
  const [inputVal, setInputVal] = useState('')
  const [history, setHistory] = useState<
    Array<{ type: 'input' | 'output' | 'system' | 'error'; text: string }>
  >([
    { type: 'system', text: 'NEXOLAB STUDIO OS [v3.8.4-PROD]' },
    { type: 'system', text: 'AI • PRODUCT • ENGINEERING • DESIGN' },
    {
      type: 'output',
      text: 'Interactive Terminal online. Click any tab above or type commands ("pong", "matrix", "stack", "coffee", "build").',
    },
  ])

  // Pong State
  const [score, setScore] = useState({ player: 0, ai: 0 })
  const [rallyCount, setRallyCount] = useState(0)
  const [gameAnnouncement, setGameAnnouncement] = useState('First to 5 points wins. Use mouse or touch to control paddle.')
  const [difficulty, setDifficulty] = useState<'normal' | 'pro' | 'insane'>('normal')

  const terminalEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const pongCanvasRef = useRef<HTMLCanvasElement>(null)
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null)

  // Focus input when terminal tab opens
  useEffect(() => {
    if (isOpen && activeTab === 'terminal') {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen, activeTab])

  // Scroll to bottom on new terminal line
  useEffect(() => {
    if (activeTab === 'terminal') {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history, activeTab])

  // Global ESC & Cmd+K listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // CLI Command Execution
  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase()
    if (!cmd) return

    setHistory((prev) => [...prev, { type: 'input', text: rawCmd }])
    setInputVal('')

    switch (cmd) {
      case 'help':
        setHistory((prev) => [
          ...prev,
          {
            type: 'output',
            text: `Available Commands:
  • pong       - Switch to Cyber Pong arcade mini-game
  • matrix     - Switch to digital rain cipher
  • stack      - View engineering tech stack
  • coffee     - Developer fuel status
  • build      - Open project intake modal
  • clear      - Clear terminal screen
  • exit       - Close modal`,
          },
        ])
        break

      case 'pong':
      case 'play':
      case 'game':
        setActiveTab('pong')
        break

      case 'matrix':
      case 'rain':
        setActiveTab('matrix')
        break

      case 'stack':
      case 'tech':
        setActiveTab('stack')
        break

      case 'coffee':
        setActiveTab('coffee')
        break

      case 'build':
      case 'contact':
      case 'start':
        onClose()
        onOpenProjectModal()
        break

      case 'clear':
      case 'cls':
        setHistory([])
        break

      case 'exit':
      case 'quit':
        onClose()
        break

      default:
        setHistory((prev) => [
          ...prev,
          {
            type: 'error',
            text: `Command not recognized: "${rawCmd}". Type "help" or use the top tabs.`,
          },
        ])
    }
  }

  // ========================================================
  // 🎮 HIGH-OCTANE VISUAL CYBER PONG ENGINE
  // ========================================================
  useEffect(() => {
    if (activeTab !== 'pong' || !pongCanvasRef.current) return

    const canvas = pongCanvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let isRunning = true

    // Dimensions
    const updateCanvasSize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }
    updateCanvasSize()

    let w = canvas.width
    let h = canvas.height

    const paddleW = 12
    const paddleH = 80
    let playerY = h / 2 - paddleH / 2
    let aiY = h / 2 - paddleH / 2

    // Ball state
    let ballX = w / 2
    let ballY = h / 2
    let ballSpeed = 6
    let ballVx = ballSpeed * (Math.random() > 0.5 ? 1 : -1)
    let ballVy = 3 * (Math.random() > 0.5 ? 1 : -1)
    const ballR = 8

    // Comet trail history
    const trail: Array<{ x: number; y: number; r: number; alpha: number }> = []

    // Particle explosions
    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      color: string
      size: number
      life: number
      maxLife: number
    }
    const particles: Particle[] = []

    const spawnSparks = (x: number, y: number, color: string, count = 20) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 6 + 2
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          size: Math.random() * 3 + 1.5,
          life: 0,
          maxLife: Math.random() * 25 + 15,
        })
      }
    }

    // Local scores to prevent setState lag in 60fps loop
    let pScore = 0
    let aScore = 0
    let currentRally = 0

    // AI Speed tuning
    const aiSpeedMap = {
      normal: 4.4,
      pro: 6.0,
      insane: 7.8,
    }

    // Mouse / Touch tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const mouseY = e.clientY - rect.top
      playerY = Math.max(12, Math.min(h - paddleH - 12, mouseY - paddleH / 2))
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return
      const rect = canvas.getBoundingClientRect()
      const touchY = e.touches[0].clientY - rect.top
      playerY = Math.max(12, Math.min(h - paddleH - 12, touchY - paddleH / 2))
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true })

    const resetBall = (towardsPlayer: boolean) => {
      ballX = w / 2
      ballY = h / 2
      ballSpeed = 6
      currentRally = 0
      setRallyCount(0)
      ballVx = (towardsPlayer ? -1 : 1) * ballSpeed
      ballVy = (Math.random() - 0.5) * 6
      trail.length = 0
    }

    // Render loop
    const render = () => {
      if (!isRunning) return

      w = canvas.width
      h = canvas.height

      // 1. Dark Futuristic Grid Background
      ctx.fillStyle = '#0B0913'
      ctx.fillRect(0, 0, w, h)

      // Grid Lines
      ctx.strokeStyle = 'rgba(94, 14, 215, 0.08)'
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Center Court Dividing Line
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.25)'
      ctx.lineWidth = 2
      ctx.setLineDash([10, 10])
      ctx.beginPath()
      ctx.moveTo(w / 2, 0)
      ctx.lineTo(w / 2, h)
      ctx.stroke()
      ctx.setLineDash([])

      // 2. AI Paddle Movement
      const aiSpeed = aiSpeedMap[difficulty]
      const aiCenter = aiY + paddleH / 2
      if (ballVx > 0) {
        if (aiCenter < ballY - 12) aiY += aiSpeed
        else if (aiCenter > ballY + 12) aiY -= aiSpeed
      }
      aiY = Math.max(12, Math.min(h - paddleH - 12, aiY))

      // 3. Ball Movement & Velocity
      ballX += ballVx
      ballY += ballVy

      // Record Comet Trail
      trail.push({ x: ballX, y: ballY, r: ballR, alpha: 1 })
      if (trail.length > 14) trail.shift()

      // Top / Bottom Wall Collisions
      if (ballY - ballR <= 8) {
        ballY = 8 + ballR
        ballVy = Math.abs(ballVy)
        spawnSparks(ballX, ballY, '#C084FC', 8)
      } else if (ballY + ballR >= h - 8) {
        ballY = h - 8 - ballR
        ballVy = -Math.abs(ballVy)
        spawnSparks(ballX, ballY, '#C084FC', 8)
      }

      // 4. Player Paddle Collision (Left: x = 24)
      const pPaddleX = 24
      if (
        ballX - ballR <= pPaddleX + paddleW &&
        ballX + ballR >= pPaddleX &&
        ballY >= playerY - 4 &&
        ballY <= playerY + paddleH + 4
      ) {
        ballX = pPaddleX + paddleW + ballR
        ballSpeed = Math.min(13, ballSpeed + 0.35)
        const hitOffset = (ballY - (playerY + paddleH / 2)) / (paddleH / 2)
        ballVx = Math.abs(ballSpeed)
        ballVy = hitOffset * 7.5
        currentRally++
        setRallyCount(currentRally)
        spawnSparks(ballX, ballY, '#A855F7', 18)
      }

      // 5. AI Paddle Collision (Right: x = w - 24 - paddleW)
      const aiPaddleX = w - 24 - paddleW
      if (
        ballX + ballR >= aiPaddleX &&
        ballX - ballR <= aiPaddleX + paddleW &&
        ballY >= aiY - 4 &&
        ballY <= aiY + paddleH + 4
      ) {
        ballX = aiPaddleX - ballR
        ballSpeed = Math.min(13, ballSpeed + 0.35)
        const hitOffset = (ballY - (aiY + paddleH / 2)) / (paddleH / 2)
        ballVx = -Math.abs(ballSpeed)
        ballVy = hitOffset * 7.5
        currentRally++
        setRallyCount(currentRally)
        spawnSparks(ballX, ballY, '#38BDF8', 18)
      }

      // 6. Score: Ball Out of Bounds Left (AI point)
      if (ballX < -20) {
        aScore++
        setScore({ player: pScore, ai: aScore })
        spawnSparks(w / 4, h / 2, '#EF4444', 35)
        if (aScore >= 5) {
          setGameAnnouncement('🤖 Nexolab AI wins! Hit Reset to challenge again.')
        } else {
          setGameAnnouncement('Point to Nexolab AI! Keep your eyes on the spin.')
        }
        resetBall(true)
      }

      // 7. Score: Ball Out of Bounds Right (Player point)
      if (ballX > w + 20) {
        pScore++
        setScore({ player: pScore, ai: aScore })
        spawnSparks((3 * w) / 4, h / 2, '#22C55E', 35)
        if (pScore >= 5) {
          setGameAnnouncement('🏆 YOU DEFEATED THE AI! Code: "NEXO-PONG" for 10% off your sprint.')
        } else {
          setGameAnnouncement('⚡ Beautiful return! Point to player.')
        }
        resetBall(false)
      }

      // 8. Draw Comet Trail
      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i]
        const progress = (i + 1) / trail.length
        ctx.fillStyle = `rgba(168, 85, 247, ${progress * 0.4})`
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, pt.r * progress, 0, Math.PI * 2)
        ctx.fill()
      }

      // 9. Draw Particle Sparks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.94
        p.vy *= 0.94
        p.life++
        const alpha = Math.max(0, 1 - p.life / p.maxLife)
        ctx.fillStyle = p.color
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
        if (p.life >= p.maxLife) particles.splice(i, 1)
      }

      // 10. Draw Neon Ball with Glow
      ctx.shadowColor = '#C084FC'
      ctx.shadowBlur = 24
      ctx.fillStyle = '#FFFFFF'
      ctx.beginPath()
      ctx.arc(ballX, ballY, ballR, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      // 11. Draw Player Paddle (Purple Neon Glow)
      ctx.shadowColor = '#A855F7'
      ctx.shadowBlur = 22
      ctx.fillStyle = '#A855F7'
      ctx.beginPath()
      ctx.roundRect(pPaddleX, playerY, paddleW, paddleH, 6)
      ctx.fill()

      // Player paddle inner core
      ctx.fillStyle = '#FFFFFF'
      ctx.beginPath()
      ctx.roundRect(pPaddleX + 3, playerY + 8, paddleW - 6, paddleH - 16, 3)
      ctx.fill()
      ctx.shadowBlur = 0

      // 12. Draw AI Paddle (Cyan / White Neon Glow)
      ctx.shadowColor = '#38BDF8'
      ctx.shadowBlur = 22
      ctx.fillStyle = '#38BDF8'
      ctx.beginPath()
      ctx.roundRect(aiPaddleX, aiY, paddleW, paddleH, 6)
      ctx.fill()

      // AI paddle inner core
      ctx.fillStyle = '#FFFFFF'
      ctx.beginPath()
      ctx.roundRect(aiPaddleX + 3, aiY + 8, paddleW - 6, paddleH - 16, 3)
      ctx.fill()
      ctx.shadowBlur = 0

      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)

    return () => {
      isRunning = false
      cancelAnimationFrame(animId)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('touchmove', handleTouchMove)
    }
  }, [activeTab, difficulty])

  // ========================================================
  // ⚡ DIGITAL MATRIX CIPHER RAIN ENGINE
  // ========================================================
  useEffect(() => {
    if (activeTab !== 'matrix' || !matrixCanvasRef.current) return

    const canvas = matrixCanvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let isRunning = true
    let animId: number

    canvas.width = canvas.clientWidth
    canvas.height = canvas.clientHeight

    const w = canvas.width
    const h = canvas.height
    const cols = Math.floor(w / 18)
    const ypos = Array(cols).fill(0)
    const chars = '0123456789ABCDEF01NEXOLABSTUDIOAI'

    const drawMatrix = () => {
      if (!isRunning) return

      ctx.fillStyle = 'rgba(11, 9, 19, 0.08)'
      ctx.fillRect(0, 0, w, h)

      ctx.fillStyle = '#A855F7'
      ctx.font = '14px monospace'

      ypos.forEach((y, ind) => {
        const text = chars[Math.floor(Math.random() * chars.length)]
        const x = ind * 18
        ctx.fillText(text, x, y)

        if (y > 100 + Math.random() * 10000) ypos[ind] = 0
        else ypos[ind] = y + 18
      })

      animId = requestAnimationFrame(drawMatrix)
    }

    animId = requestAnimationFrame(drawMatrix)

    return () => {
      isRunning = false
      cancelAnimationFrame(animId)
    }
  }, [activeTab])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-[#0D0B14] border border-purple-500/30 shadow-2xl shadow-purple-950/50 overflow-hidden flex flex-col h-[620px] text-white font-mono select-none"
          >
            {/* 1. TOP WINDOW BAR WITH TRAFFIC LIGHTS */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#131021] border-b border-purple-500/20">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                </div>
                <span className="text-xs font-semibold text-neutral-300 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#5E0ED7]" />
                  <span>nexolab-studio-os // ⌘K</span>
                </span>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 2. ALWAYS-ACTIVE TOP TAB NAVIGATION (Zero Hanging) */}
            <div className="flex items-center gap-1 px-4 py-2 bg-[#171328] border-b border-purple-500/20 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveTab('pong')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'pong'
                    ? 'bg-[#5E0ED7] text-white shadow-md shadow-purple-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>🕹️ Cyber Pong</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('terminal')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'terminal'
                    ? 'bg-[#5E0ED7] text-white shadow-md shadow-purple-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>⌨️ CLI Console</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('matrix')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'matrix'
                    ? 'bg-[#5E0ED7] text-white shadow-md shadow-purple-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>⚡ Matrix Rain</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('stack')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'stack'
                    ? 'bg-[#5E0ED7] text-white shadow-md shadow-purple-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>🛠️ Tech Stack</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('coffee')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'coffee'
                    ? 'bg-[#5E0ED7] text-white shadow-md shadow-purple-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white'
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>☕ Dev Fuel</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenProjectModal()
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-950/60 hover:bg-[#5E0ED7] text-purple-200 hover:text-white text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ml-auto border border-purple-500/30"
              >
                <Send className="w-3 h-3" />
                <span>Launch Brief</span>
              </button>
            </div>

            {/* 3. MAIN TAB CONTENT AREA */}
            <div className="flex-1 relative overflow-hidden flex flex-col bg-[#0D0B14]">
              {/* TAB 1: CYBER PONG ARCADE */}
              {activeTab === 'pong' && (
                <div className="flex-1 relative flex flex-col p-4">
                  {/* Neon Scoreboard Header */}
                  <div className="flex flex-wrap items-center justify-between pb-3 border-b border-purple-500/20 mb-3 gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/30">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#A855F7] animate-pulse" />
                        <span className="text-xs font-bold tracking-widest uppercase text-purple-300">
                          YOU: {score.player}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-neutral-500">VS</span>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-950/60 border border-sky-500/30">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
                        <span className="text-xs font-bold tracking-widest uppercase text-sky-300">
                          AI: {score.ai}
                        </span>
                      </div>
                    </div>

                    {/* Rally Counter & Message */}
                    <div className="flex items-center gap-3">
                      {rallyCount > 2 && (
                        <span className="flex items-center gap-1 text-[11px] font-bold text-purple-300 bg-purple-900/40 px-2.5 py-1 rounded-full border border-purple-500/30">
                          <Flame className="w-3 h-3 text-orange-400" /> Rally x{rallyCount}
                        </span>
                      )}
                      <span className="text-xs text-neutral-300 hidden md:inline">
                        {gameAnnouncement}
                      </span>
                    </div>

                    {/* Difficulty Toggles */}
                    <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
                      {(['normal', 'pro', 'insane'] as const).map((diff) => (
                        <button
                          key={diff}
                          type="button"
                          onClick={() => setDifficulty(diff)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                            difficulty === diff
                              ? 'bg-[#5E0ED7] text-white shadow-xs'
                              : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          {diff}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* High-FPS Pong Canvas */}
                  <div className="flex-1 relative rounded-2xl overflow-hidden border border-purple-500/25 shadow-inner">
                    <canvas
                      ref={pongCanvasRef}
                      className="w-full h-full block cursor-none touch-none"
                    />
                  </div>

                  {/* Pong Controls Sub-bar */}
                  <div className="flex items-center justify-between pt-3 text-[11px] text-neutral-400">
                    <span>Move cursor / drag touch vertically to steer purple paddle</span>
                    <button
                      type="button"
                      onClick={() => {
                        setScore({ player: 0, ai: 0 })
                        setGameAnnouncement('First to 5 points wins. Rally ready!')
                      }}
                      className="hover:text-white flex items-center gap-1 cursor-pointer underline"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset Score</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: CLI TERMINAL CONSOLE */}
              {activeTab === 'terminal' && (
                <div className="flex-1 flex flex-col justify-between p-5 overflow-hidden">
                  <div className="flex-1 overflow-y-auto space-y-2 text-xs leading-relaxed pr-2 font-mono">
                    {history.map((line, idx) => (
                      <div
                        key={idx}
                        className={`${
                          line.type === 'input'
                            ? 'text-neutral-300'
                            : line.type === 'system'
                            ? 'text-purple-400 font-semibold'
                            : line.type === 'error'
                            ? 'text-red-400'
                            : 'text-neutral-200'
                        }`}
                      >
                        {line.type === 'input' && (
                          <span className="text-[#5E0ED7] mr-2">nexolab@studio:~$</span>
                        )}
                        <pre className="whitespace-pre-wrap font-mono inline">{line.text}</pre>
                      </div>
                    ))}
                    <div ref={terminalEndRef} />
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      executeCommand(inputVal)
                    }}
                    className="mt-3 pt-3 border-t border-purple-500/20 flex items-center gap-2"
                  >
                    <span className="text-[#5E0ED7] text-xs font-bold whitespace-nowrap">
                      nexolab@studio:~$
                    </span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputVal}
                      onChange={(e) => setInputVal(e.target.value)}
                      placeholder="Type a command (try 'pong', 'matrix', 'stack', 'coffee')..."
                      className="flex-1 bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none font-mono"
                    />
                    <button
                      type="submit"
                      className="p-1.5 rounded-lg bg-[#5E0ED7] hover:bg-purple-600 text-white transition-all cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 3: MATRIX RAIN */}
              {activeTab === 'matrix' && (
                <div className="flex-1 relative flex flex-col p-4">
                  <div className="flex-1 relative rounded-2xl overflow-hidden border border-purple-500/20">
                    <canvas ref={matrixCanvasRef} className="w-full h-full block" />
                    <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-4 py-2 rounded-full border border-purple-500/40 text-xs text-purple-300 shadow-xl flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                      <span>Digital Matrix Cipher Streaming</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: TECH STACK ARCHITECTURE */}
              {activeTab === 'stack' && (
                <div className="flex-1 p-6 overflow-y-auto space-y-6">
                  <div>
                    <span className="text-[11px] font-bold tracking-widest text-[#5E0ED7] uppercase block mb-1">
                      PRODUCTION STACK 2026
                    </span>
                    <h3 className="text-xl font-bold uppercase text-white">
                      The Nexolab Engineering Standards
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-purple-500/20 space-y-2">
                      <span className="text-xs font-bold uppercase text-purple-300 flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-[#5E0ED7]" /> Frontend &amp; Experiences
                      </span>
                      <p className="text-xs text-neutral-300">
                        React 19, Next.js 15, TypeScript, Tailwind CSS, Framer Motion, WebGL / Three.js
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-purple-500/20 space-y-2">
                      <span className="text-xs font-bold uppercase text-purple-300 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-[#5E0ED7]" /> Backend &amp; High-Throughput
                      </span>
                      <p className="text-xs text-neutral-300">
                        Python FastAPI, Node.js / Bun, Go, PostgreSQL, Redis, Apache Kafka, Prisma
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-purple-500/20 space-y-2">
                      <span className="text-xs font-bold uppercase text-purple-300 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#5E0ED7]" /> AI &amp; LLM Automation
                      </span>
                      <p className="text-xs text-neutral-300">
                        Gemini 1.5 Pro, Claude 3.5 Sonnet, LangGraph, Pinecone / Qdrant, RAG Pipelines
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-purple-500/20 space-y-2">
                      <span className="text-xs font-bold uppercase text-purple-300 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#5E0ED7]" /> Cloud &amp; Infrastructure
                      </span>
                      <p className="text-xs text-neutral-300">
                        AWS, Cloudflare Workers, Docker, Supabase, Vercel Enterprise, GitHub Actions
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#5E0ED7]/15 border border-purple-500/30 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase text-white block">
                        Need this stack deployed for your startup?
                      </span>
                      <span className="text-[11px] text-neutral-300">
                        We ship complete MVPs in 3 to 6 weeks.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onOpenProjectModal()
                      }}
                      className="px-4 py-2 rounded-xl bg-[#5E0ED7] hover:bg-white hover:text-black text-white text-xs font-bold uppercase transition-all cursor-pointer"
                    >
                      Start Project
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 5: DEV FUEL COFFEE */}
              {activeTab === 'coffee' && (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#5E0ED7]/20 border border-purple-500/40 flex items-center justify-center text-3xl animate-bounce">
                    ☕
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight text-white">
                    Developer Fuel Station
                  </h3>
                  <p className="text-xs text-neutral-300 max-w-md leading-relaxed">
                    Single-origin Ethiopian light roast currently powering Nexolab engineers.
                    Zero runtime exceptions, 100% production velocity.
                  </p>
                  <div className="grid grid-cols-3 gap-3 w-full max-w-sm pt-2">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-lg font-bold text-purple-400 block">4.8x</span>
                      <span className="text-[10px] text-neutral-400 uppercase">Sprint Speed</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-lg font-bold text-purple-400 block">0</span>
                      <span className="text-[10px] text-neutral-400 uppercase">Tech Debt</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-lg font-bold text-purple-400 block">100%</span>
                      <span className="text-[10px] text-neutral-400 uppercase">Uptime</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. FOOTER STATUS BAR */}
            <div className="px-5 py-2.5 bg-[#131021] border-t border-purple-500/20 flex items-center justify-between text-[11px] text-neutral-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  <span>ALL SYSTEMS OPERATIONAL</span>
                </span>
                <span className="hidden sm:inline text-neutral-600">•</span>
                <span className="hidden sm:inline">Press ESC to exit</span>
              </div>
              <span className="font-mono text-purple-400">NEXOLAB // STUDIO LABS</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
