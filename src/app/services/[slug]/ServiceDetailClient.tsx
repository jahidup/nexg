'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import {
  Check, ChevronDown, ChevronRight, Send, MessageCircle,
  Bot, Clock, IndianRupee, ArrowRight,
  CheckCircle2, AlertCircle, Loader2,
} from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import ScrollProgress from '@/components/layout/ScrollProgress'
import AnimatedSection from '@/components/layout/AnimatedSection'
import {
  SERVICES_DATA, SERVICE_META, SERVICE_SLUGS, PROCESS_STEPS,
  WA_LINK, fadeUp,
} from '@/lib/constants'

// ─── Types ─────────────────────────────────────────────────────────────

interface ServiceData {
  icon: React.ComponentType<{ size?: number; className?: string }>
  title: string
  desc: string
  features: string[]
  tech: string[]
}

interface ServiceMeta {
  slug: string
  metaTitle: string
  metaDescription: string
  shortDesc: string
  benefits: string[]
  industries: string[]
  deliverables: string[]
  timeline: string
  faqs: { q: string; a: string }[]
}

// ─── FAQ Accordion Item ──────────────────────────────────────────────────

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="border border-hairline"
      style={{ borderRadius: '12px' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-surface"
        style={{ borderRadius: '12px' }}
        aria-expanded={open}
      >
        <span className="text-ink font-medium text-sm leading-relaxed">{q}</span>
        <ChevronDown
          size={20}
          className="text-steel flex-shrink-0 mt-0.5 transition-transform duration-300"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: open ? '500px' : '0px',
          opacity: open ? 1 : 0,
        }}
      >
        <div className="px-5 pb-5 pt-0">
          <div className="section-divider mb-4" />
          <p className="text-slate text-sm leading-relaxed">{a}</p>
        </div>
      </div>
    </motion.div>
  )
}

// ─── WhatsApp Message Builder ──────────────────────────────────────────

function buildWaMessage(serviceName: string) {
  return encodeURIComponent(
    `Hello NexGenAiTech Team,\n\nI am interested in ${serviceName}.\n\nPlease share:\n\u2022 Pricing\n\u2022 Timeline\n\u2022 Process\n\u2022 Portfolio\n\nMy Name:\nMy Business:\nMy Requirements:\n\nThank you.`
  )
}

// ─── Main Client Component ────────────────────────────────────────────────

interface Props {
  slug: string
}

