import { Metadata } from 'next'
import SeoPageClient, { SeoPageData } from '@/components/layout/SeoPageClient'

export const metadata: Metadata = {
  title: 'E-commerce Development Company India | Online Store Development | NexGenAiTech',
  description: 'NexGenAiTech is a leading e-commerce development company in India building custom online stores, Shopify stores, multi-vendor marketplaces, and e-commerce platforms with payment integration for businesses worldwide.',
  keywords: 'e-commerce development company India, online store development, Shopify development, custom e-commerce website, multi-vendor marketplace, payment gateway integration, e-commerce platform development, NexGenAiTech',
  alternates: { canonical: '/ecommerce-development-company' },
  openGraph: {
    title: 'E-commerce Development Company India | Online Store Development | NexGenAiTech',
    description: 'Build high-converting online stores with NexGenAiTech. Custom e-commerce, Shopify, payment integration, and marketplace development.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-commerce Development Company India | NexGenAiTech',
    description: 'Custom e-commerce development for online stores and marketplaces.',
  },
}

const pageData: SeoPageData = {
  hero: {
    badge: 'E-Commerce Development',
    title: 'E-Commerce Development Company India — Online Stores That Convert',
    subtitle: 'NexGenAiTech builds high-converting e-commerce websites and platforms — from custom online stores and Shopify setups to multi-vendor marketplaces. We create shopping experiences that turn browsers into buyers and drive sustainable revenue growth.',
  },
  overview: {
    title: 'Your Online Store, Our Expertise',
    description: `<p>The e-commerce industry is booming globally, and India is at the forefront of this digital retail revolution. Whether you're a startup launching your first product, an established retailer expanding online, or an enterprise building a multi-vendor marketplace — your e-commerce platform needs to deliver a seamless, trustworthy, and delightful shopping experience that converts visitors into loyal customers.</p>
<p>At NexGenAiTech, we are a <strong>leading e-commerce development company in India</strong> with deep expertise in building custom online stores, Shopify-based shops, B2B/B2C platforms, and multi-vendor marketplaces. Our team of e-commerce developers, UI designers, and digital strategists create shopping experiences that are visually stunning, technically robust, and optimized for maximum conversions.</p>
<p>We build e-commerce platforms using <strong>modern technologies — Next.js, React, Node.js, and headless commerce architecture</strong> — ensuring lightning-fast page loads, SEO-friendly product pages, mobile-first responsive design, and seamless checkout experiences. We also work with <strong>Shopify</strong> for businesses that prefer a managed platform with a rich app ecosystem.</p>
<p>Every e-commerce solution we build includes essential features — product catalog management, shopping cart, secure checkout, multiple payment gateways (Stripe, Razorpay, PayPal), inventory management, order tracking, shipping integration, customer accounts, admin dashboard, and comprehensive analytics. We also implement advanced features like <strong>personalized recommendations, abandoned cart recovery, wishlist, reviews, coupons, and multi-currency support</strong>.</p>
<p>With <strong>50+ e-commerce projects delivered</strong> — ranging from small D2C brands to large-scale marketplaces — NexGenAiTech has the experience, process, and technology expertise to build an online store that drives real business results.</p>`,
    stats: [
      { value: '50+', label: 'E-Commerce Stores Built' },
      { value: '95%', label: 'Client Revenue Growth' },
      { value: '2.5s', label: 'Average Page Load Speed' },
      { value: '3X', label: 'Conversion Rate Improvement' },
    ],
    benefits: [
      'Custom-designed online stores with conversion-optimized layouts and intuitive navigation',
      'Multiple payment gateway integration — Stripe, Razorpay, PayPal, UPI, COD, and more',
      'Mobile-first responsive design with smooth, fast shopping experience on every device',
      'SEO-optimized product pages with structured data, clean URLs, and meta tags for organic traffic',
      'Comprehensive admin dashboard for products, orders, customers, analytics, and marketing',
      'Scalable architecture ready to handle traffic spikes during sales and seasonal events',
    ],
  },
  features: {
    title: 'Our E-Commerce Development Services',
    description: 'Complete e-commerce solutions from storefront to fulfillment.',
    items: [
      { icon: 'ShoppingBag', title: 'Custom Online Store Development', description: 'Bespoke e-commerce websites built from scratch with your brand identity, custom features, and unique user experience — no template limitations, maximum flexibility, and full ownership.' },
      { icon: 'Globe', title: 'Shopify Store Development', description: 'Professional Shopify store setup, custom theme development, app integration, payment configuration, shipping setup, and optimization — leveraging Shopify\'s powerful platform for rapid e-commerce launch.' },
      { icon: 'Building2', title: 'Multi-Vendor Marketplace', description: 'Custom marketplace platforms with vendor management, commission tracking, product approval workflows, dispute resolution, vendor dashboards, and split payments — like Amazon or Etsy for your niche.' },
      { icon: 'CreditCard', title: 'Payment Gateway Integration', description: 'Secure integration with multiple payment gateways — Stripe, Razorpay, PayPal, Paytm, UPI, bank transfers, EMI options, and COD — with PCI-DSS compliance and fraud detection.' },
      { icon: 'Truck', title: 'Shipping & Logistics Integration', description: 'Integration with shipping providers — Shiprocket, Delhivery, BlueDart, FedEx, DHL — with real-time tracking, automated label generation, multi-warehouse support, and shipping rate calculation.' },
      { icon: 'BarChart3', title: 'Analytics & Sales Dashboard', description: 'Comprehensive analytics with sales tracking, conversion funnels, product performance, customer behavior, revenue reports, inventory alerts, and exportable reports for data-driven decision making.' },
      { icon: 'Search', title: 'SEO & Performance Optimization', description: 'Technical SEO optimization with clean product URLs, structured data markup, sitemap generation, image optimization, lazy loading, and Core Web Vitals optimization for maximum organic visibility.' },
      { icon: 'Zap', title: 'Conversion Optimization', description: 'Strategic UI/UX optimization — one-page checkout, product quick views, social proof elements, urgency triggers, abandoned cart recovery emails, and A/B testing to maximize conversion rates.' },
      { icon: 'Lock', title: 'Security & Fraud Prevention', description: 'Enterprise-grade security with SSL, PCI-DSS compliance, secure checkout, fraud detection algorithms, rate limiting, CAPTCHA, and regular security audits to protect your store and customers.' },
    ],
  },
  technologies: {
    title: 'E-Commerce Technologies We Use',
    description: 'Proven e-commerce platforms and technologies for online success.',
    items: ['Next.js', 'React', 'Node.js', 'TypeScript', 'Shopify', 'Shopify Liquid', 'Medusa.js', 'MongoDB', 'PostgreSQL', 'Stripe', 'Razorpay', 'PayPal', 'Tailwind CSS', 'Redis', 'AWS', 'Vercel', 'Shiprocket', 'Firebase', 'Algolia', 'SendGrid'],
  },
  process: {
    title: 'Our E-Commerce Development Process',
    description: 'A conversion-focused process from strategy to launch.',
    steps: [
      { step: 1, title: 'E-Commerce Strategy & Planning', description: 'We define your e-commerce strategy — target audience, product taxonomy, pricing model, shipping strategy, payment methods, and competitive positioning. We create a comprehensive project brief and feature specification.' },
      { step: 2, title: 'UI/UX Design & Prototyping', description: 'Our designers create conversion-optimized e-commerce layouts — product listing pages, product detail pages, cart, checkout, and account pages — with interactive Figma prototypes for your review and approval.' },
      { step: 3, title: 'Store Development & Configuration', description: 'We build your online store with all features — product management, cart, checkout, payment gateways, shipping, user accounts, and admin dashboard — following agile sprints with regular demos.' },
      { step: 4, title: 'Content & Product Setup', description: 'We set up your product catalog with categories, attributes, images, pricing, inventory, and SEO metadata. We create essential pages — About, Contact, Policies, FAQ — and configure email templates.' },
      { step: 5, title: 'Testing & Quality Assurance', description: 'Comprehensive testing — functional testing, payment gateway testing, shipping integration testing, cross-browser/device testing, performance optimization, security audit, and UAT with your team.' },
      { step: 6, title: 'Launch & Post-Launch Support', description: 'We deploy to production, configure domain and SSL, set up analytics and monitoring, train your team on store management, and provide 30 days of complimentary post-launch support and bug fixes.' },
    ],
  },
  industries: {
    title: 'E-Commerce Solutions for Every Industry',
    description: 'Online stores and marketplaces across diverse business sectors.',
    items: [
      { icon: 'ShoppingBag', name: 'Fashion & Apparel', description: 'Size guides, lookbooks, wishlist, returns' },
      { icon: 'HeartPulse', name: 'Health & Wellness', description: 'Supplements, subscriptions, consultations' },
      { icon: 'GraduationCap', name: 'Education & Courses', description: 'Digital products, course enrollment' },
      { icon: 'Factory', name: 'Electronics & Gadgets', description: 'Compare features, reviews, EMI options' },
      { icon: 'Home', name: 'Home & Furniture', description: 'Room visualization, AR, delivery tracking' },
      { icon: 'Truck', name: 'Food & Grocery', description: 'Delivery scheduling, subscriptions' },
      { icon: 'Palette', name: 'Beauty & Cosmetics', description: 'Shade matching, tutorials, subscriptions' },
      { icon: 'Users', name: 'B2B Wholesale', description: 'Bulk pricing, RFQ, credit terms' },
    ],
  },
  whyChoose: {
    title: 'Why Choose NexGenAiTech for E-Commerce Development',
    description: 'We build online stores that are fast, beautiful, and built to sell.',
    benefits: [
      { icon: 'Target', title: 'Conversion-Optimized Design', description: 'Every design element is strategically crafted to maximize conversions — from product page layouts and checkout flow to CTA placement and social proof integration. We build stores that sell.' },
      { icon: 'Zap', title: 'Lightning-Fast Performance', description: 'Our e-commerce sites load in under 2.5 seconds — optimized images, code splitting, CDN delivery, lazy loading, and server-side rendering ensure a smooth shopping experience that Google and customers love.' },
      { icon: 'Search', title: 'SEO Built-In', description: 'Every product page is SEO-optimized with clean URLs, structured data, meta tags, alt text, sitemaps, and semantic markup — helping your products rank on Google and drive organic traffic.' },
      { icon: 'CreditCard', title: 'Payment Flexibility', description: 'We integrate all major payment methods — credit/debit cards, UPI, net banking, wallets, EMI, international payments, and COD — ensuring customers can pay however they prefer.' },
      { icon: 'Shield', title: 'Secure & Reliable', description: 'PCI-DSS compliance, SSL encryption, secure checkout, fraud detection, and regular security audits protect your store and customer data. 99.9% uptime guaranteed with robust hosting infrastructure.' },
      { icon: 'TrendingUp', title: 'Scalable & Growth-Ready', description: 'Our architecture handles growth effortlessly — from your first order to your millionth. Auto-scaling infrastructure, CDN caching, database optimization, and performance monitoring ensure smooth operations during traffic spikes.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions About E-Commerce Development',
    items: [
      { question: 'How much does e-commerce website development cost in India?', answer: 'E-commerce development costs vary by platform and features. A Shopify store with custom theme costs ₹50,000–₹2,00,000. A custom-built online store with basic features ranges from ₹1,00,000–₹5,00,000. A feature-rich custom e-commerce platform or marketplace ranges from ₹5,00,000–₹20,00,000+. We provide detailed quotes based on your specific requirements.' },
      { question: 'Should I use Shopify or build a custom e-commerce store?', answer: 'Shopify is ideal if you want a quick launch with low upfront cost, managed hosting, and access to a rich app ecosystem. Choose custom development if you need unique features, full design control, no platform fees, complex integrations, or a multi-vendor marketplace. We help you evaluate both options and recommend the best fit for your business.' },
      { question: 'How long does it take to build an online store?', answer: 'A Shopify store can be set up in 2–4 weeks. A custom e-commerce website with standard features takes 6–10 weeks. A complex multi-vendor marketplace or enterprise platform takes 12–24 weeks. We provide accurate timelines during the planning phase and follow agile delivery with regular progress updates.' },
      { question: 'Which payment gateways can you integrate?', answer: 'We integrate all major Indian and international payment gateways — Stripe, Razorpay, PayPal, Paytm, CCAvenue, PhonePe, Google Pay, Amazon Pay, UPI, net banking, debit/credit cards, EMI options, and cash on delivery. We also support international payments and multi-currency checkout for global stores.' },
      { question: 'Can you build a multi-vendor marketplace?', answer: 'Yes, we build custom multi-vendor marketplace platforms with vendor registration, product approval workflows, commission management, vendor dashboards, split payments, dispute resolution, reviews/ratings, and admin oversight. Our marketplaces are built to scale with thousands of vendors and products.' },
      { question: 'Do you provide product listing and content services?', answer: 'While our primary focus is development, we can assist with initial product catalog setup — including product data entry, image optimization, category structuring, and SEO metadata. For comprehensive content and product photography services, we partner with specialized agencies and can coordinate the entire process.' },
      { question: 'How do you ensure e-commerce website security?', answer: 'We implement comprehensive security measures: SSL/TLS encryption, PCI-DSS compliant payment processing, secure session management, input validation and sanitization, CSRF protection, rate limiting, CAPTCHA on forms, regular security audits, and real-time fraud detection. We also configure WAF (Web Application Firewall) and DDoS protection.' },
      { question: 'Can I manage my online store myself?', answer: 'Yes, we build intuitive admin dashboards that allow you to manage products, orders, customers, inventory, discounts, and content without any technical knowledge. For Shopify stores, you get the full Shopify admin panel. For custom stores, we provide a custom admin panel with comprehensive documentation and training.' },
      { question: 'Do you help with e-commerce SEO?', answer: 'Yes, technical SEO is integral to our e-commerce development. Every store includes optimized product URLs, meta tags, structured data (Product schema), sitemap generation, image optimization, breadcrumb navigation, canonical tags, and mobile responsiveness. We also offer ongoing SEO services for keyword optimization, content strategy, and link building.' },
      { question: 'What happens after the store is launched?', answer: 'After launch, we provide 30 days of complimentary support including bug fixes and minor adjustments. For ongoing support, we offer maintenance plans covering security updates, feature development, performance optimization, content updates, analytics monitoring, and priority technical support. We can also help with marketing integrations, email automation, and conversion optimization.' },
    ],
  },
  cta: {
    title: 'Ready to Launch Your Online Store?',
    subtitle: 'Get a free consultation with our e-commerce experts. We\'ll analyze your requirements, recommend the best platform, and create a detailed project plan — no obligation.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'E-Commerce Development', href: '/ecommerce-development-company' },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'E-Commerce Development',
  description: 'Custom e-commerce website and marketplace development with payment integration, inventory management, and conversion optimization.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.online',
    logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+918055698328', availableLanguage: ['English', 'Hindi'] },
  },
  serviceType: 'E-Commerce Development',
  areaServed: 'Worldwide',
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NexGenAiTech',
  url: 'https://nexgenaitech.online',
  logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
  description: 'Professional AI & Full-Stack Development company delivering intelligent digital solutions.',
  contactPoint: { '@type': 'ContactPoint', telephone: '+918055698328', contactType: 'sales', availableLanguage: ['English', 'Hindi'] },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nexgenaitech.online' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://nexgenaitech.online/services' },
    { '@type': 'ListItem', position: 3, name: 'E-Commerce Development', item: 'https://nexgenaitech.online/ecommerce-development-company' },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pageData.faqs.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function EcommerceDevelopmentCompanyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SeoPageClient data={pageData} />
    </>
  )
}
