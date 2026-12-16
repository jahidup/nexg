'use client'

import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { WA_LINK } from '@/lib/constants'

interface CtaBandProps {
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
}

export default function CtaBand({
  title = "Have an idea? Let's make it real.",
  description = "Whether you're building a new digital product or transforming an existing business, we're ready to help you move forward.",
  primaryLabel = 'Start a Project',
  primaryHref = '/contact',
}: CtaBandProps) {
  return (
    <section className="section-spacing">
      <div className="mongo-container">
        <div className="cta-banner-dark text-center">
          <span className="badge-popular mb-6">Let&apos;s build</span>
          <h2
            className="text-3xl sm:text-4xl lg:text-[3rem] font-semibold leading-[1.1] text-white"
            style={{ letterSpacing: '-0.025em' }}
          >
            {title}
          </h2>
          <p className="mt-5 text-lg text-[#C3CCDA] max-w-2xl mx-auto leading-relaxed">{description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={primaryHref} className="btn-on-dark">
              {primaryLabel} <ArrowRight size={15} />
            </Link>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary-on-dark">
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
