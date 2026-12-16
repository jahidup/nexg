'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Brain, Cpu, Database, Cloud, Sparkles, Target, Lightbulb, Shield, Eye, Zap, Users } from 'lucide-react'
import SiteShell from '@/components/layout/SiteShell'
import PageHero from '@/components/layout/PageHero'
import AnimatedSection from '@/components/layout/AnimatedSection'
import SectionHeading from '@/components/layout/SectionHeading'
import CtaBand from '@/components/layout/CtaBand'
import {
  CORE_VALUES, WHY_CHOOSE_US, FOUNDER, FOUNDER_AVATAR, TECH_STACK, STATS, WA_LINK, SITE,
} from '@/lib/constants'
import Image from 'next/image'

const floatingIcons = [
  { Icon: Brain, x: 'right-16', y: 'top-4', dur: 3 },
  { Icon: Cloud, x: 'right-8', y: 'bottom-12', dur: 4 },
  { Icon: Database, x: 'left-8', y: 'bottom-8', dur: 3.5 },
  { Icon: Cpu, x: 'left-4', y: 'top-1/3', dur: 3.2 },
  { Icon: Sparkles, x: 'right-12', y: 'bottom-1/4', dur: 2.8 },
]

const valueIcons = [Target, Lightbulb, Shield, Eye, Zap, Users]

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About NexGenAiTech"
        title="An AI-first technology partner."
        subtitle="We combine artificial intelligence, modern engineering and thoughtful design to turn complex ideas into practical, scalable digital products."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Story */}
      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden"
          >
            <Image
              src={FOUNDER_AVATAR}
              alt="NexGenAiTech — building technology for the next generation"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#101828]/40 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">Our story</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold leading-[1.1] text-[#101828]" style={{ letterSpacing: '-0.025em' }}>
              Engineering intelligence into every product.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] text-[#475467] leading-relaxed">
              <p>
                NexGenAiTech was founded on a simple conviction: technology should move businesses
                forward, not slow them down. We are an AI-first software and technology company
                building intelligent digital experiences for ambitious businesses worldwide.
              </p>
              <p>
                Our team blends applied artificial intelligence, modern software architecture and
                thoughtful product design. From AI agents and automation platforms to full-stack
                web and mobile products, we partner with you to ship faster, automate smarter and
                scale with confidence.
              </p>
              <p>
                We do not chase trends. We build systems that are intelligent by default, reliable
                in production, and designed to compound value long after launch.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {STATS.slice(0, 3).map((s) => (
                <div key={s.label} className="text-center sm:text-left">
                  <div className="text-3xl font-semibold text-[#101828]">{s.value}{s.suffix}</div>
                  <div className="text-xs text-[#667085] mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Core values */}
      <section className="bg-[#F7F8FA] section-spacing">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="What we value"
            title="Principles that guide every project."
            subtitle="Six commitments that define how we work and what you can expect from us."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((v, i) => {
              const Icon = valueIcons[i] ?? v.icon
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 3) * 0.06, duration: 0.4 }}
                  className="feature-card"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#101828]">{v.title}</h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">{v.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <AnimatedSection className="section-spacing">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="Why choose us"
            title="A senior team, not a body shop."
            subtitle="The reasons founders and product leaders trust NexGenAiTech with their most important builds."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_US.map((w, i) => {
              const Icon = w.icon
              return (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 3) * 0.06, duration: 0.4 }}
                  className="mongo-card p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center mb-3">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#101828]">{w.title}</h3>
                  <p className="mt-2 text-[13.5px] text-[#667085] leading-relaxed">{w.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Tech stack */}
      <section className="bg-[#F7F8FA] section-spacing">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="Technology"
            title="Built with modern technology."
            subtitle="A focused, proven stack chosen for performance, scalability and long-term maintainability."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TECH_STACK.map((g, i) => {
              const Icon = g.icon
              return (
                <motion.div
                  key={g.group}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="mongo-card p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center"><Icon size={17} /></div>
                    <h3 className="text-[13px] font-semibold text-[#101828] uppercase tracking-wide">{g.group}</h3>
                  </div>
                  <ul className="space-y-2">
                    {g.items.map((t) => (
                      <li key={t} className="text-sm font-medium text-[#475467] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED]" /> {t}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Founder */}
      <AnimatedSection className="section-spacing">
        <div className="mongo-container grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative rounded-[24px] overflow-hidden aspect-[4/5] max-w-md mx-auto">
              <Image src={FOUNDER.avatar} alt={`${FOUNDER.name} — ${FOUNDER.designation}`} fill sizes="(max-width:1024px) 100vw, 480px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101828]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-lg font-semibold">{FOUNDER.name}</div>
                <div className="text-sm text-white/80">{FOUNDER.designation}</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">Founder</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold leading-[1.1] text-[#101828]" style={{ letterSpacing: '-0.025em' }}>
              {FOUNDER.headline}
            </h2>
            <p className="mt-6 text-[15px] text-[#475467] leading-relaxed">{FOUNDER.bio}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary">Connect on WhatsApp</a>
              <a href={`mailto:${SITE.email}`} className="btn-primary">Get in touch <ArrowRight size={15} /></a>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>

      <CtaBand />
    </SiteShell>
  )
}

void floatingIcons
