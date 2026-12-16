'use client'

import { useState, useEffect, useCallback } from 'react'
import { ArrowUp, MessageCircle, Bot, X, Sparkles, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { WA_LINK } from '@/lib/constants'

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showOfferBtn, setShowOfferBtn] = useState(false)
  const [offerClosed, setOfferClosed] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('offer-closed') !== null
    }
    return false
  })

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
      // Close menu on scroll
      setMenuOpen(false)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (offerClosed) return
    const timer = setTimeout(() => setShowOfferBtn(true), 10000)
    return () => clearTimeout(timer)
  }, [offerClosed])

  const closeOffer = useCallback(() => {
    setOfferClosed(true)
    sessionStorage.setItem('offer-closed', 'true')
  }, [])

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  return (
    <>
      {/* ── Floating Offer Button (bottom-left) ────────────────────────────── */}
      <AnimatePresence>
        {showOfferBtn && !offerClosed && (
          <motion.div
            className="fixed bottom-6 left-6 z-[9998]"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.4 }}
          >
            {/* Close button */}
            <button
              onClick={closeOffer}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center z-10 transition-colors hover:opacity-80"
              style={{ background: '#00ED64', color: '#001E2B' }}
              aria-label="Close offer"
            >
              <X size={12} />
            </button>

            {/* Button with tooltip */}
            <div className="group relative">
              {/* Tooltip */}
              <div className="absolute left-full ml-3 bottom-0 w-64 bg-canvas border border-hairline p-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300" style={{ borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,30,43,0.12)' }}>
                <div className="text-sm font-medium text-ink mb-1">
                  Special Offer
                </div>
                <p className="text-sm font-normal text-slate mb-3">
                  Professional Website starting at just ₹2,999. Responsive, SEO optimized, mobile-friendly.
                </p>
                <a
                  href={`${WA_LINK}?text=Hi, I'm interested in the ₹2,999 Professional Website offer!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center text-xs"
                >
                  Claim on WhatsApp
                </a>
              </div>

              {/* Pill badge button */}
              <button className="flex items-center gap-2 px-5 py-3 rounded-full transition-all hover:bg-brand-green-pressed" style={{ background: '#00ED64', color: '#001E2B', fontWeight: 600, fontSize: '13px' }}>
                <Sparkles size={16} />
                <span>
                  ₹2999 Website
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Expandable Action Menu (bottom-right) ──────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">

        {/* Expanded action items */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="flex flex-col items-end gap-2.5"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              {/* Back to Top */}
              {showBackToTop && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                    closeMenu()
                  }}
                  className="fab-action-item"
                  aria-label="Back to top"
                >
                  <span className="fab-action-tooltip">Back to Top</span>
                  <div className="fab-action-icon">
                    <ArrowUp size={20} />
                  </div>
                </motion.button>
              )}

              {/* AI Assistant */}
              <motion.a
                href="/ai-chat"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                className="fab-action-item"
                aria-label="AI Assistant"
                onClick={closeMenu}
              >
                <span className="fab-action-tooltip">AI Assistant</span>
                <div className="fab-action-icon" style={{ background: '#00684A', color: '#00ED64', borderColor: '#00684A' }}>
                  <Bot size={20} />
                </div>
              </motion.a>

              {/* WhatsApp */}
              <motion.a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="fab-action-item"
                aria-label="Chat on WhatsApp"
                onClick={closeMenu}
              >
                <span className="fab-action-tooltip">WhatsApp Inquiry</span>
                <div className="fab-action-icon" style={{ background: '#25D366', color: '#FFFFFF', borderColor: '#25D366' }}>
                  <MessageCircle size={20} />
                </div>
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main FAB Toggle */}
        <motion.button
          onClick={toggleMenu}
          className="fab-main"
          animate={{ rotate: menuOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          aria-label={menuOpen ? 'Close actions' : 'Open actions'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <ChevronUp size={22} />}
        </motion.button>
      </div>
    </>
  )
}