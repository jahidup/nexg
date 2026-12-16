'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight, CheckCircle2, MessageCircle, Bot,
  ChevronRight, Home,
} from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import ScrollProgress from '@/components/layout/ScrollProgress'
import AnimatedSection from '@/components/layout/AnimatedSection'
import SectionHeading from '@/components/layout/SectionHeading'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { WA_LINK } from '@/lib/constants'
import { fadeUp } from '@/lib/constants'

// ─── Types ──────────────────────────────────────────────────────────────

export interface SeoPageData {
  hero: {
    badge: string
    title: string
    subtitle: string
  }
  overview: {
    title: string
    description: string
    stats: { value: string; label: string }[]
    benefits: string[]
  }
  features: {
    title: string
    description: string
    items: { icon: string; title: string; description: string }[]
  }
  technologies: {
    title: string
    description: string
    items: string[]
  }
  process: {
    title: string
    description: string
    steps: { step: number; title: string; description: string }[]
  }
  industries: {
    title: string
    description: string
    items: { icon: string; name: string; description: string }[]
  }
  whyChoose: {
    title: string
    description: string
    benefits: { icon: string; title: string; description: string }[]
  }
  faqs: {
    title: string
    items: { question: string; answer: string }[]
  }
  cta: {
    title: string
    subtitle: string
  }
  breadcrumbs?: { label: string; href: string }[]
}

// ─── Icon Map (string name → Lucide component) ──────────────────────────

import {
  Brain, Globe, Smartphone, Code, Palette, Server, Shield,
  HeartPulse, Landmark, ShoppingBag, GraduationCap,
  Truck, Building2, Factory, Share2,
  Search, PenTool, Hammer, TestTube2, Rocket, Wrench,
  Target, TrendingUp, Zap, Users, Star, Clock, Award,
  Eye, Lightbulb, BarChart3, Lock, Headphones,
  Database, Cpu, Cloud, Sparkles, Check, ArrowUpRight,
  CreditCard,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Brain, Globe, Smartphone, Code, Palette, Server, Shield,
  HeartPulse, Landmark, ShoppingBag, GraduationCap, Home,
  Truck, Building2, Factory, Share2,
  Search, PenTool, Hammer, TestTube2, Rocket, Wrench,
  Target, TrendingUp, Zap, Users, Star, Clock, Award,
  Eye, Lightbulb, BarChart3, Lock, Headphones,
  Database, Cpu, Cloud, Sparkles, Check, ArrowUpRight,
  CreditCard, Bot,
}

function getIcon(name: string): LucideIcon {
  return iconMap[name] || Zap
}

// ─── Component ────────────────────────────────────────────────────────────