export default function ServiceDetailClient({ slug }: Props) {
  // ── Lookup Data ─────────────────────────────────────────────────────
  const serviceMeta: ServiceMeta | null = SERVICE_META[slug] || null
  const serviceData: ServiceData | null = SERVICES_DATA.find(
    (s) => SERVICE_SLUGS[s.title] === slug
  ) || null

  // ── Form State ─────────────────────────────────────────────────────
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    budget: '',
    requirements: '',
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [formMessage, setFormMessage] = useState('')

  // ── 404 State ────────────────────────────────────────────────────────
  if (!serviceData || !serviceMeta) {
    return (
      <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-hidden">
        <ScrollProgress />
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="mongo-container text-center py-32">
            <div className="mongo-card max-w-lg mx-auto p-10">
              <div className="w-20 h-20 rounded-full bg-surface flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={40} className="text-steel" />
              </div>
              <h1 className="text-2xl font-medium text-ink mb-4">Service Not Found</h1>
              <p className="text-slate mb-8">
                The service you are looking for does not exist or has been moved. Please browse our available services below.
              </p>
              <Link href="/services" className="btn-primary">
                View All Services
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    )
  }

  const Icon = serviceData.icon
  const serviceName = serviceData.title
  const waMessage = buildWaMessage(serviceName)

  // ── Form Handler ─────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('loading')
    setFormMessage('')

    try {
      const res = await fetch('/api/service-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: serviceName,
          ...formData,
        }),
      })
      const data = await res.json()

      if (res.ok && data.success) {
        setFormStatus('success')
        setFormMessage(data.message || 'Your inquiry has been submitted successfully!')
        setFormData({ name: '', email: '', phone: '', businessType: '', budget: '', requirements: '' })
      } else {
        setFormStatus('error')
        setFormMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setFormStatus('error')
      setFormMessage('Network error. Please check your connection and try again.')
    }
  }

  // ── Render ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main className="flex-1">

        {/* ══════════════════════════════════════════════════════════════
            1. PAGE HERO
        ══════════════════════════════════════════════════════════════ */}
        <section className="page-hero">
          <div className="mongo-container text-center">
            <motion.span
              className="badge-green-soft mb-6 inline-flex"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Professional {serviceName.split(' ').slice(0, 2).join(' ')}
            </motion.span>
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-medium text-on-dark mb-6"
              style={{ letterSpacing: '-1px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {serviceName}
            </motion.h1>
            <motion.p
              className="text-on-dark-muted text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {serviceMeta.shortDesc}
            </motion.p>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            3. GREEN DIVIDER
        ══════════════════════════════════════════════════════════════ */}
        <div className="green-divider" />

        {/* ══════════════════════════════════════════════════════════════
            4. KEY BENEFITS
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-surface-soft section-spacing">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="text-center mb-12">
                <span className="badge-green-soft mb-4 inline-flex">Why Choose Us</span>
                <h2 className="text-3xl sm:text-4xl font-medium text-ink mb-4">
                  Key Benefits
                </h2>
                <p className="text-slate text-lg max-w-2xl mx-auto">
                  Discover how our {serviceName.split(' ').slice(0, 2).join(' ')} expertise can transform your business operations and drive measurable results.
                </p>
              </div>
            </AnimatedSection>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceMeta.benefits.map((benefit, i) => (
                <AnimatedSection key={benefit}>
                  <motion.div
                    className="mongo-card h-full"
                    variants={fadeUp}
                    custom={i}
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-green-soft flex items-center justify-center mb-4">
                      <CheckCircle2 size={20} className="text-brand-green-dark" />
                    </div>
                    <p className="text-slate text-sm leading-relaxed">{benefit}</p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            5. OVERVIEW SECTION (2-col: icon left, text right)
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-canvas section-spacing">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-start">
                {/* Left — Icon */}
                <div className="flex lg:flex-col items-center lg:items-start gap-6">
                  <div className="w-24 h-24 rounded-2xl bg-brand-green-soft flex items-center justify-center flex-shrink-0">
                    <Icon size={48} className="text-brand-green-dark" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-medium text-ink lg:mt-4 text-center lg:text-left">
                    Service Overview
                  </h2>
                </div>
                {/* Right — Full Description */}
                <div>
                  <p className="text-slate text-base leading-relaxed mb-6">
                    {serviceData.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {serviceData.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-full bg-surface border border-hairline text-xs text-slate font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {serviceData.features.slice(0, 4).map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-slate">
                        <Check size={14} className="text-brand-green" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            6. FEATURES GRID (8 features)
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-surface section-spacing">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="text-center mb-12">
                <span className="badge-green-soft mb-4 inline-flex">What We Offer</span>
                <h2 className="text-3xl sm:text-4xl font-medium text-ink mb-4">
                  Comprehensive Features
                </h2>
                <p className="text-slate text-lg max-w-2xl mx-auto">
                  Every project is built with a full suite of capabilities, designed to deliver excellence at every stage of development.
                </p>
              </div>
            </AnimatedSection>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {serviceData.features.map((feature, i) => (
                <AnimatedSection key={feature}>
                  <motion.div
                    className="mongo-card h-full"
                    variants={fadeUp}
                    custom={i}
                  >
                    <div className="flex items-start gap-3">
                      <Check size={18} className="text-brand-green-dark flex-shrink-0 mt-0.5" />
                      <span className="text-ink text-sm font-medium leading-relaxed">{feature}</span>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            7. INDUSTRIES SERVED (Pill Badges)
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-canvas section-spacing-sm">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-medium text-ink mb-3">
                  Industries We Serve
                </h2>
                <p className="text-slate text-base max-w-xl mx-auto">
                  We bring deep domain expertise across diverse sectors, delivering solutions tailored to industry-specific challenges.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {serviceMeta.industries.map((industry, i) => (
                  <motion.span
                    key={industry}
                    className="px-5 py-2.5 rounded-full bg-surface border border-hairline text-sm text-slate font-medium transition-colors hover:border-brand-green hover:text-brand-green-dark cursor-default"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    {industry}
                  </motion.span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            8. DELIVERABLES (Checklist in mongo-card)
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-surface section-spacing">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="text-center mb-12">
                <span className="badge-green-soft mb-4 inline-flex">What You Get</span>
                <h2 className="text-3xl sm:text-4xl font-medium text-ink mb-4">
                  Project Deliverables
                </h2>
                <p className="text-slate text-lg max-w-2xl mx-auto">
                  Every engagement includes comprehensive deliverables ensuring you have everything needed for a successful launch and ongoing management.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <div className="mongo-card max-w-3xl mx-auto">
                <div className="space-y-4">
                  {serviceMeta.deliverables.map((item, i) => (
                    <motion.div
                      key={item}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-brand-green-soft flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={14} className="text-brand-green-dark" />
                      </div>
                      <span className="text-ink text-sm leading-relaxed">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            9. DEVELOPMENT PROCESS (Timeline with PROCESS_STEPS)
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-canvas section-spacing">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="text-center mb-14">
                <span className="badge-green-soft mb-4 inline-flex">Our Approach</span>
                <h2 className="text-3xl sm:text-4xl font-medium text-ink mb-4">
                  Development Process
                </h2>
                <p className="text-slate text-lg max-w-2xl mx-auto">
                  A proven, structured methodology that ensures every project is delivered on time, within budget, and exceeds expectations.
                </p>
              </div>
            </AnimatedSection>

            {/* Timeline */}
            <div className="max-w-4xl mx-auto">
              {PROCESS_STEPS.map((step, i) => {
                const StepIcon = step.icon
                const isLast = i === PROCESS_STEPS.length - 1
                return (
                  <AnimatedSection key={step.num}>
                    <div className="flex gap-6 sm:gap-10">
                      {/* Left: Number & Line */}
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-14 h-14 rounded-full bg-brand-green flex items-center justify-center">
                          <span className="text-on-primary font-semibold text-lg">{step.num}</span>
                        </div>
                        {!isLast && (
                          <div className="w-0.5 flex-1 bg-hairline mt-3" />
                        )}
                      </div>

                      {/* Right: Content */}
                      <div className={isLast ? 'pb-0' : 'pb-12'}>
                        <div className="flex items-center gap-3 mb-3">
                          <StepIcon size={20} className="text-brand-green-dark" />
                          <h3 className="text-lg font-medium text-ink">{step.title}</h3>
                        </div>
                        <p className="text-slate text-sm leading-relaxed max-w-2xl">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                )
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            10. TIMELINE & PRICING INFO
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-surface section-spacing-sm">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Timeline Card */}
                <div className="mongo-card text-center">
                  <div className="w-14 h-14 rounded-full bg-brand-green-soft flex items-center justify-center mx-auto mb-4">
                    <Clock size={28} className="text-brand-green-dark" />
                  </div>
                  <h3 className="text-lg font-medium text-ink mb-2">Typical Timeline</h3>
                  <p className="text-brand-green-dark font-semibold text-xl">{serviceMeta.timeline}</p>
                  <p className="text-slate text-sm mt-2">
                    Depending on project scope and complexity
                  </p>
                </div>

                {/* Budget Card */}
                <div className="mongo-card text-center">
                  <div className="w-14 h-14 rounded-full bg-brand-green-soft flex items-center justify-center mx-auto mb-4">
                    <IndianRupee size={28} className="text-brand-green-dark" />
                  </div>
                  <h3 className="text-lg font-medium text-ink mb-2">Budget Range</h3>
                  <p className="text-brand-green-dark font-semibold text-xl">
                    Custom Quote
                  </p>
                  <p className="text-slate text-sm mt-2">
                    From affordable starter projects to enterprise-scale solutions. Get a personalized quote.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            11. FAQ ACCORDION
        ══════════════════════════════════════════════════════════════ */}
        <section className="bg-canvas section-spacing">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="text-center mb-12">
                <span className="badge-green-soft mb-4 inline-flex">Common Questions</span>
                <h2 className="text-3xl sm:text-4xl font-medium text-ink mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-slate text-lg max-w-2xl mx-auto">
                  Everything you need to know about our {serviceName.split(' ').slice(0, 2).join(' ')} services, process, pricing, and support.
                </p>
              </div>
            </AnimatedSection>
            <div className="max-w-3xl mx-auto space-y-3">
              {serviceMeta.faqs.map((faq, i) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            12. CONSULTATION FORM
        ══════════════════════════════════════════════════════════════ */}
        <section id="consultation-form" className="bg-surface section-spacing">
          <div className="mongo-container">
            <AnimatedSection>
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-10">
                  <span className="badge-green-soft mb-4 inline-flex">Get Started</span>
                  <h2 className="text-3xl sm:text-4xl font-medium text-ink mb-4">
                    Free Consultation
                  </h2>
                  <p className="text-slate text-lg">
                    Tell us about your project and get a free, no-obligation consultation from our expert team within 24 hours.
                  </p>
                </div>

                <div className="mongo-card">
                  {/* Success State */}
                  {formStatus === 'success' ? (
                    <div className="text-center py-10">
                      <div className="w-16 h-16 rounded-full bg-brand-green-soft flex items-center justify-center mx-auto mb-5">
                        <CheckCircle2 size={32} className="text-brand-green-dark" />
                      </div>
                      <h3 className="text-xl font-medium text-ink mb-3">Inquiry Submitted!</h3>
                      <p className="text-slate mb-6 max-w-md mx-auto">{formMessage}</p>
                      <button
                        onClick={() => setFormStatus('idle')}
                        className="btn-secondary"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          className="mongo-input"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@company.com"
                          className="mongo-input"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-ink mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="mongo-input"
                        />
                      </div>

                      {/* Business Type & Budget — 2-col */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="businessType" className="block text-sm font-medium text-ink mb-1.5">
                            Business Type
                          </label>
                          <select
                            id="businessType"
                            name="businessType"
                            value={formData.businessType}
                            onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                            className="mongo-input"
                          >
                            <option value="">Select type</option>
                            <option value="Startup">Startup</option>
                            <option value="SME">SME</option>
                            <option value="Enterprise">Enterprise</option>
                            <option value="Individual">Individual</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="budget" className="block text-sm font-medium text-ink mb-1.5">
                            Budget Range
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="mongo-input"
                          >
                            <option value="">Select budget</option>
                            <option value="Under ₹50K">Under ₹50K</option>
                            <option value="₹50K-₹1L">₹50K - ₹1L</option>
                            <option value="₹1L-₹5L">₹1L - ₹5L</option>
                            <option value="₹5L-₹20L">₹5L - ₹20L</option>
                            <option value="₹20L+">₹20L+</option>
                          </select>
                        </div>
                      </div>

                      {/* Requirements */}
                      <div>
                        <label htmlFor="requirements" className="block text-sm font-medium text-ink mb-1.5">
                          Project Requirements <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="requirements"
                          name="requirements"
                          required
                          rows={5}
                          value={formData.requirements}
                          onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                          placeholder="Describe your project, goals, and any specific requirements..."
                          className="mongo-textarea"
                        />
                      </div>

                      {/* Error Message */}
                      {formStatus === 'error' && (
                        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
                          <p className="text-sm text-red-700">{formMessage}</p>
                        </div>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={formStatus === 'loading'}
                        className="btn-primary w-full justify-center"
                      >
                        {formStatus === 'loading' ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Get Free Consultation
                            <Send size={16} />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            13. CTA SECTION — Matches homepage/contact dark CTA style
        ══════════════════════════════════════════════════════════════ */}
        <section className="section-spacing">
          <div className="mongo-container">
            <motion.div
              className="cta-banner-dark text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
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
