'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Loader2, CheckCircle2, AlertCircle, CalendarPlus } from 'lucide-react'

interface ConsultationModalProps {
  isOpen: boolean
  onClose: () => void
  serviceName: string
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  phone: string
  businessType: string
  budget: string
  requirements: string
}

const INITIAL_FORM: FormData = {
  name: '',
  email: '',
  phone: '',
  businessType: '',
  budget: '',
  requirements: '',
}

export default function ConsultationModal({ isOpen, onClose, serviceName }: ConsultationModalProps) {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM)
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')
  const [formMessage, setFormMessage] = useState('')

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData(INITIAL_FORM)
      setFormStatus('idle')
      setFormMessage('')
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const updateField = useCallback((field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('loading')
    setFormMessage('')

    try {
      const res = await fetch('/api/service-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          service: serviceName,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setFormStatus('success')
      setFormMessage(
        `Thank you, ${formData.name}! Your consultation request for ${serviceName} has been received. Our team will reach out within 24 hours.`
      )
    } catch (err) {
      setFormStatus('error')
      setFormMessage(err instanceof Error ? err.message : 'An unexpected error occurred.')
    }
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleBackdropClick}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl z-10"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-hairline px-6 py-4 rounded-t-2xl flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-green-soft flex items-center justify-center">
                  <CalendarPlus size={20} className="text-brand-green-dark" />
                </div>
                <div>
                  <h2 className="text-lg font-medium text-ink">Free Consultation</h2>
                  <p className="text-xs text-slate">{serviceName}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface transition-colors text-slate hover:text-ink"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {/* Success State */}
              {formStatus === 'success' ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-brand-green-soft flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={32} className="text-brand-green-dark" />
                  </div>
                  <h3 className="text-xl font-medium text-ink mb-3">Inquiry Submitted!</h3>
                  <p className="text-slate mb-6 text-sm leading-relaxed">{formMessage}</p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        setFormData(INITIAL_FORM)
                        setFormStatus('idle')
                        setFormMessage('')
                      }}
                      className="btn-secondary text-sm"
                    >
                      Submit Another
                    </button>
                    <button
                      onClick={onClose}
                      className="btn-primary text-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-sm text-slate mb-2">
                    Tell us about your project and get a free, no-obligation consultation within 24 hours.
                  </p>

                  {/* Name */}
                  <div>
                    <label htmlFor="modal-name" className="block text-sm font-medium text-ink mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="modal-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your full name"
                      className="mongo-input"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="modal-email" className="block text-sm font-medium text-ink mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="modal-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@company.com"
                      className="mongo-input"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="modal-phone" className="block text-sm font-medium text-ink mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="modal-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mongo-input"
                    />
                  </div>

                  {/* Business Type & Budget — 2-col */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-businessType" className="block text-sm font-medium text-ink mb-1.5">
                        Business Type
                      </label>
                      <select
                        id="modal-businessType"
                        name="businessType"
                        value={formData.businessType}
                        onChange={(e) => updateField('businessType', e.target.value)}
                        className="mongo-input"
                      >
                        <option value="">Select</option>
                        <option value="Startup">Startup</option>
                        <option value="SME">SME</option>
                        <option value="Enterprise">Enterprise</option>
                        <option value="Individual">Individual</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="modal-budget" className="block text-sm font-medium text-ink mb-1.5">
                        Budget Range
                      </label>
                      <select
                        id="modal-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={(e) => updateField('budget', e.target.value)}
                        className="mongo-input"
                      >
                        <option value="">Select</option>
                        <option value="Under ₹50K">Under ₹50K</option>
                        <option value="₹50K-₹1L">₹50K - ₹1L</option>
                        <option value="₹1L-₹5L">₹1L - ₹5L</option>
                        <option value="₹5L-₹20L">₹5L - ₹20L</option>
                        <option value="₹20L+">₹20L+</option>
                      </select>
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <label htmlFor="modal-requirements" className="block text-sm font-medium text-ink mb-1.5">
                      Project Requirements <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="modal-requirements"
                      name="requirements"
                      required
                      rows={4}
                      value={formData.requirements}
                      onChange={(e) => updateField('requirements', e.target.value)}
                      placeholder="Describe your project, goals, and any specific requirements..."
                      className="mongo-textarea"
                    />
                  </div>

                  {/* Error Message */}
                  {formStatus === 'error' && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                      <p className="text-sm text-red-700">{formMessage}</p>
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={formStatus === 'loading'}
                    className="btn-primary w-full justify-center"
                  >
                    {formStatus === 'loading' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Get Free Consultation
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}