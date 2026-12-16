'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useCallback } from 'react'
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { LOGO_URL, NAV_LINKS, NAV_GROUPS } from '@/lib/constants'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  // Close mobile menu on route change
  useEffect(() => { setMobileMenuOpen(false) }, [pathname])

  const isActive = useCallback((href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }, [pathname])

  const groupLabels = NAV_GROUPS.map((g) => g.label)

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-[#E5E7EB]'
            : 'bg-transparent border-b border-transparent'
        }`}
        style={{ willChange: 'background-color' }}
      >
        <div className="mongo-container flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 focus-ring" aria-label="NexGenAiTech home">
            <img src={LOGO_URL} alt="NexGenAiTech logo" className="w-8 h-8 object-contain" />
            <span className="text-[15px] font-semibold tracking-tight text-[#101828]">
              NexGen<span className="text-[#2563EB]">AiTech</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isGroup = groupLabels.includes(link.label)
              const group = NAV_GROUPS.find((g) => g.label === link.label)

              if (isGroup && group) {
                return (
                  <div key={link.href} className="nav-group relative">
                    <Link
                      href={link.href}
                      className="nav-link inline-flex items-center gap-1"
                      data-active={isActive(link.href)}
                    >
                      {link.label}
                      <ChevronDown size={14} className="opacity-60" />
                    </Link>
                    <div className="nav-dropdown" role="menu">
                      <div className="grid gap-0.5">
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="nav-dropdown-item focus-ring"
                            role="menuitem"
                          >
                            <span className="nav-dropdown-item-title">{item.label}</span>
                            <span className="nav-dropdown-item-desc">{item.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  data-active={isActive(link.href)}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/contact" className="btn-primary focus-ring">
              Let&apos;s Talk <ArrowRight size={15} />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 -mr-2 text-[#101828] focus-ring"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile backdrop */}
      <div
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'active' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav"
            className="fixed top-0 right-0 h-full w-[88%] max-w-sm bg-white z-50 border-l border-[#E5E7EB] flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28 }}
            aria-label="Mobile"
          >
            <div className="green-divider" />
            <div className="flex items-center justify-between px-5 h-16 border-b border-[#E5E7EB]">
              <span className="text-sm font-semibold text-[#101828]">Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 -mr-2 text-[#101828] focus-ring"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              {NAV_LINKS.map((link) => {
                const group = NAV_GROUPS.find((g) => g.label === link.label)
                return (
                  <div key={link.href} className="mb-1">
                    <Link
                      href={link.href}
                      className={`block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                        isActive(link.href)
                          ? 'bg-[#EFF4FF] text-[#2563EB]'
                          : 'text-[#101828] hover:bg-[#F7F8FA]'
                      }`}
                    >
                      {link.label}
                    </Link>
                    {group && (
                      <div className="ml-4 mt-1 mb-2 border-l border-[#E5E7EB] pl-3">
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-3 py-2 rounded-lg text-[13px] text-[#667085] hover:text-[#101828] hover:bg-[#F7F8FA] transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="p-5 border-t border-[#E5E7EB]">
              <Link href="/contact" className="btn-primary w-full">
                Let&apos;s Talk <ArrowRight size={15} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
