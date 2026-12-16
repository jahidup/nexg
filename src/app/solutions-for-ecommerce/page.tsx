import { Metadata } from 'next'
import IndustryPageClient, { IndustryPageData } from '@/components/layout/IndustryPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'E-commerce Solutions for Businesses | Online Store Development | NexGenAiTech',
  description: 'NexGenAiTech provides e-commerce solutions including custom online store development, Shopify development, multi-vendor marketplaces, payment gateway integration, and inventory management systems for businesses in India.',
  keywords: 'e-commerce development, online store, multi-vendor marketplace, Shopify development India, custom e-commerce website, payment gateway integration, inventory management system, e-commerce solutions India',
  alternates: { canonical: '/solutions-for-ecommerce' },
  openGraph: {
    title: 'E-commerce Solutions for Businesses | Online Store Development | NexGenAiTech',
    description: 'Build powerful online stores and marketplaces with NexGenAiTech — custom e-commerce, Shopify, multi-vendor, payments, and inventory solutions.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-commerce Solutions | Online Store Development | NexGenAiTech',
    description: 'Complete e-commerce development solutions for Indian businesses.',
  },
}

// ─── JSON-LD Structured Data ────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'E-commerce Solutions & Online Store Development',
  description: 'Comprehensive e-commerce solutions including custom online store development, Shopify development, multi-vendor marketplace platforms, payment gateway integration, and inventory management systems.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.com',
  },
  serviceType: 'E-commerce Development',
  industry: 'E-commerce & Retail',
  areaServed: { '@type': 'Country', name: 'India' },
}

// ─── Page Data ──────────────────────────────────────────────────────────

