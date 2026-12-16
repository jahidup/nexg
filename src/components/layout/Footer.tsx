'use client'

import Link from 'next/link'
import {
  Linkedin, Facebook, Instagram, MessageCircle, Mail, Phone, MapPin, ArrowUpRight,
} from 'lucide-react'
import {
  LOGO_URL, WA_LINK, WA_NUMBER, SERVICES_DATA, SITE,
} from '@/lib/constants'

const serviceLinks = [
  { label: 'AI & Machine Learning', href: '/services/ai-development' },
  { label: 'Custom Software', href: '/services/custom-software-development' },
  { label: 'Web & App Development', href: '/services/full-stack-web-development' },
  { label: 'SaaS Product Development', href: '/services/saas-development' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
  { label: 'Mobile App Development', href: '/services/mobile-app-development' },
]

const industryLinks = [
  { label: 'Healthcare', href: '/solutions-for-healthcare' },
  { label: 'Fintech & Banking', href: '/industries' },
  { label: 'E-Commerce & Retail', href: '/solutions-for-ecommerce' },
  { label: 'Education & EdTech', href: '/solutions-for-schools' },
  { label: 'Logistics & Supply Chain', href: '/industries' },
  { label: 'Startups', href: '/solutions-for-startups' },
]

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Work', href: '/portfolio' },
  { label: 'Process', href: '/process' },
  { label: 'Insights', href: '/blog' },
  { label: 'Offers & Packages', href: '/offers' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="footer-region">
      <div className="green-divider" />

      <div className="mongo-container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-10 lg:gap-8 pt-16 pb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <img src={LOGO_URL} alt="NexGenAiTech" className="w-8 h-8 object-contain" />
              <span className="text-[15px] font-semibold tracking-tight text-white">
                NexGen<span className="text-[#7C3AED]">AiTech</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-sm text-[#C3CCDA]">
              NexGenAiTech is an AI-first software &amp; technology company. We build
              intelligent digital experiences, AI-powered solutions and scalable
              software that help ambitious businesses innovate faster.
            </p>
            <div className="flex gap-2.5">
              {[
                { icon: Linkedin, label: 'LinkedIn', href: '#' },
                { icon: Facebook, label: 'Facebook', href: '#' },
                { icon: Instagram, label: 'Instagram', href: '#' },
                { icon: MessageCircle, label: 'WhatsApp', href: WA_LINK },
              ].map(({ icon: Ic, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:border-white/30 hover:text-white"
                >
                  <Ic size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="footer-link inline-flex items-center gap-1.5 group">
                    {l.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-white mb-4">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="footer-link inline-flex items-center gap-1.5 group">
                    {l.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-white mb-4">Industries</h4>
            <ul className="space-y-2.5">
              {industryLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="footer-link inline-flex items-center gap-1.5 group">
                    {l.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact strip */}
        <div className="grid sm:grid-cols-3 gap-5 py-7 border-t border-white/10">
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 footer-link">
            <Mail size={18} className="text-[#7C3AED]" /> {SITE.email}
          </a>
          <a href={SITE.phoneHref} className="flex items-center gap-3 footer-link">
            <Phone size={18} className="text-[#7C3AED]" /> {SITE.phoneDisplay}
          </a>
          <div className="flex items-center gap-3 footer-link">
            <MapPin size={18} className="text-[#7C3AED] flex-shrink-0" /> {SITE.location}
          </div>
        </div>

        {/* Brand statement */}
        <div className="py-8 border-t border-white/10">
          <p className="text-center text-lg md:text-xl font-medium text-white/95 leading-snug tracking-tight">
            &ldquo;{SITE.brandStatement}&rdquo;
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8">
          <p className="text-xs text-[#94A3B8]">
            &copy; {new Date().getFullYear()} NexGenAiTech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-[#94A3B8] hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-[#94A3B8] hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

// keep import referenced for legacy consumers that may map SERVICES_DATA elsewhere
void SERVICES_DATA
void WA_NUMBER
