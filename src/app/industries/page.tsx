'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight } from 'lucide-react'
import SiteShell from '@/components/layout/SiteShell'
import PageHero from '@/components/layout/PageHero'
import AnimatedSection from '@/components/layout/AnimatedSection'
import SectionHeading from '@/components/layout/SectionHeading'
import CtaBand from '@/components/layout/CtaBand'
import { ALL_INDUSTRIES } from '@/lib/constants'

export default function IndustriesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Industries"
        title="Technology for every ambition."
        subtitle="Domain-aware engineering across the sectors that move the economy — with solutions tailored to each industry's real workflows and constraints."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
      />

      {/* Industries editorial grid */}
      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container">
          <div className="grid md:grid-cols-2 gap-6">
            {ALL_INDUSTRIES.map((ind, i) => {
              const Icon = ind.icon
              return (
                <motion.article
                  key={ind.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 2) * 0.08, duration: 0.45 }}
                  className="mongo-card-feature p-7 flex gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white flex items-center justify-center flex-shrink-0">
                    <Icon size={22} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[18px] font-semibold text-[#101828]">{ind.title}</h3>
                    <p className="mt-2 text-sm text-[#667085] leading-relaxed">{ind.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {ind.uses.slice(0, 4).map((u) => (
                        <span key={u} className="px-2.5 py-1 rounded-md bg-[#F1F3F5] text-[11.5px] font-medium text-[#475467]">
                          {u}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Solutions quick links */}
      <section className="bg-[#F7F8FA] section-spacing">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="Solutions"
            title="Purpose-built solutions by audience."
            subtitle="Pre-packaged engagements tuned to specific business stages and models."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { label: 'For Startups', href: '/solutions-for-startups', desc: 'MVPs that validate fast and scale clean.' },
              { label: 'For Healthcare', href: '/solutions-for-healthcare', desc: 'Telemedicine, EHR and patient platforms.' },
              { label: 'For E-Commerce', href: '/solutions-for-ecommerce', desc: 'AI storefronts, pricing and recommendations.' },
              { label: 'For Schools', href: '/solutions-for-schools', desc: 'LMS, admissions and student analytics.' },
              { label: 'For Coaching Centers', href: '/solutions-for-coaching-centers', desc: 'Admissions, fees and engagement tools.' },
              { label: 'For NGOs', href: '/solutions-for-ngos', desc: 'Donor, program and impact platforms.' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 3) * 0.06, duration: 0.4 }}
              >
                <Link href={s.href} className="mongo-card p-6 block h-full group">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[15px] font-semibold text-[#101828]">{s.label}</h3>
                    <ArrowRight size={16} className="text-[#94A3B8] group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="mt-2 text-[13px] text-[#667085] leading-relaxed">{s.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Building something industry-specific?"
        description="Tell us your sector and the problem you're solving — we'll map the right technology to it."
      />
    </SiteShell>
  )
}

void ChevronRight
