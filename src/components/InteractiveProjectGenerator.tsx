import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Dices, ArrowUpRight, Cpu, Layers, Clock, CheckCircle2, ShieldCheck } from 'lucide-react'

interface InteractiveProjectGeneratorProps {
  onSelectProject?: (briefDetails: {
    productType: string
    industry: string
    timeline: string
    techStack: string[]
    summary: string
  }) => void
}

const PRODUCTS = [
  {
    id: 'ai-agent',
    title: 'Autonomous AI Agent',
    icon: '🤖',
    tag: 'INTELLIGENCE',
    desc: 'Self-directing LLM agents with tool calling, memory stores, and async reasoning loops.',
  },
  {
    id: 'saas-platform',
    title: 'Multi-Tenant SaaS Suite',
    icon: '⚡',
    tag: 'CLOUD SAAS',
    desc: 'Scalable subscription platforms with team workspaces, Stripe billing, and granular RBAC.',
  },
  {
    id: 'mobile-app',
    title: 'Cross-Platform Mobile App',
    icon: '📱',
    tag: 'IOS & ANDROID',
    desc: 'Ultra-fast native-feel mobile applications with offline sync, haptics, and push workflows.',
  },
  {
    id: 'fintech-suite',
    title: 'Fintech Intelligence Engine',
    icon: '💳',
    tag: 'FINANCIAL TECH',
    desc: 'Real-time ledger analytics, KYC onboarding flows, and automated transaction reconciliation.',
  },
  {
    id: 'knowledge-engine',
    title: 'Enterprise Knowledge Engine',
    icon: '🧠',
    tag: 'RAG & SEARCH',
    desc: 'Semantic hybrid search over company docs with verifiable citation grounding and strict privacy.',
  },
  {
    id: 'marketplace',
    title: 'High-Velocity Marketplace',
    icon: '🌐',
    tag: 'ECOMMERCE',
    desc: 'Two-sided curated discovery platforms with instant escrow, chat, and verified seller badges.',
  },
]

const INDUSTRIES = [
  { id: 'healthcare', title: 'Healthcare & Clinical AI', code: 'MED', color: '#10B981' },
  { id: 'fintech', title: 'Fintech & Global Payments', code: 'FIN', color: '#3B82F6' },
  { id: 'edtech', title: 'EdTech & Adaptive Learning', code: 'EDU', color: '#8B5CF6' },
  { id: 'realestate', title: 'Luxury Real Estate & PropTech', code: 'PROP', color: '#F59E0B' },
  { id: 'creator', title: 'Creator Economy & Commerce', code: 'CRE', color: '#EC4899' },
  { id: 'logistics', title: 'Supply Chain & Logistics', code: 'LOG', color: '#6366F1' },
]

const TIMELINES = [
  {
    id: '3-weeks',
    title: '3-Week MVP Sprint',
    speed: 'Ultra-Rapid',
    deliverable: 'Functional prototype tested with pilot users',
    badge: 'RAPID VALIDATION',
  },
  {
    id: '6-weeks',
    title: '6-Week Production Launch',
    speed: 'Recommended',
    deliverable: 'Full production release with payments & monitoring',
    badge: 'MOST POPULAR',
  },
  {
    id: '8-weeks',
    title: '8-Week Flagship Build',
    speed: 'Comprehensive',
    deliverable: 'Complete end-to-end multi-platform enterprise ecosystem',
    badge: 'FULL ECOSYSTEM',
  },
]

const STACK_PRESETS: { [key: string]: string[] } = {
  'ai-agent': ['Python FastAPI', 'Gemini 1.5 Pro', 'LangGraph', 'Next.js 15', 'Pinecone', 'Tailwind'],
  'saas-platform': ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Stripe API', 'Prisma', 'Tailwind CSS'],
  'mobile-app': ['React Native', 'Expo SDK', 'Supabase', 'Node.js', 'PostgreSQL', 'Tamagui'],
  'fintech-suite': ['Go / Node.js', 'PostgreSQL', 'Kafka', 'Plaid API', 'Next.js', 'Docker'],
  'knowledge-engine': ['Python FastAPI', 'Qdrant / Milvus', 'Claude 3.5', 'React', 'Redis', 'Vercel'],
  marketplace: ['Next.js', 'Supabase', 'PostgreSQL', 'Stripe Connect', 'Mapbox GL', 'Tailwind'],
}

