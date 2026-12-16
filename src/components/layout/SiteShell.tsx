'use client'

import ScrollProgress from '@/components/layout/ScrollProgress'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'

// Standard page chrome wrapper for consistency across all subpages.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828] overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
