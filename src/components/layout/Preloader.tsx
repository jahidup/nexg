'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { LOGO_URL } from '@/lib/constants'

export default function Preloader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader flex flex-col items-center gap-6"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.img
            src={LOGO_URL}
            alt="NexGenAiTech"
            className="w-16 h-16 object-contain"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
          <motion.h1
            className="text-xl font-medium text-ink"
            style={{ letterSpacing: '-0.5px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            NexGenAiTech
          </motion.h1>
          {/* Green divider (80px wide) */}
          <motion.div
            className="green-divider-md"
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
