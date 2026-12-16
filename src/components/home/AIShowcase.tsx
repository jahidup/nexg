'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles, Check, Bot } from 'lucide-react'
import Link from 'next/link'
import { AI_SHOWCASE } from '@/lib/constants'

const DEMOS = [
  {
    id: 'agent',
    label: 'AI Agent',
    title: 'Autonomous agent completes a multi-step task',
    steps: [
      { t: 'Goal received', d: '"Qualify 12 inbound leads and book demos"' },
      { t: 'Research', d: 'Enriched 12 contacts from CRM + LinkedIn' },
      { t: 'Outreach', d: 'Sent personalised WhatsApp + email sequences' },
      { t: 'Booked', d: '4 demos scheduled on the calendar' },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    title: 'Conversational AI resolves a customer query',
    steps: [
      { t: 'Customer', d: '"Where is my order #4821?"' },
      { t: 'AI assistant', d: 'Verified order → shipped → ETA tomorrow 11am' },
      { t: 'Action', d: 'Shared live tracking link on WhatsApp' },
      { t: 'Resolved', d: 'No human handoff required' },
    ],
  },
  {
    id: 'workflow',
    label: 'Workflow',
    title: 'Business process automation end-to-end',
    steps: [
      { t: 'Trigger', d: 'New invoice uploaded to drive' },
      { t: 'Extract', d: 'Vision AI parsed line items + totals' },
      { t: 'Validate', d: 'Matched PO → flagged 1 discrepancy' },
      { t: 'Approved', d: 'Routed to finance + posted to ERP' },
    ],
  },
]

export default function AIShowcase() {
  const [active, setActive] = useState(0)
  const demo = DEMOS[active]

  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
      {/* Left: capability list */}
      <div>
        <div className="grid sm:grid-cols-2 gap-4">
          {AI_SHOWCASE.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="feature-card"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center mb-3">
                  <Icon size={20} />
                </div>
                <h4 className="text-[15px] font-semibold text-[#101828] mb-1.5">{item.title}</h4>
                <p className="text-sm leading-relaxed text-[#667085]">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Right: interactive product demo panel */}
      <div className="relative">
        <div
          className="absolute -inset-4 rounded-[28px] opacity-60 blur-2xl"
          style={{ background: 'radial-gradient(60% 60% at 60% 40%, rgba(124,58,237,0.18), transparent 70%)' }}
          aria-hidden
        />
        <div className="relative rounded-2xl border border-[#1F2A40] bg-[#101828] overflow-hidden shadow-2xl">
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
                <Bot size={15} className="text-white" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-white leading-none">NexGenAiTech Agent</p>
                <p className="text-[10px] text-white/50 mt-0.5">Live simulation</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 px-3 pt-3 border-b border-white/5">
            {DEMOS.map((d, i) => (
              <button
                key={d.id}
                onClick={() => setActive(i)}
                className={`px-3.5 py-2 text-[12px] font-semibold rounded-t-lg transition-colors ${
                  active === i
                    ? 'text-white bg-white/8'
                    : 'text-white/50 hover:text-white/80'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Demo body */}
          <div className="p-5 min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={demo.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-sm font-medium text-white/90 mb-4 flex items-center gap-2">
                  <Sparkles size={14} className="text-[#9AA7FF]" />
                  {demo.title}
                </p>
                <div className="space-y-2.5">
                  {demo.steps.map((s, i) => (
                    <motion.div
                      key={s.t}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.18, duration: 0.35 }}
                      className="flex items-start gap-3 rounded-lg bg-white/[0.04] border border-white/[0.06] p-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={11} className="text-white" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9AA7FF]">{s.t}</p>
                        <p className="text-[13px] text-white/85 leading-snug mt-0.5">{s.d}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between">
            <span className="text-[11px] text-white/40">Powered by NexGenAiTech</span>
            <Link
              href="/ai-chat"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white hover:text-[#9AA7FF] transition-colors"
            >
              Try the assistant <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
