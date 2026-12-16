'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight, CheckCircle2, MessageCircle, Bot,
  ChevronRight, Home, Quote, TrendingUp,
} from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import ScrollProgress from '@/components/layout/ScrollProgress'
import AnimatedSection from '@/components/layout/AnimatedSection'
import SectionHeading from '@/components/layout/SectionHeading'
import { WA_LINK } from '@/lib/constants'
import { fadeUp } from '@/lib/constants'

// ─── Types ──────────────────────────────────────────────────────────────

export interface IndustryPageData {
  hero: {
    badge: string
    title: string
    subtitle: string
  }
  challenges: {
    title: string
    description: string
    items: { icon: string; title: string; description: string }[]
  }
  solutions: {
    title: string
    description: string
    items: { icon: string; title: string; description: string }[]
  }
  features: {
    title: string
    description: string
    items: { icon: string; title: string; description: string }[]
  }
  benefits: {
    title: string
    description: string
    items: { icon: string; title: string; description: string; metric?: string }[]
  }
  technologies: {
    title: string
    description: string
    items: string[]
  }
  caseStudy: {
    title: string
    client: string
    industry: string
    challenge: string
    solution: string
    results: string[]
  }
  cta: {
    title: string
    subtitle: string
  }
  breadcrumbs?: { label: string; href: string }[]
}

// ─── Icon Map ───────────────────────────────────────────────────────────

import {
  Brain, Globe, Smartphone, Code, Palette, Server, Shield,
  HeartPulse, Landmark, ShoppingBag, GraduationCap,
  Truck, Building2, Factory, Share2,
  Search, PenTool, Hammer, TestTube2, Rocket, Wrench,
  Target, TrendingUp as TrendingUpIcon, Zap, Users, Star, Clock, Award,
  Eye, Lightbulb, BarChart3, Lock, Headphones,
  Database, Cpu, Cloud, Sparkles, Check, ArrowUpRight,
  CreditCard,
  BookOpen, CalendarDays, FileText, UserCheck, Receipt, Monitor,
  ClipboardList, Video, Wallet, Presentation, Layout, Store,
  Stethoscope, Pill, Calendar, FileBarChart, HandHeart, Globe2,
  Megaphone, PieChart, Mail, PhoneCall, Settings,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Brain, Globe, Smartphone, Code, Palette, Server, Shield,
  HeartPulse, Landmark, ShoppingBag, GraduationCap, Home,
  Truck, Building2, Factory, Share2,
  Search, PenTool, Hammer, TestTube2, Rocket, Wrench,
  Target, TrendingUp: TrendingUpIcon, Zap, Users, Star, Clock, Award,
  Eye, Lightbulb, BarChart3, Lock, Headphones,
  Database, Cpu, Cloud, Sparkles, Check, ArrowUpRight,
  CreditCard, Bot,
  BookOpen, CalendarDays, FileText, UserCheck, Receipt, Monitor,
  ClipboardList, Video, Wallet, Presentation, Layout, Store,
  Stethoscope, Pill, Calendar, FileBarChart, HandHeart, Globe2,
  Megaphone, PieChart, Mail, PhoneCall, Settings, Quote,
}

function getIcon(name: string): LucideIcon {
  return iconMap[name] || Zap
}

// ─── Component ────────────────────────────────────────────────────────────

