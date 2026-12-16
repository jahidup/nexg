import { Metadata } from 'next'
import SeoPageClient, { SeoPageData } from '@/components/layout/SeoPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Web Development Company India | Custom Website Development | NexGenAiTech',
  description: 'NexGenAiTech is a top web development company in India offering custom website development, React, Next.js, full-stack web apps, e-commerce platforms, and enterprise web solutions for startups and businesses.',
  keywords: 'web development company India, custom website development, React development, Next.js development, full-stack web development, e-commerce development, web application development, NexGenAiTech',
  alternates: { canonical: '/web-development-company' },
  openGraph: {
    title: 'Web Development Company India | Custom Website Development | NexGenAiTech',
    description: 'Build stunning, high-performance websites and web apps with NexGenAiTech. Expert React, Next.js, and full-stack development.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development Company India | NexGenAiTech',
    description: 'Custom web development solutions for startups and enterprises.',
  },
}

// ─── Page Data ────────────────────────────────────────────────────────────

const pageData: SeoPageData = {
  hero: {
    badge: 'Full-Stack Web Development',
    title: 'Web Development Company India — Stunning Websites That Drive Results',
    subtitle: 'NexGenAiTech is a leading web development company in India, building fast, responsive, and SEO-optimized websites and web applications using React, Next.js, Node.js, and modern full-stack technologies. From landing pages to enterprise platforms — we deliver digital experiences that convert.',
  },
  overview: {
    title: 'Professional Web Development for the Modern Era',
    description: `<p>Your website is the digital face of your business — and in today's hyper-connected world, it needs to do more than just look good. It must load fast, rank on search engines, convert visitors into customers, and deliver a seamless experience across every device and screen size. That's exactly what NexGenAiTech delivers.</p>
<p>As a <strong>top web development company in India</strong>, we specialize in building custom, high-performance websites and web applications that are engineered for growth. Our team of full-stack developers, UI designers, and SEO specialists work together to create digital products that not only look stunning but also perform exceptionally well.</p>
<p>We use cutting-edge technologies like <strong>React, Next.js, Node.js, and TypeScript</strong> to build modern, scalable web applications. Whether you need a corporate website, an e-commerce store, a SaaS platform, a custom web app, or a progressive web app (PWA) — we have the expertise and experience to bring your vision to life.</p>
<p>Every website we build is mobile-first, SEO-optimized, accessibility-compliant, and designed for lightning-fast performance. We follow industry best practices for clean code, secure architecture, and CI/CD deployment pipelines. Our development process is transparent, iterative, and designed to deliver results on time and within budget.</p>
<p>With over <strong>50+ web projects delivered</strong> and a 98% client satisfaction rate, NexGenAiTech is the web development partner you can trust. We offer flexible engagement models — from fixed-price projects to dedicated development teams — to suit your budget and timeline requirements.</p>`,
    stats: [
      { value: '50+', label: 'Web Projects Delivered' },
      { value: '100+', label: 'Happy Clients' },
      { value: '99%', label: 'On-Time Delivery' },
      { value: '24/7', label: 'Technical Support' },
    ],
    benefits: [
      'Mobile-first responsive design that looks perfect on every device and browser',
      'SEO-optimized architecture with Core Web Vitals performance scoring',
      'Modern tech stack — React, Next.js, Node.js, TypeScript for maximum performance',
      'Clean, maintainable code with comprehensive documentation and version control',
      'Scalable architecture designed to handle traffic spikes and business growth',
      'Post-launch maintenance, security updates, and performance monitoring',
    ],
  },
  features: {
    title: 'Our Web Development Services',
    description: 'End-to-end web development solutions from design to deployment and beyond.',
    items: [
      { icon: 'Globe', title: 'Custom Website Development', description: 'We design and develop bespoke websites tailored to your brand identity, business goals, and target audience — with pixel-perfect UI, smooth animations, and conversion-focused layouts.' },
      { icon: 'Code', title: 'React & Next.js Development', description: 'Server-rendered, statically generated, and hybrid web applications using Next.js 14+ with App Router — optimized for SEO, performance, and developer experience.' },
      { icon: 'Server', title: 'Full-Stack Web Applications', description: 'Complex web applications with dynamic functionality, real-time features, user authentication, database management, and third-party API integrations using Node.js, Express, and Python backends.' },
      { icon: 'ShoppingBag', title: 'E-Commerce Development', description: 'Custom online stores with product catalogs, shopping carts, payment gateways, inventory management, order tracking, and analytics dashboards — built for conversion and scale.' },
      { icon: 'Zap', title: 'Progressive Web Apps (PWA)', description: 'Fast, reliable, and engaging progressive web apps that work offline, send push notifications, and provide a native app-like experience on the web.' },
      { icon: 'Search', title: 'SEO-Optimized Development', description: 'We build websites with technical SEO best practices baked in — clean URLs, structured data markup, meta tags, sitemap generation, lazy loading, and Core Web Vitals optimization.' },
      { icon: 'Lock', title: 'Secure & Scalable Architecture', description: 'Enterprise-grade security with HTTPS, CSRF protection, input sanitization, rate limiting, and secure authentication. Our scalable architecture handles growing traffic effortlessly.' },
      { icon: 'Wrench', title: 'API Development & Integration', description: 'RESTful and GraphQL API development, third-party service integrations (payment gateways, CRMs, analytics tools, social platforms), and webhook-driven architectures.' },
      { icon: 'Cloud', title: 'Cloud Deployment & DevOps', description: 'We deploy your web application to AWS, Vercel, or Google Cloud with CI/CD pipelines, container orchestration, auto-scaling, monitoring, and disaster recovery protocols.' },
    ],
  },
  technologies: {
    title: 'Web Technologies We Master',
    description: 'We leverage the most modern and reliable web technologies for your projects.',
    items: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'Prisma', 'Redis', 'Docker', 'Vercel', 'AWS', 'Stripe', 'Firebase', 'Supabase', 'GraphQL', 'REST API', 'Framer Motion', 'Vite'],
  },
  process: {
    title: 'Our Web Development Process',
    description: 'A proven methodology that ensures quality, transparency, and on-time delivery.',
    steps: [
      { step: 1, title: 'Requirements Gathering & Planning', description: 'We start with a detailed consultation to understand your business goals, target audience, feature requirements, and design preferences. We create a comprehensive project brief and technical specification.' },
      { step: 2, title: 'UI/UX Design & Prototyping', description: 'Our design team creates wireframes, visual mockups, and interactive prototypes using Figma. We iterate based on your feedback until the design perfectly matches your vision.' },
      { step: 3, title: 'Frontend Development', description: 'We build responsive, animated, and accessible user interfaces using React, Next.js, and Tailwind CSS — with pixel-perfect implementation of the approved designs.' },
      { step: 4, title: 'Backend Development & APIs', description: 'Our backend engineers build robust server-side logic, database schemas, authentication systems, and RESTful/GraphQL APIs that power your web application.' },
      { step: 5, title: 'Testing & Quality Assurance', description: 'Comprehensive testing including unit tests, integration tests, cross-browser compatibility, performance optimization, accessibility audits, and security vulnerability scanning.' },
      { step: 6, title: 'Deployment & Launch', description: 'We deploy your website to production with CI/CD pipelines, configure domain, SSL, CDN, and monitoring — followed by a thorough launch checklist and handover documentation.' },
    ],
  },
  industries: {
    title: 'Industries We Build Websites For',
    description: 'We create web solutions across diverse industries and business types.',
    items: [
      { icon: 'Building2', name: 'Startups & SaaS', description: 'Landing pages, product sites, dashboards' },
      { icon: 'ShoppingBag', name: 'E-Commerce & Retail', description: 'Online stores, marketplaces, catalogs' },
      { icon: 'HeartPulse', name: 'Healthcare', description: 'Patient portals, telemedicine platforms' },
      { icon: 'Landmark', name: 'Finance & Banking', description: 'Fintech apps, trading platforms' },
      { icon: 'GraduationCap', name: 'Education & EdTech', description: 'LMS platforms, course websites' },
      { icon: 'Factory', name: 'Manufacturing', description: 'Business sites, inventory portals' },
      { icon: 'Truck', name: 'Logistics & Transport', description: 'Tracking platforms, booking systems' },
      { icon: 'Users', name: 'Professional Services', description: 'Agency sites, portfolio websites' },
    ],
  },
  whyChoose: {
    title: 'Why Choose NexGenAiTech for Web Development',
    description: 'We build websites that are fast, beautiful, and built to convert.',
    benefits: [
      { icon: 'Rocket', title: 'Modern Tech Stack', description: 'We use the latest frameworks — React, Next.js, TypeScript — ensuring your website is fast, secure, and built for the future. No outdated WordPress or legacy codebases.' },
      { icon: 'Target', title: 'Conversion-Focused Design', description: 'Every design element is strategically placed to guide visitors toward conversion — from CTAs and navigation to page layout and loading speed optimization.' },
      { icon: 'Zap', title: 'Lightning-Fast Performance', description: 'We obsess over Core Web Vitals. Our websites score 90+ on PageSpeed Insights with optimized images, lazy loading, code splitting, and CDN delivery.' },
      { icon: 'Search', title: 'SEO Built-In', description: 'Technical SEO is not an afterthought — it\'s baked into every page we build. Clean URLs, meta tags, structured data, sitemaps, and semantic HTML are standard.' },
      { icon: 'Shield', title: 'Enterprise Security', description: 'Every website follows OWASP best practices with HTTPS, secure authentication, input validation, CSRF protection, and regular security audits.' },
      { icon: 'Headphones', title: 'Ongoing Support & Maintenance', description: 'Post-launch, we provide continuous monitoring, security patches, performance updates, content changes, and feature enhancements to keep your site running optimally.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions About Web Development',
    items: [
      { question: 'How much does web development cost in India?', answer: 'Web development costs in India vary widely based on complexity. A simple 5-10 page static website costs ₹15,000–₹50,000. Custom business websites with CMS start at ₹50,000–₹2,00,000. Complex web applications and e-commerce platforms range from ₹2,00,000 to ₹10,00,000+. We provide detailed quotes after understanding your requirements.' },
      { question: 'How long does it take to build a website?', answer: 'Timelines depend on project complexity. A simple landing page can be delivered in 1–2 weeks. A custom business website typically takes 4–8 weeks. Complex web applications with custom features, e-commerce functionality, or integrations may take 8–20 weeks. We provide accurate timelines during the planning phase.' },
      { question: 'What tech stack do you use for web development?', answer: 'Our primary tech stack includes React and Next.js for frontend, Node.js with Express for backend, TypeScript for type safety, Tailwind CSS for styling, MongoDB or PostgreSQL for databases, and Prisma ORM. We deploy on Vercel, AWS, or Google Cloud with Docker containerization.' },
      { question: 'Do you provide SEO services with web development?', answer: 'Yes, technical SEO is an integral part of our web development process. Every website we build includes optimized meta tags, clean URL structure, structured data markup, sitemap generation, lazy loading, mobile responsiveness, and Core Web Vitals optimization. We also offer ongoing SEO services separately.' },
      { question: 'Can you redesign my existing website?', answer: 'Absolutely. We specialize in website redesigns — modernizing legacy websites, improving performance, enhancing UX, and migrating to modern frameworks. We can work with your existing content and branding while upgrading the technology stack and user experience.' },
      { question: 'Do you build e-commerce websites?', answer: 'Yes, we build custom e-commerce platforms with product catalogs, shopping carts, payment gateway integration (Stripe, Razorpay, PayPal), inventory management, order tracking, admin dashboards, and analytics. We also integrate with platforms like Shopify if preferred.' },
      { question: 'Will my website be mobile-friendly?', answer: 'Absolutely. We follow a mobile-first design philosophy, meaning every website is designed for mobile screens first and then progressively enhanced for tablets and desktops. Your website will be fully responsive and tested across all major devices and browsers.' },
      { question: 'Do you provide hosting and domain services?', answer: 'While we focus on development, we help clients with hosting setup on recommended platforms like Vercel, AWS, or Google Cloud. We handle domain configuration, SSL certificates, CDN setup, DNS management, and email configuration as part of our deployment service.' },
      { question: 'Can I update my website content myself?', answer: 'Yes. We build websites with user-friendly admin panels and content management systems that allow you to update text, images, blog posts, and other content without any technical knowledge. We also provide training documentation and video walkthroughs.' },
      { question: 'What kind of support do you provide after launch?', answer: 'We provide 30 days of complimentary post-launch support including bug fixes and minor adjustments. For ongoing support, we offer monthly maintenance plans that include security updates, performance monitoring, content updates, feature enhancements, and priority technical support.' },
    ],
  },
  cta: {
    title: 'Ready to Build Your Dream Website?',
    subtitle: 'Get a free consultation and detailed project estimate. Our web development experts will analyze your requirements and propose the best solution — no obligation.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Web Development Company', href: '/web-development-company' },
  ],
}

// ─── JSON-LD Structured Data ──────────────────────────────────────────────

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Full-Stack Web Development',
  description: 'Custom website and web application development using React, Next.js, Node.js, and modern full-stack technologies.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.online',
    logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+918055698328', availableLanguage: ['English', 'Hindi'] },
  },
  serviceType: 'Web Development',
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
    { '@type': 'ListItem', position: 3, name: 'Web Development Company', item: 'https://nexgenaitech.online/web-development-company' },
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

// ─── Page Component ──────────────────────────────────────────────────────

export default function WebDevelopmentCompanyPage() {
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