export default function SeoPageClient({ data }: { data: SeoPageData }) {
  const { hero, overview, features, technologies, process, industries, whyChoose, faqs, cta } = data

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main className="flex-1">

        {/* ── 1. Hero Section (dark teal bg) ─────────────────────────────── */}
        <section className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28" style={{ background: '#001E2B' }}>
          <div className="mongo-container text-center relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6" style={{ background: 'rgba(0,237,100,0.12)', color: '#00ED64', border: '1px solid rgba(0,237,100,0.2)' }}>
                {hero.badge}
              </span>
            </motion.div>
            <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium mb-6 leading-tight" style={{ color: '#FFFFFF', letterSpacing: '-0.5px' }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              {hero.title}
            </motion.h1>
            <motion.p className="text-lg md:text-xl max-w-3xl mx-auto mb-10" style={{ color: '#A9C4D5', lineHeight: '1.7' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              {hero.subtitle}
            </motion.p>
            <motion.div className="flex flex-wrap items-center justify-center gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-colors" style={{ background: '#00ED64', color: '#001E2B' }}>
                Get Free Consultation <ArrowRight size={16} />
              </Link>
              <Link href="/ai-chat" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium border transition-colors" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF' }}>
                <Bot size={16} /> Chat With AI
              </Link>
              <a href={`${WA_LINK}?text=${encodeURIComponent(`Hi NexGenAiTech, I'm interested in your ${hero.badge} services. Please share details.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium border transition-colors" style={{ borderColor: '#00ED64', color: '#00ED64' }}>
                <MessageCircle size={16} /> WhatsApp Inquiry
              </a>
            </motion.div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #00ED64, transparent)' }} />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #00ED64, transparent)' }} />
        </section>

        {/* ── Green Divider ──────────────────────────────────────────────── */}
        <div className="green-divider" />

        {/* ── 2. Overview Section ─────────────────────────────────────────── */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: Text content */}
              <div>
                <SectionHeading title={overview.title} center={false} />
                <div className="text-slate leading-relaxed space-y-4" dangerouslySetInnerHTML={{ __html: overview.description }} />
              </div>
              {/* Right: Stats + Benefits */}
              <div>
                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {overview.stats.map((stat, i) => (
                    <div key={i} className="p-5 rounded-xl" style={{ background: '#F4F5F7', border: '1px solid #E7E9EB' }}>
                      <div className="text-2xl font-medium mb-1" style={{ color: '#00684A' }}>{stat.value}</div>
                      <div className="text-xs text-slate">{stat.label}</div>
                    </div>
                  ))}
                </div>
                {/* Benefits list */}
                <div className="space-y-3">
                  {overview.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#00ED64' }} />
                      <span className="text-sm text-slate leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ── 3. Key Features Section ─────────────────────────────────────── */}
        <AnimatedSection className="section-spacing" dark>
          <div className="mongo-container">
            <SectionHeading title={features.title} subtitle={features.description} center />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.items.map((item, i) => {
                const Icon = getIcon(item.icon)
                return (
                  <motion.div
                    key={i}
                    className="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg"
                    style={{ background: '#FFFFFF', borderColor: '#E7E9EB' }}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }}
                    custom={i}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: '#E6F9EF' }}>
                      <Icon size={22} style={{ color: '#00684A' }} />
                    </div>
                    <h3 className="text-lg font-medium text-ink mb-2">{item.title}</h3>
                    <p className="text-sm text-slate leading-relaxed">{item.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ── 4. Technologies Used Section ───────────────────────────────── */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container text-center">
            <SectionHeading title={technologies.title} subtitle={technologies.description} center />
            <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
              {technologies.items.map((tech, i) => (
                <motion.span
                  key={i}
                  className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 hover:shadow-md"
                  style={{ background: '#E6F9EF', color: '#00684A', borderColor: 'rgba(0,237,100,0.2)' }}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ── 5. Development Process Section ──────────────────────────────── */}
        <AnimatedSection className="section-spacing" dark>
          <div className="mongo-container">
            <SectionHeading title={process.title} subtitle={process.description} center />
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ background: 'rgba(0,237,100,0.2)' }} />
                <div className="space-y-8">
                  {process.steps.map((step, i) => (
                    <motion.div
                      key={i}
                      className="relative flex items-start gap-6"
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-40px' }}
                      custom={i}
                    >
                      {/* Step number circle */}
                      <div className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#00ED64', color: '#001E2B' }}>
                        <span className="text-sm font-bold">{step.step}</span>
                      </div>
                      {/* Content */}
                      <div className="pt-1">
                        <h3 className="text-lg font-medium text-ink mb-1">{step.title}</h3>
                        <p className="text-sm text-slate leading-relaxed">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ── 6. Industries We Serve Section ────────────────────────────────── */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <SectionHeading title={industries.title} subtitle={industries.description} center />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {industries.items.map((item, i) => {
                const Icon = getIcon(item.icon)
                return (
                  <motion.div
                    key={i}
                    className="p-5 rounded-xl border text-center transition-all duration-300 hover:shadow-md hover:border-brand-green-soft"
                    style={{ background: '#FFFFFF', borderColor: '#E7E9EB' }}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: '#E6F9EF' }}>
                      <Icon size={20} style={{ color: '#00684A' }} />
                    </div>
                    <h4 className="text-sm font-medium text-ink mb-1">{item.name}</h4>
                    <p className="text-xs text-slate leading-relaxed">{item.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ── 7. Why Choose NexGenAiTech Section ─────────────────────────── */}
        <AnimatedSection className="section-spacing" dark>
          <div className="mongo-container">
            <SectionHeading title={whyChoose.title} subtitle={whyChoose.description} center />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {whyChoose.benefits.map((item, i) => {
                const Icon = getIcon(item.icon)
                return (
                  <motion.div
                    key={i}
                    className="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg"
                    style={{ background: '#FFFFFF', borderColor: '#E7E9EB' }}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                  >
                    <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4" style={{ background: '#00ED64' }}>
                      <Icon size={18} style={{ color: '#001E2B' }} />
                    </div>
                    <h3 className="text-base font-medium text-ink mb-2">{item.title}</h3>
                    <p className="text-sm text-slate leading-relaxed">{item.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ── 8. FAQ Section ─────────────────────────────────────────────── */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <SectionHeading title={faqs.title} center />
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.items.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border border-hairline rounded-xl mb-3 px-5 overflow-hidden" style={{ borderRadius: '12px' }}>
                    <AccordionTrigger className="text-sm font-medium text-ink hover:no-underline py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-slate leading-relaxed pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </AnimatedSection>

        {/* ── 9. CTA Section ──────────────────────────────────────────── */}
        <section className="section-spacing">
          <div className="mongo-container">
            <motion.div className="cta-banner-dark text-center" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-heading-2 sm:text-heading-1 font-medium text-on-dark mb-4">
                Ready to Build Something Great?
              </h2>
              <p className="text-subtitle text-on-dark-muted max-w-2xl mx-auto mb-10">
                Let&apos;s discuss your project and explore how our AI-powered solutions can help you achieve your business goals. Get started today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn-on-dark">
                  Start Your Project <ArrowRight size={16} />
                </Link>
                <Link href="/services" className="btn-secondary-on-dark">
                  View Our Work <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