export default function IndustryPageClient({ data }: { data: IndustryPageData }) {
  const { hero, challenges, solutions, features, benefits, technologies, caseStudy, cta } = data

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
              <a href={`${WA_LINK}?text=${encodeURIComponent(`Hi NexGenAiTech, I'm interested in your ${hero.badge} solutions. Please share details.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium border transition-colors" style={{ borderColor: '#00ED64', color: '#00ED64' }}>
                <MessageCircle size={16} /> WhatsApp
              </a>
            </motion.div>
          </div>
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #00ED64, transparent)' }} />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #00ED64, transparent)' }} />
        </section>

        {/* ── Green Divider ──────────────────────────────────────────────── */}
        <div className="green-divider" />

        {/* ── 2. Challenges Section ──────────────────────────────────────── */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <SectionHeading title={challenges.title} center={false} />
                <p className="text-slate leading-relaxed">{challenges.description}</p>
              </div>
              <div className="space-y-4">
                {challenges.items.map((item, i) => {
                  const Icon = getIcon(item.icon)
                  return (
                    <motion.div
                      key={i}
                      className="flex items-start gap-4 p-4 rounded-xl border"
                      style={{ background: '#FFFFFF', borderColor: '#E7E9EB' }}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      custom={i}
                    >
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#FFF3F3' }}>
                        <Icon size={18} style={{ color: '#DC2626' }} />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-ink mb-1">{item.title}</h4>
                        <p className="text-xs text-slate leading-relaxed">{item.description}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ── 3. Our Solutions Section ───────────────────────────────────── */}
        <AnimatedSection className="section-spacing" dark>
          <div className="mongo-container">
            <SectionHeading title={solutions.title} subtitle={solutions.description} center />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {solutions.items.map((item, i) => {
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
                    <h3 className="text-base font-medium text-ink mb-2">{item.title}</h3>
                    <p className="text-sm text-slate leading-relaxed">{item.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ── 4. Key Features Section ────────────────────────────────────── */}
        <AnimatedSection className="section-spacing">
          <div className="mongo-container">
            <SectionHeading title={features.title} subtitle={features.description} center />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {features.items.map((item, i) => {
                const Icon = getIcon(item.icon)
                return (
                  <motion.div
                    key={i}
                    className="flex items-start gap-4 p-5 rounded-xl border"
                    style={{ background: '#FFFFFF', borderColor: '#E7E9EB' }}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#00ED64' }}>
                      <Icon size={18} style={{ color: '#001E2B' }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-ink mb-1">{item.title}</h3>
                      <p className="text-xs text-slate leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ── 5. Benefits Section ────────────────────────────────────────── */}
        <AnimatedSection className="section-spacing" dark>
          <div className="mongo-container">
            <SectionHeading title={benefits.title} subtitle={benefits.description} center />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {benefits.items.map((item, i) => {
                const Icon = getIcon(item.icon)
                return (
                  <motion.div
                    key={i}
                    className="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg relative overflow-hidden"
                    style={{ background: '#FFFFFF', borderColor: '#E7E9EB' }}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                  >
                    {item.metric && (
                      <div className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#E6F9EF', color: '#00684A' }}>
                        {item.metric}
                      </div>
                    )}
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

        {/* ── 6. Technologies Section ────────────────────────────────────── */}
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

        {/* ── 7. Case Study / Success Story Section ─────────────────────── */}
        <AnimatedSection className="section-spacing" dark>
          <div className="mongo-container">
            <SectionHeading title={caseStudy.title} center />
            <div className="max-w-4xl mx-auto">
              <div className="p-8 md:p-10 rounded-xl border" style={{ background: '#FFFFFF', borderColor: '#E7E9EB' }}>
                {/* Client info */}
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: '#E6F9EF' }}>
                    <Building2 size={28} style={{ color: '#00684A' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-ink">{caseStudy.client}</h3>
                    <p className="text-sm text-slate">{caseStudy.industry}</p>
                  </div>
                </div>

                {/* Challenge */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-ink mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#FFF3F3', color: '#DC2626' }}>!</span>
                    The Challenge
                  </h4>
                  <p className="text-sm text-slate leading-relaxed pl-8">{caseStudy.challenge}</p>
                </div>

                {/* Solution */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-ink mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#E6F9EF', color: '#00684A' }}>&#10003;</span>
                    Our Solution
                  </h4>
                  <p className="text-sm text-slate leading-relaxed pl-8">{caseStudy.solution}</p>
                </div>

                {/* Results */}
                <div>
                  <h4 className="text-sm font-medium text-ink mb-3 flex items-center gap-2">
                    <TrendingUp size={16} style={{ color: '#00684A' }} />
                    Results Achieved
                  </h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pl-8">
                    {caseStudy.results.map((result, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate">
                        <CheckCircle2 size={16} style={{ color: '#00ED64' }} />
                        <span>{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ── 8. CTA Section ──────────────────────────────────────────── */}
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