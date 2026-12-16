'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, ChevronRight, ChevronDown, Star, Quote, ExternalLink,
  Sparkles, MessageCircle, Phone, Mail, Linkedin,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import Preloader from '@/components/layout/Preloader'
import ScrollProgress from '@/components/layout/ScrollProgress'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import AnimatedSection from '@/components/layout/AnimatedSection'
import AnimatedCounter from '@/components/layout/AnimatedCounter'
import SectionHeading from '@/components/layout/SectionHeading'
import HeroVisual from '@/components/home/HeroVisual'
import AIShowcase from '@/components/home/AIShowcase'
import {
  STATS,
  FEATURED_PROJECTS,
  TESTIMONIALS,
  ALL_INDUSTRIES,
  PROCESS_STEPS,
  WHAT_WE_DO,
  TECH_STACK,
  WHY_NEXGEN,
  HOME_FAQ,
  HERO_CAPABILITIES,
  FOUNDER,
  FOUNDER_AVATAR,
  WA_LINK,
  SITE,
  fadeUp,
} from '@/lib/constants'

export default function Home() {
  const [preloaderVisible, setPreloaderVisible] = useState(true)

  useEffect(() => {
    const seen = sessionStorage.getItem('preloader-seen')
    if (seen) {
      const t = setTimeout(() => setPreloaderVisible(false), 0)
      return () => clearTimeout(t)
    }
    sessionStorage.setItem('preloader-seen', 'true')
    const t = setTimeout(() => setPreloaderVisible(false), 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828] overflow-x-hidden">
      <Preloader show={preloaderVisible} />
      <ScrollProgress />
      <Header />

      <main id="main-content" className="flex-1">

        {/* ═══ 1 · HERO ════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-white pt-32 lg:pt-40 pb-20 lg:pb-28">
          <div className="absolute inset-0 grid-backdrop opacity-60" aria-hidden />
          <div
            className="absolute inset-0"
            aria-hidden
            style={{
              background:
                'radial-gradient(50% 50% at 85% 10%, rgba(124,58,237,0.10), transparent 60%), radial-gradient(45% 45% at 5% 90%, rgba(37,99,235,0.10), transparent 60%)',
            }}
          />
          <div className="mongo-container relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: copy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="badge-green-soft mb-6">
                  <Sparkles size={12} /> AI-First Technology Company
                </span>
                <h1
                  className="text-[2.5rem] sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.05] text-[#101828] tracking-tight"
                  style={{ letterSpacing: '-0.03em' }}
                >
                  Technology that moves your business forward.
                </h1>
                <p className="mt-6 text-lg lg:text-xl text-[#667085] leading-relaxed max-w-xl">
                  We build intelligent digital experiences, AI-powered solutions and scalable
                  software that help ambitious businesses innovate faster.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">
                    Let&apos;s Build Something <ArrowRight size={16} />
                  </Link>
                  <Link href="/portfolio" className="btn-secondary">
                    Explore Our Work
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#667085]">
                  {HERO_CAPABILITIES.map((c, i) => (
                    <span key={c} className="inline-flex items-center gap-2">
                      {i > 0 && <span className="w-1 h-1 rounded-full bg-[#94A3B8] mr-2" />}
                      <span className="text-[#2563EB]">›</span> {c}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Right: original tech visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="relative"
              >
                {/* dark panel behind visual */}
                <div className="relative rounded-[28px] bg-gradient-to-br from-[#101828] to-[#0B1220] p-6 sm:p-8 overflow-hidden">
                  <HeroVisual />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ 2 · BRAND INTRODUCTION ══════════════════════════════════════ */}
        <AnimatedSection className="section-spacing-sm">
          <div className="mongo-container">
            <div className="max-w-4xl mx-auto text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                Who we are
              </span>
              <h2
                className="mt-4 text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold leading-[1.1] text-[#101828]"
                style={{ letterSpacing: '-0.025em' }}
              >
                Built for what comes next.
              </h2>
              <p className="mt-6 text-lg lg:text-xl text-[#667085] leading-relaxed max-w-3xl mx-auto">
                NexGenAiTech combines artificial intelligence, engineering and thoughtful design
                to turn complex ideas into practical digital products.
              </p>
            </div>

            {/* stats */}
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E7EB] rounded-2xl overflow-hidden border border-[#E5E7EB]">
              {STATS.map((s, i) => (
                <div key={s.label} className="bg-white p-7 text-center">
                  <div className="text-4xl lg:text-5xl font-semibold text-[#101828] tracking-tight">
                    <AnimatedCounter value={s.value} />{s.suffix}
                  </div>
                  <div className="mt-2 text-sm text-[#667085]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ═══ 3 · WHAT WE DO ══════════════════════════════════════════════ */}
        <section className="bg-[#F7F8FA] section-spacing">
          <div className="mongo-container">
            <SectionHeading
              eyebrow="What we do"
              title="Technology solutions. Real-world impact."
              subtitle="A full-stack AI and software capability under one roof — from intelligent agents to enterprise platforms."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHAT_WE_DO.map((s, i) => {
                const Icon = s.icon
                return (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: (i % 4) * 0.06, duration: 0.45 }}
                    className="feature-card flex flex-col"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EFF4FF] to-[#EDE4FF] text-[#2563EB] flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-[16px] font-semibold text-[#101828] leading-snug">{s.title}</h3>
                    <p className="mt-2 text-sm text-[#667085] leading-relaxed flex-1">{s.desc}</p>
                    <ul className="mt-4 space-y-1.5">
                      {s.capabilities.map((c) => (
                        <li key={c} className="text-[12.5px] text-[#475467] flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#2563EB]" /> {c}
                        </li>
                      ))}
                    </ul>
                    <Link href={s.href} className="mt-5 btn-link self-start">
                      Explore service <ArrowRight size={13} />
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ═══ 4 · AI & AUTOMATION SHOWCASE ════════════════════════════════ */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <SectionHeading
              eyebrow="AI & Automation"
              title="Make intelligence your competitive advantage."
              subtitle="Production-ready AI systems — agents, conversational AI and workflow automation that work across your stack."
            />
            <AIShowcase />
          </div>
        </AnimatedSection>

        {/* ═══ 5 · FEATURED PROJECTS ═══════════════════════════════════════ */}
        <section className="bg-[#F7F8FA] section-spacing">
          <div className="mongo-container">
            <SectionHeading
              eyebrow="Selected work"
              title="Built with purpose. Designed to scale."
              subtitle="A look at platforms we've shipped across healthcare, fintech, education and commerce."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURED_PROJECTS.map((p, i) => (
                <motion.article
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 3) * 0.08, duration: 0.45 }}
                  className="mongo-card-feature overflow-hidden group"
                >
                  {/* visual header */}
                  <div className="relative h-44 bg-gradient-to-br from-[#101828] to-[#1E3A8A] overflow-hidden">
                    <div className="absolute inset-0 grid-backdrop opacity-40" aria-hidden />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-semibold text-white/90 tracking-tight px-6 text-center">
                        {p.title}
                      </span>
                    </div>
                    <span className="absolute top-3 left-3 badge-popular">{p.industry}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[15px] font-semibold text-[#101828]">{p.title}</h3>
                    <p className="mt-2 text-sm text-[#667085] leading-relaxed line-clamp-3">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 4).map((t) => (
                        <span key={t} className="px-2 py-1 rounded-md bg-[#F1F3F5] text-[11px] font-medium text-[#475467]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link href="/portfolio" className="mt-5 btn-link inline-flex">
                      View Project <ArrowRight size={13} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link href="/portfolio" className="btn-secondary">
                Explore All Projects <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ 6 · INDUSTRIES ══════════════════════════════════════════════ */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <SectionHeading
              eyebrow="Industries"
              title="Technology for every ambition."
              subtitle="Deep, domain-aware engineering across the sectors that move the economy."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ALL_INDUSTRIES.slice(0, 8).map((ind, i) => {
                const Icon = ind.icon
                return (
                  <motion.div
                    key={ind.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: (i % 4) * 0.05, duration: 0.4 }}
                    className="mongo-card p-6 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center mb-4 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-[15px] font-semibold text-[#101828]">{ind.title}</h3>
                    <p className="mt-2 text-[13px] text-[#667085] leading-relaxed line-clamp-4">{ind.desc}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ═══ 7 · WHY NEXGENAITECH (asymmetric) ═══════════════════════════ */}
        <section className="bg-[#F7F8FA] section-spacing">
          <div className="mongo-container">
            <div className="asym-grid items-start">
              {/* left big column */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                  Why NexGenAiTech
                </span>
                <h2
                  className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] text-[#101828]"
                  style={{ letterSpacing: '-0.025em' }}
                >
                  More than development. A technology partnership.
                </h2>
                <p className="mt-6 text-lg text-[#667085] leading-relaxed max-w-xl">
                  We are not a body-shop of junior developers. We are a focused team of senior
                  engineers, AI specialists and designers who treat your product as our own —
                  from first commit to long after launch.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/about" className="btn-primary">
                    Meet the team <ArrowRight size={15} />
                  </Link>
                  <Link href="/contact" className="btn-secondary">
                    Start a conversation
                  </Link>
                </div>
              </div>

              {/* right grid of reasons */}
              <div className="grid gap-4">
                {WHY_NEXGEN.map((w, i) => {
                  const Icon = w.icon
                  return (
                    <motion.div
                      key={w.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className="bg-white border border-[#E5E7EB] rounded-2xl p-5 flex gap-4"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white flex items-center justify-center flex-shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h4 className="text-[14px] font-semibold text-[#101828]">{w.title}</h4>
                        <p className="mt-1 text-[13px] text-[#667085] leading-relaxed">{w.desc}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 8 · TECHNOLOGY STACK ════════════════════════════════════════ */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <SectionHeading
              eyebrow="Technology stack"
              title="Built with modern technology."
              subtitle="A focused, proven stack — chosen for performance, scalability and long-term maintainability."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {TECH_STACK.map((group, i) => {
                const Icon = group.icon
                return (
                  <motion.div
                    key={group.group}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className="mongo-card p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center">
                        <Icon size={17} />
                      </div>
                      <h3 className="text-[13px] font-semibold text-[#101828] uppercase tracking-wide">{group.group}</h3>
                    </div>
                    <ul className="space-y-2">
                      {group.items.map((t) => (
                        <li key={t} className="text-sm font-medium text-[#475467] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED]" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ═══ 9 · DEVELOPMENT PROCESS ═════════════════════════════════════ */}
        <section className="bg-[#F7F8FA] section-spacing">
          <div className="mongo-container">
            <SectionHeading
              eyebrow="Process"
              title="From idea to impact."
              subtitle="A transparent, six-stage process that de-risks delivery and keeps you in control."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((step, i) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: (i % 3) * 0.08, duration: 0.45 }}
                    className="relative bg-white border border-[#E5E7EB] rounded-2xl p-6 overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl font-semibold text-gradient tracking-tight">{step.num}</span>
                      <div className="w-10 h-10 rounded-xl bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center">
                        <Icon size={18} />
                      </div>
                    </div>
                    <h3 className="text-[16px] font-semibold text-[#101828]">{step.title}</h3>
                    <p className="mt-2 text-[13.5px] text-[#667085] leading-relaxed line-clamp-4">{step.desc}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ═══ 10 · TESTIMONIALS ═══════════════════════════════════════════ */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <SectionHeading
              eyebrow="Testimonials"
              title="Trusted experiences. Meaningful results."
              subtitle="Verified feedback from the teams we've partnered with."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.slice(0, 6).map((t, i) => (
                <motion.figure
                  key={t.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 3) * 0.08, duration: 0.45 }}
                  className="mongo-card-feature p-6 flex flex-col"
                >
                  <Quote size={28} className="text-[#DBE7FF] mb-3" />
                  <blockquote className="text-[14px] text-[#344054] leading-relaxed flex-1">
                    &ldquo;{t.content}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 pt-5 border-t border-[#E5E7EB] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white flex items-center justify-center font-semibold text-sm">
                      {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[#101828]">{t.name}</div>
                      <div className="text-[12px] text-[#667085]">{t.role}</div>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, k) => (
                        <Star key={k} size={13} className="fill-[#2563EB] text-[#2563EB]" />
                      ))}
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ═══ 11 · FOUNDER ════════════════════════════════════════════════ */}
        <section className="bg-[#F7F8FA] section-spacing">
          <div className="mongo-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="relative rounded-[24px] overflow-hidden aspect-[4/5] max-w-md mx-auto">
                  <Image
                    src={FOUNDER.avatar}
                    alt={`${FOUNDER.name} — ${FOUNDER.designation}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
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
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                  Founder
                </span>
                <h2
                  className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] text-[#101828]"
                  style={{ letterSpacing: '-0.025em' }}
                >
                  {FOUNDER.headline}
                </h2>
                <p className="mt-6 text-[15px] text-[#475467] leading-relaxed">{FOUNDER.bio}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <MessageCircle size={15} /> Connect on WhatsApp
                  </a>
                  <a href={`mailto:${SITE.email}`} className="btn-icon" aria-label="Email">
                    <Mail size={17} />
                  </a>
                  <a href="#" className="btn-icon" aria-label="LinkedIn">
                    <Linkedin size={17} />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ 12 · FAQ ════════════════════════════════════════════════════ */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container max-w-3xl">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions, answered."
              subtitle="Everything you need to know before starting a project with us."
            />
            <FaqAccordion />
          </div>
        </AnimatedSection>

        {/* ═══ 13 · FINAL CTA ══════════════════════════════════════════════ */}
        <section className="section-spacing">
          <div className="mongo-container">
            <div className="cta-banner-dark text-center">
              <span className="badge-popular mb-6">Let&apos;s build</span>
              <h2
                className="text-3xl sm:text-4xl lg:text-[3rem] font-semibold leading-[1.1] text-white"
                style={{ letterSpacing: '-0.025em' }}
              >
                Have an idea? Let&apos;s make it real.
              </h2>
              <p className="mt-5 text-lg text-[#C3CCDA] max-w-2xl mx-auto leading-relaxed">
                Whether you&apos;re building a new digital product or transforming an existing
                business, we&apos;re ready to help you move forward.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn-on-dark">
                  Start a Project <ArrowRight size={15} />
                </Link>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary-on-dark">
                  <MessageCircle size={15} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  )
}

/* ─── Inline FAQ accordion (accessible, reduced-motion safe) ─────────── */

function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
      {HOME_FAQ.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 py-5 text-left focus-ring"
              aria-expanded={isOpen}
            >
              <span className="text-[15px] font-semibold text-[#101828]">{item.q}</span>
              <ChevronDown
                size={18}
                className={`flex-shrink-0 text-[#667085] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#2563EB]' : ''
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-8 text-[14.5px] text-[#667085] leading-relaxed">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
