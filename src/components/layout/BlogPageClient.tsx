'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight, Search, Clock, ChevronRight,
} from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import ScrollProgress from '@/components/layout/ScrollProgress'
import AnimatedSection from '@/components/layout/AnimatedSection'
import { BLOG_POSTS, BLOG_CATEGORIES, type BlogPost, type BlogCategory } from '@/lib/blog-data'
import { fadeUp } from '@/lib/constants'

const POSTS_PER_PAGE = 6

export default function BlogPageClient() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE)

  // Filter posts based on category and search
  const filteredPosts = useMemo(() => {
    let posts = activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCategory)

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
    }

    return posts
  }, [activeCategory, searchQuery])

  const visiblePosts = filteredPosts.slice(0, visibleCount)
  const hasMore = visibleCount < filteredPosts.length

  // Reset visible count when filters change
  const handleCategoryChange = (cat: BlogCategory) => {
    setActiveCategory(cat)
    setVisibleCount(POSTS_PER_PAGE)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setVisibleCount(POSTS_PER_PAGE)
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main className="flex-1">

        {/* ── Hero Section ─────────────────────────────────────────── */}
        <section className="page-hero-sm">
          <div className="mongo-container text-center">
            <motion.span
              className="badge-green-soft mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Insights & Resources
            </motion.span>
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-medium text-on-dark mb-6"
              style={{ letterSpacing: '-1px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Our Blog
            </motion.h1>
            <motion.p
              className="text-on-dark-muted text-lg md:text-xl max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Technology insights, development guides, and industry news to help you build better products and grow your business.
            </motion.p>

            {/* ── Search Bar ────────────────────────────────────── */}
            <motion.div
              className="max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-steel" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="search-pill-large pl-12 pr-4 text-ink"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Green Divider ───────────────────────────────────────── */}
        <div className="green-divider" />

        {/* ── Category Filter + Blog Grid ─────────────────────────── */}
        <section className="bg-surface-soft section-spacing">
          <div className="mongo-container">

            {/* ── Category Pills ─────────────────────────────────── */}
            <AnimatedSection>
              <motion.div
                className="flex flex-wrap justify-center gap-2 mb-12"
                variants={fadeUp}
              >
                {BLOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={
                      activeCategory === cat
                        ? 'pill-tab-active'
                        : 'pill-tab'
                    }
                  >
                    {cat}
                  </button>
                ))}
              </motion.div>
            </AnimatedSection>

            {/* ── Results Count ─────────────────────────────────── */}
            {searchQuery && (
              <p className="text-slate text-body-sm mb-8">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
                {activeCategory !== 'All' && ` in "${activeCategory}"`}
              </p>
            )}

            {/* ── Blog Cards Grid ───────────────────────────────── */}
            {filteredPosts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-slate text-body-lg mb-4">No articles found matching your criteria.</p>
                <button
                  onClick={() => { handleCategoryChange('All'); handleSearchChange('') }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {visiblePosts.map((post, i) => (
                      <BlogCard key={post.slug} post={post} index={i} formatDate={formatDate} />
                    ))}
                  </AnimatePresence>
                </div>

                {/* ── Load More ────────────────────────────────── */}
                {hasMore && (
                  <div className="text-center mt-12">
                    <AnimatedSection>
                      <motion.button
                        onClick={() => setVisibleCount((prev) => prev + POSTS_PER_PAGE)}
                        className="btn-secondary"
                        variants={fadeUp}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Load More Articles
                        <ArrowRight size={16} />
                      </motion.button>
                    </AnimatedSection>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* ── CTA Banner ──────────────────────────────────────────── */}
        <section className="section-spacing">
          <div className="mongo-container">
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
          </div>
        </section>

      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}

// ─── Blog Card Component ──────────────────────────────────────────────

function BlogCard({
  post,
  index,
  formatDate,
}: {
  post: BlogPost
  index: number
  formatDate: (d: string) => string
}) {
  return (
    <AnimatedSection>
      <motion.div
        variants={fadeUp}
        custom={index}
        layout
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
      >
        <Link
          href={`/blog/${post.slug}`}
          className="mongo-card group flex flex-col h-full hover:shadow-elevation-1 transition-shadow duration-150 p-0 overflow-hidden"
        >
          {/* ── Cover Image (Gradient Placeholder) ──────────── */}
          <div className={`bg-gradient-to-br ${post.coverGradient} h-48 sm:h-52 relative overflow-hidden`}>
            {/* Decorative pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                <circle cx="50" cy="50" r="80" fill="white" />
                <circle cx="350" cy="150" r="60" fill="white" />
                <circle cx="200" cy="20" r="40" fill="white" />
              </svg>
            </div>
            {/* Category badge */}
            <div className="absolute top-4 left-4">
              <span className="badge-green text-xs">{post.category}</span>
            </div>
            {/* Read time */}
            <div className="absolute top-4 right-4">
              <span className="inline-flex items-center gap-1 bg-black/30 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                <Clock size={12} />
                {post.readTime} min read
              </span>
            </div>
          </div>

          {/* ── Card Content ──────────────────────────────────── */}
          <div className="p-6 flex flex-col flex-1">
            {/* Date */}
            <p className="text-steel text-xs font-medium mb-3 uppercase tracking-wider">
              {formatDate(post.date)}
            </p>

            {/* Title */}
            <h3 className="text-heading-4 text-ink font-medium mb-3 leading-snug group-hover:text-brand-green-dark transition-colors duration-200">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-slate text-body-sm leading-relaxed mb-5 line-clamp-3 flex-1">
              {post.excerpt}
            </p>

            {/* Read More */}
            <div className="flex items-center gap-1.5 text-brand-green-dark text-body-sm-medium font-semibold group-hover:gap-2.5 transition-all duration-200">
              Read More
              <ArrowRight size={16} />
            </div>
          </div>
        </Link>
      </motion.div>
    </AnimatedSection>
  )
}
