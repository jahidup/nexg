'use client'

import { motion } from 'framer-motion'
import { Brain, Cpu, Database, Cloud, GitBranch, Sparkles } from 'lucide-react'

// Original abstract AI neural-network visual — pure SVG + motion.
// Connected data nodes with animated pulse links and floating capability chips.

const NODES = [
  { id: 'core', x: 50, y: 50, r: 26, icon: Brain, label: 'AI Core', big: true },
  { id: 'n1', x: 18, y: 22, r: 14, icon: Cpu, label: 'Inference' },
  { id: 'n2', x: 82, y: 24, r: 14, icon: GitBranch, label: 'Agents' },
  { id: 'n3', x: 14, y: 78, r: 14, icon: Database, label: 'Data' },
  { id: 'n4', x: 86, y: 80, r: 14, icon: Cloud, label: 'Cloud' },
  { id: 'n5', x: 50, y: 12, r: 10, icon: Sparkles, label: 'NLP' },
  { id: 'n6', x: 50, y: 90, r: 10, icon: Sparkles, label: 'Vision' },
]

const LINKS = [
  ['core', 'n1'], ['core', 'n2'], ['core', 'n3'], ['core', 'n4'],
  ['core', 'n5'], ['core', 'n6'], ['n1', 'n5'], ['n2', 'n5'],
  ['n3', 'n6'], ['n4', 'n6'],
]

function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!
}

export default function HeroVisual() {
  return (
    <div className="relative w-full aspect-square max-w-[520px] mx-auto">
      {/* Soft gradient halo */}
      <div
        className="absolute inset-0 rounded-[32px] opacity-70"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 45%, rgba(124,58,237,0.22), transparent 70%), radial-gradient(50% 50% at 30% 80%, rgba(37,99,235,0.18), transparent 70%)',
        }}
        aria-hidden
      />

      {/* Grid backdrop */}
      <div
        className="absolute inset-0 rounded-[32px] opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(70% 70% at 50% 50%, #000 0%, transparent 85%)',
        }}
        aria-hidden
      />

      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <linearGradient id="linkGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#7C3AED" />
          </radialGradient>
        </defs>

        {/* Links */}
        {LINKS.map(([a, b], i) => {
          const na = nodeById(a)
          const nb = nodeById(b)
          return (
            <g key={`link-${i}`}>
              <line
                x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                stroke="url(#linkGrad)" strokeWidth="0.5" strokeOpacity="0.55"
              />
              <motion.circle
                r="1.1" fill="#FFFFFF"
                initial={{ offsetDistance: '0%' }}
                animate={{ cx: [na.x, nb.x], cy: [na.y, nb.y] }}
                transition={{ duration: 2.6 + i * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
              />
            </g>
          )
        })}

        {/* Nodes */}
        {NODES.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
          >
            <circle
              cx={n.x} cy={n.y} r={n.r}
              fill={n.big ? 'url(#nodeGrad)' : 'rgba(22,31,51,0.9)'}
              stroke={n.big ? '#7C3AED' : 'rgba(124,58,237,0.6)'}
              strokeWidth="0.6"
            />
            {n.big && (
              <motion.circle
                cx={n.x} cy={n.y} r={n.r}
                fill="none" stroke="#7C3AED" strokeWidth="0.5"
                animate={{ r: [n.r, n.r + 8, n.r], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
          </motion.g>
        ))}
      </svg>

      {/* Floating capability chips over nodes */}
      {NODES.filter((n) => !n.big).map((n, i) => {
        const Icon = n.icon
        const left = `${n.x}%`
        const top = `${n.y}%`
        return (
          <motion.div
            key={`chip-${n.id}`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left, top }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: [0, -6, 0] }}
            transition={{
              opacity: { delay: 0.6 + i * 0.1, duration: 0.4 },
              y: { duration: 4 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 },
            }}
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold shadow-lg">
              <Icon size={12} className="text-[#9AA7FF]" />
              {n.label}
            </div>
          </motion.div>
        )
      })}

      {/* Center core label */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="flex flex-col items-center gap-1">
          <Brain size={26} className="text-white" />
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/90">AI Core</span>
        </div>
      </motion.div>
    </div>
  )
}
