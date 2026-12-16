'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import SiteShell from '@/components/layout/SiteShell'
import PageHero from '@/components/layout/PageHero'
import AnimatedSection from '@/components/layout/AnimatedSection'
import SectionHeading from '@/components/layout/SectionHeading'
import CtaBand from '@/components/layout/CtaBand'
import ConsultationModal from '@/components/layout/ConsultationModal'
import { SERVICES_DATA, SERVICE_SLUGS, WHAT_WE_DO } from '@/lib/constants'

export default function ServicesPage() {
  const [consultOpen, setConsultOpen] = useState(false)
  const [activeService, setActiveService] = useState<string>('')

  const openConsult = (name: string) => {
    setActiveService(name)
    setConsultOpen(true)
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow="Our Services"
        title="Technology solutions. Real-world impact."
        subtitle="Full-stack AI, software and design capability — engineered to ship products that scale and businesses that grow."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />

      {/* Premium service cards grid — links to detail pages */}
      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((svc, i) => {
              const slug = SERVICE_SLUGS[svc.title] ?? ''
              const Icon = svc.icon
              return (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 3) * 0.07, duration: 0.45 }}
                  className="mongo-card-feature p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-semibold text-[#94A3B8]">0{i + 1}</span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#101828] leading-snug">{svc.title}</h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed line-clamp-3">{svc.desc}</p>
                  <ul className="mt-4 grid grid-cols-1 gap-1.5">
                    {svc.features.slice(0, 4).map((f) => (
                      <li key={f} className="text-[12.5px] text-[#475467] flex items-center gap-2">
                        <Check size={13} className="text-[#2563EB] flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {slug && (
                      <Link href={`/services/${slug}`} className="btn-link">
                        Explore service <ArrowRight size={13} />
                      </Link>
                    )}
                    <button onClick={() => openConsult(svc.title)} className="btn-link text-[#7C3AED]">
                      Request consultation
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Additional capability band — WhatsApp AI + CRM/ERP + Agents */}
      <section className="bg-[#F7F8FA] section-spacing">
        <div className="mongo-container">
          <SectionHeading
            eyebrow="Beyond the basics"
            title="Specialised AI &amp; platform capabilities."
            subtitle="Dedicated practices for automation, conversational AI and unified business platforms."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHAT_WE_DO.filter((s) =>
              ['AI Agents & Business Automation', 'WhatsApp AI Automation', 'CRM, ERP & Business Platforms', 'UI/UX & Product Design'].includes(s.title)
            ).map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="feature-card"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EFF4FF] text-[#2563EB] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#101828]">{s.title}</h3>
                  <p className="mt-2 text-[13px] text-[#667085] leading-relaxed">{s.desc}</p>
                  <Link href={s.href} className="mt-4 btn-link inline-flex">
                    Learn more <ArrowRight size={13} />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        description="Tell us about your goals and we'll recommend the right approach — no obligation, just clarity."
        primaryLabel="Book a consultation"
      />

      <ConsultationModal isOpen={consultOpen} onClose={() => setConsultOpen(false)} serviceName={activeService} />
    </SiteShell>
  )
}
