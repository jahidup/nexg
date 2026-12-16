'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp } from '@/lib/constants'

interface AnimatedSectionProps {
  id?: string
  children: React.ReactNode
  className?: string
  dark?: boolean
}

export default function AnimatedSection({
  id,
  children,
  className = '',
  dark = false,
}: AnimatedSectionProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      className={`relative ${dark ? 'bg-surface' : 'bg-canvas'} ${className}`}
    >
      {children}
    </motion.section>
  )
}
