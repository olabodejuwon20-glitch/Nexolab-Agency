import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Matter from 'matter-js'
import { X, Sparkles, Orbit, RotateCcw, Zap } from 'lucide-react'

interface PhysicsPlaygroundProps {
  isOpen: boolean
  onClose: () => void
}

const PILL_DATA = [
  { id: '1', label: 'AI Agents', color: '#5E0ED7', isAccent: true },
  { id: '2', label: 'SaaS Platforms', color: '#000000' },
  { id: '3', label: 'Next.js 15', color: '#000000' },
  { id: '4', label: 'Product Design', color: '#5E0ED7', isAccent: true },
  { id: '5', label: 'Fintech Engine', color: '#000000' },
  { id: '6', label: 'Mobile Apps', color: '#000000' },
  { id: '7', label: 'TypeScript', color: '#000000' },
  { id: '8', label: 'LLM Integration', color: '#5E0ED7', isAccent: true },
  { id: '9', label: 'Cloud Architecture', color: '#000000' },
  { id: '10', label: 'Prompt Engineering', color: '#000000' },
  { id: '11', label: 'Full-Stack Dev', color: '#000000' },
  { id: '12', label: 'Scale & Performance', color: '#000000' },
  { id: '13', label: 'Nexolab Studio', color: '#5E0ED7', isAccent: true },
  { id: '14', label: 'Zero-G Motion', color: '#000000' },
]

