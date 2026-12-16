'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface Crumb { label: string; href?: string }

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  crumbs?: Crumb[]
  align?: 'center' | 'left'
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs = [],
  align = 'center',
}: PageHeroProps) {
  const centered = align === 'center'
  return (
    <section className="page-hero">
      <div className={`mongo-container ${centered ? 'text-center' : ''}`}>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-[13px] text-[#667085] mb-6 ${centered ? 'justify-center' : ''}`}>
            {crumbs.map((c, i) => (
              <span key={c.label} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={13} className="text-[#94A3B8]" />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-[#101828] transition-colors">{c.label}</Link>
                ) : (
                  <span className="text-[#101828] font-medium">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="badge-green-soft mb-5"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08] text-[#101828] tracking-tight"
          style={{ letterSpacing: '-0.025em' }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`mt-5 text-lg text-[#667085] leading-relaxed max-w-2xl ${centered ? 'mx-auto' : ''}`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
