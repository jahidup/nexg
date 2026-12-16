'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Clock, Check, ArrowRight, MessageCircle } from 'lucide-react'
import SiteShell from '@/components/layout/SiteShell'
import PageHero from '@/components/layout/PageHero'
import AnimatedSection from '@/components/layout/AnimatedSection'
import SectionHeading from '@/components/layout/SectionHeading'
import CtaBand from '@/components/layout/CtaBand'
import { OFFER_PACKAGES, OFFER_BUNDLES, WA_LINK } from '@/lib/constants'

export default function OffersPage() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const target = new Date().getTime() + 7 * 24 * 60 * 60 * 1000
    const tick = () => {
      const now = new Date().getTime()
      const diff = Math.max(0, target - now)
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])

  const waLinkFor = (pkg: string) =>
    `${WA_LINK}?text=${encodeURIComponent(`Hi NexGenAiTech, I'm interested in the ${pkg}. Can you share more details?`)}`

  return (
    <SiteShell>
      <PageHero
        eyebrow="Offers & Packages"
        title="Premium builds, transparent pricing."
        subtitle="Starter-friendly packages and enterprise-grade engagements — each clearly scoped, with no hidden surprises."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Offers' }]}
      />

      {/* Countdown banner */}
      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container">
          <div className="rounded-2xl border border-[#DBE7FF] bg-gradient-to-br from-[#EFF4FF] to-[#EDE4FF] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#2563EB] mb-2">
                <Clock size={16} />
                <span className="text-xs font-semibold uppercase tracking-[0.1em]">Limited-time launch pricing</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#101828]">Offer ends soon — lock in today&apos;s rates.</h2>
            </div>
            <div className="flex gap-4">
              {[
                { v: countdown.days, l: 'Days' },
                { v: countdown.hours, l: 'Hours' },
                { v: countdown.minutes, l: 'Mins' },
                { v: countdown.seconds, l: 'Secs' },
              ].map((c) => (
                <div key={c.l} className="countdown-box min-w-[56px]">
                  <div className="countdown-value">{String(c.v).padStart(2, '0')}</div>
                  <div className="countdown-label">{c.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Packages */}
      <section className="section-spacing-sm">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="Packages"
            title="Choose your starting point."
            subtitle="Each package is a complete engagement — design, development, testing and launch included."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFER_PACKAGES.map((pkg, i) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 4) * 0.06, duration: 0.45 }}
                className={`relative flex flex-col p-6 ${pkg.featured ? 'mongo-card-featured' : 'mongo-card'}`}
              >
                {pkg.tag && (
                  <span className="absolute -top-3 left-6 badge-popular">{pkg.tag}</span>
                )}
                <h3 className="text-[17px] font-semibold text-[#101828]">{pkg.title}</h3>
                <p className="mt-2 text-[13px] text-[#667085] leading-relaxed min-h-[60px]">{pkg.description}</p>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-[#101828]">{pkg.discountedPrice}</span>
                  <span className="text-sm text-[#94A3B8] line-through">{pkg.originalPrice}</span>
                </div>

                <ul className="mt-5 space-y-2 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="text-[13px] text-[#475467] flex items-start gap-2">
                      <Check size={14} className="text-[#2563EB] flex-shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={waLinkFor(pkg.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 ${pkg.featured ? 'btn-primary' : 'btn-secondary'} w-full`}
                >
                  Get started <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundles */}
      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="Bundles"
            title="Combine capabilities, save more."
            subtitle="Curated bundles that pair services for a complete, end-to-end outcome."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {OFFER_BUNDLES.map((b, i) => {
              const Icon = b.icon
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="feature-card"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#101828]">{b.title}</h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">{b.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </AnimatedSection>

      <CtaBand
        title="Need a custom scope?"
        description="If none of these fit, we'll craft a tailored proposal around your exact requirements and budget."
        primaryLabel="Request a custom quote"
      />
    </SiteShell>
  )
}

void MessageCircle
void Link
