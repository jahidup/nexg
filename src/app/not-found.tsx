'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Home, ArrowRight, Bot, Compass } from 'lucide-react'
import { LOGO_URL } from '@/lib/constants'

export default function NotFound() {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => router.push('/'), 10000)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-gradient-to-br from-[#101828] to-[#0B1220] text-white">
      {/* backdrop */}
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          background:
            'radial-gradient(50% 50% at 80% 15%, rgba(124,58,237,0.22), transparent 60%), radial-gradient(45% 45% at 10% 85%, rgba(37,99,235,0.20), transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(70% 60% at 50% 50%, #000, transparent 85%)',
        }}
      />

      <div className="relative max-w-xl text-center">
        <img src={LOGO_URL} alt="NexGenAiTech" className="w-12 h-12 object-contain mx-auto mb-8" />

        <h1
          className="text-7xl md:text-8xl font-semibold tracking-tight text-gradient leading-none"
          style={{ letterSpacing: '-0.04em' }}
        >
          404
        </h1>

        <h2 className="mt-6 text-2xl md:text-3xl font-semibold text-white">
          This page took a different path.
        </h2>
        <p className="mt-3 text-base text-[#C3CCDA] leading-relaxed max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist, may have moved, or the URL might be incorrect.
          Let&apos;s get you back on track.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-on-dark">
            <Home size={15} /> Back to Home
          </Link>
          <Link href="/services" className="btn-secondary-on-dark">
            Explore Services <ArrowRight size={15} />
          </Link>
          <Link href="/ai-chat" className="btn-secondary-on-dark">
            <Bot size={15} /> Ask AI Assistant
          </Link>
        </div>

        <div className="mt-10 inline-flex items-center gap-2 text-xs text-white/40">
          <Compass size={13} className="animate-spin-slow" style={{ animation: 'spin 6s linear infinite' }} />
          You&apos;ll be redirected to the homepage shortly…
        </div>
      </div>
    </main>
  )
}