export default function PhysicsPlayground({ isOpen, onClose }: PhysicsPlaygroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [zeroG, setZeroG] = useState(false)
  const engineRef = useRef<Matter.Engine | null>(null)
  const pillElementsRef = useRef<{ [key: string]: HTMLDivElement | null }>({})

  useEffect(() => {
    if (!isOpen || !containerRef.current) return

    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    // 1. Create Engine & World
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.9, scale: 0.001 },
    })
    engineRef.current = engine
    const world = engine.world

    // 2. Boundary walls (thick to prevent tunneling)
    const wallThickness = 100
    const ground = Matter.Bodies.rectangle(
      width / 2,
      height + wallThickness / 2 - 10,
      width * 2,
      wallThickness,
      { isStatic: true, restitution: 0.6 }
    )
    const leftWall = Matter.Bodies.rectangle(
      -wallThickness / 2,
      height / 2,
      wallThickness,
      height * 2,
      { isStatic: true, restitution: 0.6 }
    )
    const rightWall = Matter.Bodies.rectangle(
      width + wallThickness / 2,
      height / 2,
      wallThickness,
      height * 2,
      { isStatic: true, restitution: 0.6 }
    )
    const ceiling = Matter.Bodies.rectangle(
      width / 2,
      -wallThickness / 2,
      width * 2,
      wallThickness,
      { isStatic: true, restitution: 0.6 }
    )

    Matter.Composite.add(world, [ground, leftWall, rightWall, ceiling])

    // 3. Create pill bodies
    const pillBodies: { [key: string]: Matter.Body } = {}
    PILL_DATA.forEach((pill, idx) => {
      // Estimate pill dimensions: width ~140-190px, height ~46px
      const pillWidth = Math.max(130, pill.label.length * 11 + 50)
      const pillHeight = 44

      // Drop from top with staggered X and Y positions
      const startX = width * 0.15 + (idx % 4) * (width * 0.22) + (Math.random() * 40 - 20)
      const startY = 40 + Math.floor(idx / 4) * 65

      const body = Matter.Bodies.rectangle(startX, startY, pillWidth, pillHeight, {
        chamfer: { radius: 22 },
        restitution: 0.72, // Bouncy
        friction: 0.1,
        frictionAir: 0.02,
        density: 0.002,
        label: pill.id,
      })

      // Add a gentle initial random spin
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08)
      pillBodies[pill.id] = body
      Matter.Composite.add(world, body)
    })

    // 4. Mouse Constraint for Dragging / Throwing
    const mouse = Matter.Mouse.create(container)
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    })
    Matter.Composite.add(world, mouseConstraint)

    // Keep mouse in sync with scrolling/bounds
    mouse.element.removeEventListener('mousewheel', (mouse as any).mousewheel)
    mouse.element.removeEventListener('DOMMouseScroll', (mouse as any).mousewheel)

    // 5. Physics Runner Loop
    const runner = Matter.Runner.create()
    Matter.Runner.run(runner, engine)

    // 6. Animation Frame to Sync DOM Elements with Matter Bodies
    let animId: number
    const syncDOM = () => {
      PILL_DATA.forEach((pill) => {
        const body = pillBodies[pill.id]
        const el = pillElementsRef.current[pill.id]
        if (body && el) {
          const x = body.position.x
          const y = body.position.y
          const angle = body.angle
          el.style.transform = `translate3d(${x}px, ${y}px, 0px) translate(-50%, -50%) rotate(${angle}rad)`
        }
      })
      animId = requestAnimationFrame(syncDOM)
    }
    animId = requestAnimationFrame(syncDOM)

    // Cleanup
    return () => {
      cancelAnimationFrame(animId)
      Matter.Runner.stop(runner)
      Matter.Composite.clear(world, false)
      Matter.Engine.clear(engine)
      engineRef.current = null
    }
  }, [isOpen])

  // Zero-G Toggle Handler
  const toggleZeroG = () => {
    if (!engineRef.current) return
    const nextState = !zeroG
    setZeroG(nextState)
    engineRef.current.gravity.y = nextState ? 0 : 0.9

    // If entering zero-G, give every body a gentle float nudge
    if (nextState) {
      Matter.Composite.allBodies(engineRef.current.world).forEach((body) => {
        if (!body.isStatic) {
          Matter.Body.setVelocity(body, {
            x: (Math.random() - 0.5) * 6,
            y: (Math.random() - 0.5) * 6,
          })
        }
      })
    }
  }

  // Explode Handler (radial impulse from screen center)
  const handleExplode = () => {
    if (!engineRef.current || !containerRef.current) return
    const cx = containerRef.current.clientWidth / 2
    const cy = containerRef.current.clientHeight / 2

    Matter.Composite.allBodies(engineRef.current.world).forEach((body) => {
      if (!body.isStatic) {
        const dx = body.position.x - cx
        const dy = body.position.y - cy
        const dist = Math.max(20, Math.sqrt(dx * dx + dy * dy))
        const force = 0.045
        Matter.Body.applyForce(body, body.position, {
          x: (dx / dist) * force,
          y: (dy / dist) * force - 0.02,
        })
      }
    })
  }

  // Shake / Stir Handler
  const handleShake = () => {
    if (!engineRef.current) return
    Matter.Composite.allBodies(engineRef.current.world).forEach((body) => {
      if (!body.isStatic) {
        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 16,
          y: -Math.random() * 12 - 4,
        })
        Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.25)
      }
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 overflow-hidden bg-white/70 backdrop-blur-xl select-none"
        >
          {/* Header Banner */}
          <div className="absolute top-6 left-6 right-6 z-30 flex items-center justify-between pointer-events-auto">
            <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-black/10 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7] animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-black">
                Interactive Physics Playground
              </span>
              <span className="text-[11px] font-medium text-black/50 normal-case hidden sm:inline">
                • Click, grab & fling pills across the canvas
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-xs font-semibold tracking-widest uppercase hover:bg-[#5E0ED7] transition-colors shadow-lg cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Physics World Container */}
          <div
            ref={containerRef}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          >
            {PILL_DATA.map((pill) => {
              const pillWidth = Math.max(130, pill.label.length * 11 + 50)
              return (
                <div
                  key={pill.id}
                  ref={(el) => (pillElementsRef.current[pill.id] = el)}
                  style={{
                    width: `${pillWidth}px`,
                    height: '44px',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    willChange: 'transform',
                  }}
                  className={`flex items-center justify-center gap-2.5 px-4 rounded-full border shadow-md font-bold text-xs uppercase tracking-wider select-none pointer-events-none transition-shadow ${
                    pill.isAccent
                      ? 'bg-[#5E0ED7] text-white border-purple-400/40 shadow-purple-500/25'
                      : 'bg-white/95 text-black border-black/15 shadow-black/5 hover:border-[#5E0ED7]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      pill.isAccent ? 'bg-white' : 'bg-[#5E0ED7]'
                    }`}
                  />
                  <span>{pill.label}</span>
                </div>
              )
            })}
          </div>

          {/* Interactive Controls Dock at Bottom */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 sm:gap-3 p-2 rounded-full bg-white/90 backdrop-blur-xl border border-black/15 shadow-2xl pointer-events-auto">
            <button
              type="button"
              onClick={toggleZeroG}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                zeroG
                  ? 'bg-[#5E0ED7] text-white shadow-md shadow-purple-600/30'
                  : 'bg-black/5 text-black hover:bg-black/10'
              }`}
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>{zeroG ? 'Zero-G: ON' : 'Gravity: ON'}</span>
            </button>

            <button
              type="button"
              onClick={handleExplode}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black/5 hover:bg-black hover:text-white text-black text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explode</span>
            </button>

            <button
              type="button"
              onClick={handleShake}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black/5 hover:bg-black hover:text-white text-black text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black text-white hover:bg-[#5E0ED7] text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Grid</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