export default function InteractiveProjectGenerator({ onSelectProject }: InteractiveProjectGeneratorProps) {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0])
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0])
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINES[1])
  const [isSpinning, setIsSpinning] = useState(false)

  const handleRandomSpin = () => {
    setIsSpinning(true)
    let iterations = 0
    const maxIterations = 10
    const interval = setInterval(() => {
      setSelectedProduct(PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)])
      setSelectedIndustry(INDUSTRIES[Math.floor(Math.random() * INDUSTRIES.length)])
      setSelectedTimeline(TIMELINES[Math.floor(Math.random() * TIMELINES.length)])
      iterations++
      if (iterations >= maxIterations) {
        clearInterval(interval)
        setIsSpinning(false)
      }
    }, 70)
  }

  const currentStack = STACK_PRESETS[selectedProduct.id] || STACK_PRESETS['saas-platform']

  const handleLaunchSpec = () => {
    const summary = `Build a ${selectedProduct.title} for ${selectedIndustry.title} with a ${selectedTimeline.title} timeline.`
    if (onSelectProject) {
      onSelectProject({
        productType: selectedProduct.title,
        industry: selectedIndustry.title,
        timeline: selectedTimeline.title,
        techStack: currentStack,
        summary,
      })
    }
  }

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-black/10 select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-black/10 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7] animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase text-[#5E0ED7]">
              INTERACTIVE SPEC GENERATOR • LABS 02
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase text-black leading-[0.98]">
            SPIN &amp; ASSEMBLE <br />YOUR PRODUCT.
          </h2>
        </div>
        <div className="flex flex-col items-start md:items-end gap-4">
          <p className="text-xs sm:text-sm font-medium tracking-wider text-black/70 max-w-md normal-case leading-relaxed">
            Toggle the parameters or hit spin to watch how Nexolab architects, designs, and builds production-grade software for your exact domain.
          </p>
          <button
            type="button"
            onClick={handleRandomSpin}
            disabled={isSpinning}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-black hover:bg-[#5E0ED7] text-white text-xs font-bold tracking-widest uppercase transition-all shadow-lg active:scale-95 cursor-pointer disabled:opacity-50"
          >
            <Dices className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Rolling Parameters...' : '🎲 Spin Random Spec'}</span>
          </button>
        </div>
      </div>

      {/* 3-Column Slot Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {/* Slot 1: Product Core */}
        <div className="bg-neutral-50/80 rounded-3xl p-6 sm:p-7 border border-black/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold tracking-widest uppercase text-black/50">01 • PRODUCT CORE</span>
              <Cpu className="w-4 h-4 text-[#5E0ED7]" />
            </div>
            <div className="space-y-2">
              {PRODUCTS.map((prod) => {
                const isSelected = selectedProduct.id === prod.id
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setSelectedProduct(prod)}
                    className={`w-full text-left p-3.5 rounded-2xl transition-all cursor-pointer flex items-center justify-between border ${
                      isSelected
                        ? 'bg-black text-white border-black shadow-md'
                        : 'bg-white text-black border-black/5 hover:border-black/20 hover:bg-neutral-100/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-base">{prod.icon}</span>
                      <span className="text-xs font-semibold uppercase tracking-wider">{prod.title}</span>
                    </div>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Slot 2: Industry / Domain */}
        <div className="bg-neutral-50/80 rounded-3xl p-6 sm:p-7 border border-black/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold tracking-widest uppercase text-black/50">02 • INDUSTRY &amp; DOMAIN</span>
              <Layers className="w-4 h-4 text-[#5E0ED7]" />
            </div>
            <div className="space-y-2">
              {INDUSTRIES.map((ind) => {
                const isSelected = selectedIndustry.id === ind.id
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setSelectedIndustry(ind)}
                    className={`w-full text-left p-3.5 rounded-2xl transition-all cursor-pointer flex items-center justify-between border ${
                      isSelected
                        ? 'bg-[#5E0ED7] text-white border-[#5E0ED7] shadow-md shadow-purple-600/25'
                        : 'bg-white text-black border-black/5 hover:border-black/20 hover:bg-neutral-100/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        style={{ backgroundColor: isSelected ? '#ffffff' : ind.color }}
                        className="w-2 h-2 rounded-full"
                      />
                      <span className="text-xs font-semibold uppercase tracking-wider">{ind.title}</span>
                    </div>
                    <span
                      className={`text-[10px] font-bold tracking-widest px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-black/5 text-black/60'
                      }`}
                    >
                      {ind.code}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Slot 3: Sprint Timeline */}
        <div className="bg-neutral-50/80 rounded-3xl p-6 sm:p-7 border border-black/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold tracking-widest uppercase text-black/50">03 • TIMELINE &amp; VELOCITY</span>
              <Clock className="w-4 h-4 text-[#5E0ED7]" />
            </div>
            <div className="space-y-3">
              {TIMELINES.map((time) => {
                const isSelected = selectedTimeline.id === time.id
                return (
                  <button
                    key={time.id}
                    type="button"
                    onClick={() => setSelectedTimeline(time)}
                    className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer border flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-black text-white border-black shadow-md'
                        : 'bg-white text-black border-black/5 hover:border-black/20 hover:bg-neutral-100/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider">{time.title}</span>
                      <span
                        className={`text-[9px] font-bold tracking-widest px-2 py-0.5 rounded-full ${
                          isSelected ? 'bg-[#5E0ED7] text-white' : 'bg-black/5 text-black/70'
                        }`}
                      >
                        {time.badge}
                      </span>
                    </div>
                    <p className={`text-[11px] normal-case ${isSelected ? 'text-neutral-300' : 'text-black/60'}`}>
                      {time.deliverable}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-black/10 flex items-center justify-between text-[11px] font-semibold text-black/60 uppercase">
            <span>Guaranteed Sprint Pace</span>
            <span className="text-black font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5E0ED7]" /> 100% Production Ready
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Architecture Blueprint Output Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedProduct.id}-${selectedIndustry.id}-${selectedTimeline.id}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl p-7 sm:p-10 border border-black/15 bg-gradient-to-br from-white via-neutral-50 to-purple-50/30 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Generated Blueprint Summary */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#5E0ED7] text-white text-[10px] font-bold tracking-widest uppercase">
                  SIMULATED ARCHITECTURE SPEC
                </span>
                <span className="px-3 py-1 rounded-full bg-black/5 text-black text-[10px] font-bold tracking-widest uppercase">
                  {selectedIndustry.title}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/5 text-black text-[10px] font-bold tracking-widest uppercase">
                  {selectedTimeline.title}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-black">
                {selectedProduct.title} for {selectedIndustry.title}
              </h3>

              <p className="text-xs sm:text-sm font-medium text-black/80 normal-case max-w-2xl leading-relaxed">
                {selectedProduct.desc} Tailored specifically to meet the high compliance, scale, and workflow requirements of {selectedIndustry.title}.
              </p>

              {/* Stack Chips */}
              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-black/50 block mb-2">
                  RECOMMENDED PRODUCTION STACK:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-white border border-black/15 text-[11px] font-semibold text-black tracking-wider uppercase shadow-xs flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-black/10 text-xs font-semibold uppercase tracking-wider text-black/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#5E0ED7]" />
                  <span>High-Fidelity Figma Design System</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#5E0ED7]" />
                  <span>Full-Stack Application &amp; APIs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#5E0ED7]" />
                  <span>Automated CI/CD &amp; Infrastructure</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#5E0ED7]" />
                  <span>Comprehensive QA &amp; Deployment</span>
                </div>
              </div>
            </div>

            {/* Right: Direct Action CTA */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-black/10 lg:pl-8">
              <div className="mb-4 text-left lg:text-right">
                <span className="text-[11px] font-bold tracking-widest uppercase text-black/50 block">ESTIMATED LAUNCH</span>
                <span className="text-xl sm:text-2xl font-bold uppercase text-black">{selectedTimeline.title}</span>
              </div>

              <button
                type="button"
                onClick={handleLaunchSpec}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#5E0ED7] hover:bg-black text-white text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all shadow-xl hover:shadow-purple-600/30 active:scale-95 cursor-pointer"
              >
                <span>Build This With Nexolab</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <span className="text-[10px] font-semibold text-black/50 tracking-wider uppercase mt-3 text-left lg:text-right block">
                ⚡ Pre-fills your project brief automatically
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
