import { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/lib/blog-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://nexgenaitech.online'
  const now = new Date()

  const staticPages = [
    '', '/about', '/services', '/industries', '/process',
    '/contact', '/offers', '/portfolio', '/ai-chat', '/blog',
    '/privacy', '/terms',
  ]

  const serviceSlugs = [
    'ai-development', 'full-stack-web-development', 'mobile-app-development',
    'saas-development', 'ui-ux-design', 'custom-software-development',
  ]

  const seoPages = [
    '/ai-development-company', '/web-development-company',
    '/mobile-app-development-company', '/saas-development-company',
    '/custom-software-development', '/ui-ux-design-services',
    '/digital-transformation-services',
  ]

  const industryPages = [
    '/solutions-for-startups', '/solutions-for-healthcare',
    '/solutions-for-ecommerce', '/solutions-for-schools',
    '/solutions-for-coaching-centers', '/solutions-for-ngos',
  ]

  const blogPosts = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    ...staticPages.map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: p === '' ? 1 : 0.8,
    })),
    ...serviceSlugs.map((slug) => ({
      url: `${baseUrl}/services/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...seoPages.map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...industryPages.map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...blogPosts,
  ]
}