const pageData: IndustryPageData = {
  hero: {
    badge: 'Solutions for E-commerce',
    title: 'E-commerce Solutions for Businesses & Online Store Development',
    subtitle: 'Build a high-converting online store or marketplace with NexGenAiTech\'s comprehensive e-commerce solutions — from custom web stores and Shopify development to multi-vendor marketplaces, seamless payment integration, intelligent inventory management, and AI-powered personalization. Designed for Indian brands, D2C businesses, and retail enterprises.',
  },
  challenges: {
    title: 'Challenges E-commerce Businesses Face',
    description: 'India\'s e-commerce market is projected to reach $200 billion by 2026, but building and scaling a successful online business requires solving complex technology challenges. From cart abandonment and payment failures to inventory mismanagement and poor user experience, e-commerce businesses face hurdles at every stage. Here are the key challenges we help you overcome:',
    items: [
      { icon: 'ShoppingBag', title: 'High Cart Abandonment Rates', description: 'Indian e-commerce sites lose 70-80% of customers at checkout due to complex checkout flows, limited payment options, and lack of trust signals.' },
      { icon: 'CreditCard', title: 'Payment Integration Complexity', description: 'Supporting UPI, cards, net banking, wallets, EMI, COD, and BNPL — each with different integration requirements, refund workflows, and reconciliation challenges.' },
      { icon: 'Database', title: 'Inventory Management Nightmares', description: 'Multi-location inventory, real-time stock sync, variant management, and seasonal demand forecasting become unmanageable without automated systems.' },
      { icon: 'Truck', title: 'Logistics & Delivery Integration', description: 'Integrating with multiple shipping partners (Delhivery, Shiprocket, BlueDart), managing shipping rules, tracking, and handling returns is technically complex.' },
      { icon: 'Search', title: 'Poor Product Discovery', description: 'Without intelligent search, filters, and product recommendations, customers cannot find what they want — leading to low conversion rates and high bounce rates.' },
      { icon: 'Globe', title: 'Scaling Beyond Basic E-commerce', description: 'Moving from a simple online store to a multi-vendor marketplace, handling flash sales traffic, or going omnichannel requires fundamentally different architecture.' },
    ],
  },
  solutions: {
    title: 'Our E-commerce Solutions',
    description: 'From simple online stores to complex multi-vendor marketplaces.',
    items: [
      { icon: 'Store', title: 'Custom E-commerce Development', description: 'Bespoke online stores built with Next.js, React, and Node.js — featuring advanced product management, dynamic pricing, bulk ordering, and wholesale capabilities.' },
      { icon: 'Globe', title: 'Shopify Store Development', description: 'Professional Shopify store setup, custom theme development, app integrations, conversion optimization, and ongoing store management for brands that want a managed platform.' },
      { icon: 'Building2', title: 'Multi-Vendor Marketplace', description: 'End-to-end marketplace platform where multiple vendors can sell — with vendor onboarding, commission management, product moderation, dispute resolution, and separate vendor dashboards.' },
      { icon: 'CreditCard', title: 'Payment Gateway Integration', description: 'Seamless integration with Razorpay, Stripe, PayU, PhonePe, and CCAvenue — supporting UPI, cards, wallets, EMI, COD, and BNPL with automated reconciliation.' },
      { icon: 'Database', title: 'Inventory Management System', description: 'Real-time inventory tracking across multiple warehouses, automated stock alerts, variant management, barcode/QR scanning, and demand forecasting powered by AI.' },
      { icon: 'Truck', title: 'Logistics & Shipping Integration', description: 'Integration with Shiprocket, Delhivery, Dotzot, and India Post for automated shipping rate calculation, label generation, real-time tracking, and return management.' },
      { icon: 'Search', title: 'AI-Powered Product Discovery', description: 'Intelligent search with autocomplete, typo tolerance, visual search, AI-powered product recommendations, and advanced filtering for better product discovery and higher conversions.' },
      { icon: 'BarChart3', title: 'E-commerce Analytics Dashboard', description: 'Real-time dashboards tracking sales, conversion rates, customer lifetime value, product performance, cart abandonment, and marketing ROI with actionable insights.' },
    ],
  },
  features: {
    title: 'Key Features of Our E-commerce Platform',
    description: 'Every feature is optimized for the Indian e-commerce ecosystem.',
    items: [
      { icon: 'Smartphone', title: 'Mobile-First Shopping Experience', description: 'PWA-ready, mobile-optimized stores with fast loading, one-click checkout, saved addresses, and mobile wallet integration — because 80% of Indian shoppers use mobile.' },
      { icon: 'Zap', title: 'Blazing Fast Performance', description: 'Next.js-powered storefronts with image optimization, CDN delivery, and server-side rendering — achieving sub-2-second page loads that boost SEO and conversions.' },
      { icon: 'Shield', title: 'PCI DSS Compliant Security', description: 'Secure payment processing, SSL encryption, fraud detection, GDPR-compliant data handling, and regular security audits to protect your business and customers.' },
      { icon: 'Globe', title: 'Multi-Currency & Multi-Language', description: 'Sell internationally with multi-currency pricing, automatic tax calculation, and multi-language storefronts to reach customers beyond India.' },
      { icon: 'Megaphone', title: 'Marketing & SEO Tools', description: 'Built-in SEO optimization, coupon/discount engine, loyalty programs, abandoned cart recovery emails, WhatsApp marketing integration, and Google Analytics tracking.' },
      { icon: 'Users', title: 'Customer Engagement Features', description: 'Product reviews, wishlists, compare products, size guides, live chat support, order tracking, and a comprehensive customer account dashboard.' },
    ],
  },
  benefits: {
    title: 'Business Benefits You Can Measure',
    description: 'Real results that drive revenue, efficiency, and growth.',
    items: [
      { icon: 'TrendingUp', title: '40% Higher Conversion Rates', description: 'Optimized checkout flows, multiple payment options, and AI-powered recommendations significantly increase the percentage of visitors who complete purchases.', metric: '40%' },
      { icon: 'ShoppingBag', title: '60% Less Cart Abandonment', description: 'One-click checkout, saved payment methods, cart recovery emails, and trust signals dramatically reduce cart abandonment.', metric: '60%' },
      { icon: 'Zap', title: 'Sub-2 Second Page Loads', description: 'Next.js SSR, image optimization, and CDN delivery ensure lightning-fast page loads that improve SEO rankings and user experience.', metric: '<2s' },
      { icon: 'Database', title: '99.9% Inventory Accuracy', description: 'Real-time stock synchronization across sales channels and warehouses eliminates overselling and stockout situations.', metric: '99.9%' },
      { icon: 'Globe', title: 'Scale to 10,000+ Products', description: 'Our architecture handles large catalogs with variant management, bulk uploads, and efficient database queries — no performance degradation.', metric: '10K+' },
      { icon: 'Wallet', title: 'Lower Operational Costs', description: 'Automated order processing, shipping, inventory, and customer communication reduce manual effort and operational overhead significantly.', metric: '45%' },
    ],
  },
  technologies: {
    title: 'E-commerce Technologies We Master',
    description: 'Battle-tested technology stacks for high-performance online stores.',
    items: ['Next.js', 'React', 'Node.js', 'Shopify', 'Shopify API', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS S3', 'CloudFront CDN', 'Algolia Search', 'Razorpay', 'Stripe', 'Shiprocket API', 'Tailwind CSS', 'Prisma ORM', 'Docker'],
  },
  caseStudy: {
    title: 'Success Story: NatureCraft (D2C Organic Brand)',
    client: 'NatureCraft Organics',
    industry: 'D2C Organic Food & Personal Care — Mumbai, India',
    challenge: 'NatureCraft, a premium organic food and personal care brand based in Mumbai, was selling through Amazon and offline retail but wanted to build their own D2C online store to improve margins and build direct customer relationships. They had 500+ SKUs with complex variant management (sizes, flavors, pack types), needed subscription-based recurring orders, and wanted to integrate with their existing Shopify inventory. The biggest challenge was creating a shopping experience that conveyed their premium brand identity while keeping checkout friction minimal for mobile-first Indian consumers.',
    solution: 'NexGenAiTech built a custom Next.js e-commerce storefront with a headless Shopify backend, giving NatureCraft full design control while leveraging Shopify\'s robust inventory and order management. We implemented a subscription engine for recurring deliveries, integrated Razorpay with UPI, cards, and EMI options, set up Shiprocket for multi-courier shipping, and built an AI-powered product recommendation engine. The store was optimized for Core Web Vitals, achieving 95+ Lighthouse scores on mobile.',
    results: [
      'D2C revenue grew from zero to INR 1.2 Crore in 8 months',
      'Conversion rate of 4.2% — double the industry average for D2C',
      'Average order value increased by 35% with AI recommendations',
      'Mobile page load time under 1.5 seconds',
      '1,200+ active subscription customers within 6 months',
      '25% reduction in customer acquisition cost through organic search',
    ],
  },
  cta: {
    title: 'Ready to Launch Your Online Store?',
    subtitle: 'Join 40+ e-commerce businesses that trust NexGenAiTech for their online stores and marketplaces. Get a free consultation and a detailed project proposal.',
  },
  breadcrumbs: [
    { label: 'Solutions', href: '/services' },
    { label: 'Solutions for E-commerce' },
  ],
}

// ─── Page ───────────────────────────────────────────────────────────────

export default function SolutionsForEcommercePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IndustryPageClient data={pageData} />
    </>
  )
}