'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight, Clock, ChevronRight,
  Share2, Facebook, Twitter, Linkedin, Link2, Check,
  User,
} from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import ScrollProgress from '@/components/layout/ScrollProgress'
import AnimatedSection from '@/components/layout/AnimatedSection'
import { type BlogPost } from '@/lib/blog-data'
import { fadeUp } from '@/lib/constants'

// ─── Types ──────────────────────────────────────────────────────────

interface BlogPostClientProps {
  post: BlogPost
  relatedPosts: BlogPost[]
}

// ─── Component ──────────────────────────────────────────────────────

export default function BlogPostClient({ post, relatedPosts }: BlogPostClientProps) {
  const [copied, setCopied] = useState(false)
  const [activeHeading, setActiveHeading] = useState('')

  // Compute share URLs from post data (client-safe since post is a prop)
  const shareUrl = useMemo(() => encodeURIComponent(typeof window !== 'undefined' ? window.location.href : ''), [post.slug])
  const shareText = useMemo(() => encodeURIComponent(post.title), [post.title])

  // Extract headings from HTML content for table of contents
  const headings = useMemo(() => {
    const matches = post.content.match(/<h2[^>]*>(.*?)<\/h2>/g) || []
    return matches.map((match, index) => {
      const text = match.replace(/<[^>]+>/g, '')
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      return { text, id, level: 2 }
    })
  }, [post.content])

  // Process HTML content — inject IDs into headings
  const processedContent = useMemo(() => {
    let html = post.content
    headings.forEach(({ text, id }) => {
      const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const regex = new RegExp(`<h2[^>]*>${escaped}</h2>`, 'g')
      html = html.replace(regex, `<h2 id="${id}">${text}</h2>`)
    })
    return html
  }, [post.content, headings])

  // Track active heading on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = headings.map((h) => document.getElementById(h.id))
      let current = headings[0]?.id || ''

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 120) {
            current = headings[i].id
            break
          }
        }
      }

      setActiveHeading(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [headings])

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
    }
  }

  // Only render share links when client-side URL is available
  const canShare = shareUrl.length > 0



  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main className="flex-1">

        {/* ── Hero Image ────────────────────────────────────────── */}
        <section className="relative">
          <div className={`bg-gradient-to-br ${post.coverGradient} h-64 sm:h-80 md:h-96 relative`}>
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 1200 400" fill="none">
                <circle cx="100" cy="100" r="150" fill="white" />
                <circle cx="900" cy="300" r="120" fill="white" />
                <circle cx="600" cy="50" r="80" fill="white" />
                <circle cx="1100" cy="100" r="60" fill="white" />
              </svg>
            </div>
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-deep/80 to-transparent" />
          </div>
        </section>

        {/* ── Post Header + Content + Sidebar ────────────────────── */}
        <section className="section-spacing-sm">
          <div className="mongo-container">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-10">

                {/* ── Main Content Area ─────────────────────────── */}
                <article className="flex-1 min-w-0">
                  {/* Post Meta */}
                  <div className="mb-6">
                    <Link href="/blog" className="inline-block mb-4">
                      <span className="badge-green-soft text-xs">{post.category}</span>
                    </Link>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-ink mb-6" style={{ letterSpacing: '-0.5px' }}>
                      {post.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-brand-green-soft flex items-center justify-center">
                          <User size={16} className="text-brand-green-dark" />
                        </div>
                        <span className="font-medium text-ink">{post.author}</span>
                      </div>
                      <span className="text-stone">|</span>
                      <span>{formatDate(post.date)}</span>
                      <span className="text-stone">|</span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {post.readTime} min read
                      </span>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div
                    className="blog-content"
                    dangerouslySetInnerHTML={{ __html: processedContent }}
                  />

                  {/* ── Tags ─────────────────────────────────────── */}
                  <div className="mt-10 pt-8 border-t border-hairline">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-slate bg-surface px-3 py-1.5 rounded-full border border-hairline"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ── Social Sharing ──────────────────────────── */}
                  <div className="mt-8 pt-8 border-t border-hairline">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <h3 className="text-heading-5 font-medium text-ink">Share this article</h3>
                      <div className="flex items-center gap-2">
                        {canShare && (
                          <>
                            <a
                              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-icon w-10 h-10"
                              aria-label="Share on Facebook"
                            >
                              <Facebook size={18} />
                            </a>
                            <a
                              href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-icon w-10 h-10"
                              aria-label="Share on Twitter"
                            >
                              <Twitter size={18} />
                            </a>
                            <a
                              href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-icon w-10 h-10"
                              aria-label="Share on LinkedIn"
                            >
                              <Linkedin size={18} />
                            </a>
                          </>
                        )}
                        <button
                          onClick={handleCopyLink}
                          className="btn-icon w-10 h-10"
                          aria-label="Copy link"
                        >
                          {copied ? <Check size={18} className="text-brand-green-dark" /> : <Link2 size={18} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* ── CTA ──────────────────────────────── */}
                  <motion.div
                    className="cta-banner-dark text-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                  >
                    <h2 className="text-heading-2 sm:text-heading-1 font-medium text-on-dark mb-4">
                      Ready to Build Something Great?
                    </h2>
                    <p className="text-subtitle text-on-dark-muted max-w-2xl mx-auto mb-10">
                      Let&apos;s discuss your project and explore how our AI-powered solutions can help you achieve your business goals. Get started today.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <Link href="/contact" className="btn-on-dark">
                        Start Your Project <ArrowRight size={16} />
                      </Link>
                      <Link href="/services" className="btn-secondary-on-dark">
                        View Our Work <ChevronRight size={16} />
                      </Link>
                    </div>
                  </motion.div>
                </article>

                {/* ── Sidebar ────────────────────────────────────── */}
                <aside className="w-full lg:w-72 flex-shrink-0">
                  <div className="lg:sticky lg:top-24">

                    {/* Table of Contents */}
                    {headings.length > 0 && (
                      <div className="mongo-card p-6 mb-6">
                        <h3 className="text-heading-5 font-medium text-ink mb-4">Table of Contents</h3>
                        <nav className="space-y-1">
                          {headings.map(({ text, id }) => (
                            <a
                              key={id}
                              href={`#${id}`}
                              className={`block text-sm py-1.5 pl-3 border-l-2 transition-colors duration-200 ${
                                activeHeading === id
                                  ? 'border-brand-green text-brand-green-dark font-medium'
                                  : 'border-hairline text-slate hover:text-ink hover:border-steel'
                              }`}
                            >
                              {text}
                            </a>
                          ))}
                        </nav>
                      </div>
                    )}

                    {/* Author Card */}
                    <div className="mongo-card p-6 mb-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-green-soft flex items-center justify-center flex-shrink-0">
                          <User size={24} className="text-brand-green-dark" />
                        </div>
                        <div>
                          <p className="text-body-sm-medium font-medium text-ink">{post.author}</p>
                          <p className="text-xs text-steel">NexGenAiTech</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate leading-relaxed">
                        Expert insights on technology, development, and digital transformation from the NexGenAiTech team.
                      </p>
                    </div>

                    {/* Quick Links */}
                    <div className="mongo-card p-6">
                      <h3 className="text-heading-5 font-medium text-ink mb-4">Quick Links</h3>
                      <div className="space-y-2.5">
                        <Link
                          href="/services"
                          className="flex items-center gap-2 text-sm text-slate hover:text-brand-green-dark transition-colors"
                        >
                          <ChevronRight size={14} className="text-brand-green" />
                          Our Services
                        </Link>
                        <Link
                          href="/contact"
                          className="flex items-center gap-2 text-sm text-slate hover:text-brand-green-dark transition-colors"
                        >
                          <ChevronRight size={14} className="text-brand-green" />
                          Contact Us
                        </Link>
                        <Link
                          href="/ai-chat"
                          className="flex items-center gap-2 text-sm text-slate hover:text-brand-green-dark transition-colors"
                        >
                          <ChevronRight size={14} className="text-brand-green" />
                          Chat with AI
                        </Link>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* ── Related Posts ─────────────────────────────────────── */}
        {relatedPosts.length > 0 && (
          <section className="bg-surface-soft section-spacing">
            <div className="mongo-container">
              <AnimatedSection>
                <motion.div className="text-center mb-12" variants={fadeUp}>
                  <div className="flex items-center gap-3 justify-center mb-5">
                    <div className="green-divider-sm" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-medium text-ink mb-4" style={{ letterSpacing: '-0.5px' }}>
                    Related Articles
                  </h2>
                  <p className="text-slate text-body-md max-w-2xl mx-auto">
                    Continue reading with these related articles from our blog.
                  </p>
                </motion.div>
              </AnimatedSection>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {relatedPosts.map((related, i) => (
                  <AnimatedSection key={related.slug}>
                    <motion.div variants={fadeUp} custom={i}>
                      <Link
                        href={`/blog/${related.slug}`}
                        className="mongo-card group flex flex-col h-full hover:shadow-elevation-1 transition-shadow duration-150 p-0 overflow-hidden"
                      >
                        {/* Cover */}
                        <div className={`bg-gradient-to-br ${related.coverGradient} h-40 relative overflow-hidden`}>
                          <div className="absolute inset-0 opacity-10">
                            <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                              <circle cx="50" cy="50" r="80" fill="white" />
                              <circle cx="350" cy="150" r="60" fill="white" />
                            </svg>
                          </div>
                          <div className="absolute top-3 left-3">
                            <span className="badge-green text-xs">{related.category}</span>
                          </div>
                        </div>
                        {/* Content */}
                        <div className="p-5 flex flex-col flex-1">
                          <p className="text-steel text-xs font-medium mb-2">
                            {formatDate(related.date)} &middot; {related.readTime} min read
                          </p>
                          <h3 className="text-heading-5 text-ink font-medium mb-2 leading-snug group-hover:text-brand-green-dark transition-colors duration-200">
                            {related.title}
                          </h3>
                          <p className="text-slate text-sm leading-relaxed line-clamp-2 flex-1">
                            {related.excerpt}
                          </p>
                          <div className="flex items-center gap-1.5 text-brand-green-dark text-sm font-semibold mt-3 group-hover:gap-2.5 transition-all duration-200">
                            Read More
                            <ArrowRight size={14} />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        )}

      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
