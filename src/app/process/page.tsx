'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap, Eye, ShieldCheck, Layers } from 'lucide-react'
import SiteShell from '@/components/layout/SiteShell'
import PageHero from '@/components/layout/PageHero'
import AnimatedSection from '@/components/layout/AnimatedSection'
import SectionHeading from '@/components/layout/SectionHeading'
import CtaBand from '@/components/layout/CtaBand'
import { PROCESS_STEPS } from '@/lib/constants'

const DIFFERENTIATORS = [
  { icon: Zap, title: 'Agile & Iterative', desc: 'Focused 2-week sprints with regular demos keep you in control and the product aligned with your vision — no surprises at launch.' },
  { icon: Eye, title: 'Fully Transparent', desc: 'Real-time access to progress, clear documentation and honest timelines. You always know exactly where your project stands.' },
  { icon: ShieldCheck, title: 'Quality Built-In', desc: 'Automated testing, code reviews and performance audits at every stage — quality is engineered in, not bolted on at the end.' },
  { icon: Layers, title: 'Scalable by Design', desc: 'Architecture decisions made for the version of your business three years from now, not just launch day.' },
]

export default function ProcessPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Our Process"
        title="From idea to impact."
        subtitle="A transparent, six-stage process that de-risks delivery and keeps you informed and in control from first call to long-term support."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Process' }]}
      />

      {/* Timeline */}
      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container">
          <div className="relative">
            {/* vertical/horizontal connector for large screens */}
            <div className="hidden lg:block absolute top-[44px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#DBE7FF] to-transparent" aria-hidden />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-5">
              {PROCESS_STEPS.map((step, i) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: (i % 3) * 0.08, duration: 0.45 }}
                    className="relative bg-white border border-[#E5E7EB] rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white flex items-center justify-center">
                          <Icon size={20} />
                        </div>
                        <span className="absolute -top-2 -right-2 text-[11px] font-bold text-white bg-[#101828] rounded-full px-1.5 py-0.5">
                          {step.num}
                        </span>
                      </div>
                      <span className="text-5xl font-semibold text-[#F1F3F5] leading-none">{step.num}</span>
                    </div>
                    <h3 className="text-[17px] font-semibold text-[#101828]">{step.title}</h3>
                    <p className="mt-2 text-[13.5px] text-[#667085] leading-relaxed">{step.desc}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Differentiators */}
      <section className="bg-[#F7F8FA] section-spacing">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="What's different"
            title="A process engineered for outcomes."
            subtitle="Four principles that shape how we run every engagement."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIFFERENTIATORS.map((d, i) => {
              const Icon = d.icon
              return (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="feature-card"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#101828]">{d.title}</h3>
                  <p className="mt-2 text-[13px] text-[#667085] leading-relaxed">{d.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to start a project?"
        description="Book a discovery call and we'll map the right process, team and timeline to your goals."
      />
    </SiteShell>
  )
}

void ArrowRight
