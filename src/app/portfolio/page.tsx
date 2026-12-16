'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import SiteShell from '@/components/layout/SiteShell'
import PageHero from '@/components/layout/PageHero'
import AnimatedSection from '@/components/layout/AnimatedSection'
import CtaBand from '@/components/layout/CtaBand'
import { FEATURED_PROJECTS } from '@/lib/constants'

export default function PortfolioPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Portfolio"
        title="Built with purpose. Designed to scale."
        subtitle="A selection of platforms we've shipped across healthcare, fintech, education, commerce and logistics — each engineered for real-world use."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Portfolio' }]}
      />

      <AnimatedSection className="section-spacing-sm">
        <div className="mongo-container">
          <div className="grid md:grid-cols-2 gap-6">
            {FEATURED_PROJECTS.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 2) * 0.08, duration: 0.45 }}
                className="mongo-card-feature overflow-hidden group"
              >
                <div className="relative h-56 bg-gradient-to-br from-[#101828] to-[#1E3A8A] overflow-hidden">
                  <div className="absolute inset-0 grid-backdrop opacity-40" aria-hidden />
                  <div className="absolute inset-0 flex items-center justify-center px-6">
                    <span className="text-2xl font-semibold text-white/95 tracking-tight text-center">{p.title}</span>
                  </div>
                  <span className="absolute top-4 left-4 badge-popular">{p.industry}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-[18px] font-semibold text-[#101828]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">{p.description}</p>
                  <div className="mt-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#94A3B8] mb-2">Tech stack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded-md bg-[#F1F3F5] text-[12px] font-medium text-[#475467]">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    {p.url && p.url !== '#' && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-link">
                        View live <ExternalLink size={13} />
                      </a>
                    )}
                    <Link href="/contact" className="btn-link text-[#7C3AED]">
                      Start a similar project <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <CtaBand
        title="Your project could be next."
        description="Tell us what you're building and we'll show you how we'd approach it — from architecture to launch."
      />
    </SiteShell>
  )
}
