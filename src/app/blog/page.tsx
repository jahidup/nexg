import { Metadata } from 'next'
import BlogPageClient from '@/components/layout/BlogPageClient'
import { BLOG_POSTS } from '@/lib/blog-data'

// ─── Metadata ─────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Blog | NexGenAiTech - Technology Insights, Development Guides & Industry News',
  description:
    'Stay updated with the latest in technology, AI, web development, mobile apps, SaaS, and business. Expert insights and practical guides from the NexGenAiTech team.',
  openGraph: {
    title: 'Blog | NexGenAiTech - Technology Insights, Development Guides & Industry News',
    description:
      'Stay updated with the latest in technology, AI, web development, mobile apps, SaaS, and business.',
    type: 'website',
    url: 'https://nexgenaitech.online/blog',
  },
}

// ─── JSON-LD Blog Schema ─────────────────────────────────────────────

function BlogJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'NexGenAiTech Blog',
    description:
      'Technology insights, development guides, and industry news from NexGenAiTech.',
    url: 'https://nexgenaitech.online/blog',
    publisher: {
      '@type': 'Organization',
      name: 'NexGenAiTech',
      url: 'https://nexgenaitech.online',
    },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: `https://nexgenaitech.online/blog/${post.slug}`,
      datePublished: post.date,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'NexGenAiTech',
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

// ─── Page ────────────────────────────────────────────────────────────

export default function BlogPage() {
  return (
    <>
      <BlogJsonLd />
      <BlogPageClient />
    </>
  )
}
