'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Mail, Phone, MapPin, Send, MessageCircle, Linkedin, Facebook, Instagram, Check, AlertCircle,
} from 'lucide-react'
import SiteShell from '@/components/layout/SiteShell'
import PageHero from '@/components/layout/PageHero'
import AnimatedSection from '@/components/layout/AnimatedSection'
import { WA_NUMBER, WA_LINK, SITE } from '@/lib/constants'

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [formMessage, setFormMessage] = useState('')
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const handleBlur = (name: string) => setTouched((p) => ({ ...p, [name]: true }))

  const getInputClass = (name: string, required: boolean) => {
    const base = 'mongo-input'
    if (!touched[name]) return base
    return required ? `${base} border-[#2563EB]` : base
  }

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('loading')
    try {
      const form = e.currentTarget
      const data = {
        name: (form.elements.namedItem('name') as HTMLInputElement).value,
        email: (form.elements.namedItem('email') as HTMLInputElement).value,
        phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
        company: (form.elements.namedItem('company') as HTMLInputElement).value,
        message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        setFormStatus('success')
        setFormMessage(json.message || "Thanks! We'll be in touch within 24 hours.")
        form.reset()
        setTouched({})
      } else {
        setFormStatus('error')
        setFormMessage(json.error || 'Something went wrong.')
      }
    } catch {
      setFormStatus('error')
      setFormMessage('Network error. Please try again.')
    }
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow="Let's Connect"
        title="Get in touch."
        subtitle="Tell us about your idea, your timeline or the problem you're solving. We respond within 24 hours."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">

            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="mongo-card p-7 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-[#101828] mb-1">Send us a message</h2>
              <p className="text-sm text-[#667085] mb-6">Fields marked * are required.</p>

              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[#101828] text-sm font-medium mb-2">Name *</label>
                    <input name="name" type="text" required placeholder="Your name" className={getInputClass('name', true)} onBlur={() => handleBlur('name')} />
                  </div>
                  <div>
                    <label className="block text-[#101828] text-sm font-medium mb-2">Email *</label>
                    <input name="email" type="email" required placeholder="you@example.com" className={getInputClass('email', true)} onBlur={() => handleBlur('email')} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[#101828] text-sm font-medium mb-2">Phone</label>
                    <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" className="mongo-input" />
                  </div>
                  <div>
                    <label className="block text-[#101828] text-sm font-medium mb-2">Company</label>
                    <input name="company" type="text" placeholder="Company name" className="mongo-input" />
                  </div>
                </div>

                <div>
                  <label className="block text-[#101828] text-sm font-medium mb-2">Message *</label>
                  <textarea name="message" required placeholder="Tell us about your project, goals and timeline..." className="mongo-textarea" rows={5} />
                </div>

                <button type="submit" disabled={formStatus === 'loading'} className="btn-primary w-full sm:w-auto">
                  {formStatus === 'loading' ? 'Sending...' : <>Send message <Send size={15} /></>}
                </button>

                {formStatus === 'success' && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-[#EFF4FF] border border-[#DBE7FF] text-[#1D4ED8]">
                    <Check size={18} className="flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{formMessage}</p>
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
                    <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{formMessage}</p>
                  </div>
                )}
              </form>
            </motion.div>

            {/* Right: Contact info + WhatsApp CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-5"
            >
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl p-6 text-white bg-gradient-to-br from-[#101828] to-[#0B1220] relative overflow-hidden group"
              >
                <div className="absolute inset-0 opacity-60" style={{ background: 'radial-gradient(60% 60% at 80% 20%, rgba(124,58,237,0.3), transparent 60%)' }} aria-hidden />
                <div className="relative">
                  <MessageCircle size={26} className="text-[#9AA7FF] mb-3" />
                  <h3 className="text-lg font-semibold">Chat on WhatsApp</h3>
                  <p className="mt-1 text-sm text-white/70">Fastest way to reach us. Mon–Sat, response within hours.</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    +{WA_NUMBER} →
                  </span>
                </div>
              </a>

              <div className="mongo-card p-6 space-y-4">
                <h3 className="text-base font-semibold text-[#101828]">Contact details</h3>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-sm text-[#475467] hover:text-[#2563EB] transition-colors">
                  <Mail size={18} className="text-[#2563EB]" /> {SITE.email}
                </a>
                <a href={SITE.phoneHref} className="flex items-center gap-3 text-sm text-[#475467] hover:text-[#2563EB] transition-colors">
                  <Phone size={18} className="text-[#2563EB]" /> {SITE.phoneDisplay}
                </a>
                <div className="flex items-start gap-3 text-sm text-[#475467]">
                  <MapPin size={18} className="text-[#2563EB] flex-shrink-0 mt-0.5" /> {SITE.location}
                </div>
              </div>

              <div className="mongo-card p-6">
                <h3 className="text-base font-semibold text-[#101828] mb-3">Follow us</h3>
                <div className="flex gap-2.5">
                  {[{ icon: Linkedin, label: 'LinkedIn', href: '#' }, { icon: Facebook, label: 'Facebook', href: '#' }, { icon: Instagram, label: 'Instagram', href: '#' }].map(({ icon: Ic, label, href }) => (
                    <a key={label} href={href} aria-label={label} className="w-10 h-10 rounded-lg border border-[#E5E7EB] text-[#667085] flex items-center justify-center hover:bg-[#EFF4FF] hover:text-[#2563EB] hover:border-[#DBE7FF] transition-colors">
                      <Ic size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
    </SiteShell>
  )
}

void SITE
