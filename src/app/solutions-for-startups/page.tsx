import { Metadata } from 'next'
import IndustryPageClient, { IndustryPageData } from '@/components/layout/IndustryPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Startup Technology Solutions | MVP Development for Startups | NexGenAiTech',
  description: 'NexGenAiTech provides startup technology solutions including MVP development, landing pages, SaaS product development, mobile apps, pitch deck websites, and investor portals for startups in India.',
  keywords: 'startup development, MVP development, startup technology partner, SaaS development for startups, startup landing page, pitch deck website, investor portal, minimum viable product development India',
  alternates: { canonical: '/solutions-for-startups' },
  openGraph: {
    title: 'Startup Technology Solutions | MVP Development | NexGenAiTech',
    description: 'From MVP to scale — NexGenAiTech is your startup technology partner for product development, landing pages, SaaS platforms, and investor tools.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Startup Technology Solutions | NexGenAiTech',
    description: 'MVP development, SaaS products, and startup tech solutions.',
  },
}

// ─── JSON-LD Structured Data ────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Startup Technology Solutions & MVP Development',
  description: 'Comprehensive technology solutions for startups including MVP development, landing pages, SaaS products, mobile applications, pitch deck websites, and investor portals.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.com',
  },
  serviceType: 'Startup Technology Solutions',
  industry: 'Startups & Entrepreneurship',
  areaServed: { '@type': 'Country', name: 'India' },
}

// ─── Page Data ──────────────────────────────────────────────────────────

const pageData: IndustryPageData = {
  hero: {
    badge: 'Solutions for Startups',
    title: 'Startup Technology Solutions & MVP Development',
    subtitle: 'From idea validation to product-market fit — NexGenAiTech is your dedicated technology partner for building MVPs, landing pages, SaaS platforms, mobile apps, pitch deck websites, and investor portals. We help Indian startups move fast, ship early, and raise capital with confidence.',
  },
  challenges: {
    title: 'Challenges Startups Face in Building Technology',
    description: 'Indian startups operate in one of the world\'s most competitive ecosystems. Founders need to move fast, validate ideas quickly, and present a polished product to investors — all with limited budgets and tight timelines. The gap between a great idea and a working product is often the biggest hurdle. Here are the critical technology challenges we solve for startups:',
    items: [
      { icon: 'Clock', title: 'Speed to Market Pressure', description: 'Startups need to launch fast to capture market opportunity, but hiring a tech team, setting up infrastructure, and building a product from scratch takes months.' },
      { icon: 'Wallet', title: 'Limited Budget Constraints', description: 'Most early-stage startups in India operate with tight budgets and cannot afford large in-house development teams or expensive enterprise solutions.' },
      { icon: 'Target', title: 'MVP vs. Full Product Dilemma', description: 'Founders struggle to decide what features to include in the MVP — too few features won\'t validate the idea, too many will delay launch and burn through cash.' },
      { icon: 'Presentation', title: 'Investor-Ready Presentation Gap', description: 'Investors want to see a working product, not just a pitch deck. Startups need a polished landing page, demo, and data dashboard to secure funding.' },
      { icon: 'Code', title: 'Technical Debt & Scalability', description: 'Rapid prototyping often leads to messy code that doesn\'t scale. Startups need clean architecture that can evolve from MVP to production-grade product.' },
      { icon: 'Users', title: 'Finding the Right Tech Partner', description: 'Freelancers are unreliable, agencies are expensive, and hiring in-house takes too long. Startups need a partner who understands the startup mindset.' },
    ],
  },
  solutions: {
    title: 'Our Startup Solutions',
    description: 'Everything your startup needs to go from idea to funded product.',
    items: [
      { icon: 'Rocket', title: 'MVP Development', description: 'Rapid MVP development in 4-8 weeks using lean methodology — build the core features that validate your idea with real users, collect feedback, and iterate fast.' },
      { icon: 'Layout', title: 'Startup Landing Pages', description: 'High-converting, beautifully designed landing pages that communicate your value proposition, capture leads, and build credibility before your product is fully built.' },
      { icon: 'Cloud', title: 'SaaS Product Development', description: 'End-to-end SaaS development from architecture design to multi-tenant platforms with subscription billing, user management, and analytics dashboards.' },
      { icon: 'Smartphone', title: 'Mobile App Development', description: 'Native and cross-platform mobile apps for iOS and Android using React Native and Flutter — from onboarding screens to complex business logic and push notifications.' },
      { icon: 'Presentation', title: 'Pitch Deck Websites', description: 'Interactive, investor-ready web presentations that showcase your product, traction, team, market opportunity, and financial projections with beautiful data visualizations.' },
      { icon: 'BarChart3', title: 'Investor Portals & Data Rooms', description: 'Secure, password-protected investor portals with document sharing, cap table management, financial dashboards, and communication tools for due diligence.' },
      { icon: 'Brain', title: 'AI-Powered Features', description: 'Integrate AI capabilities like chatbots, recommendation engines, predictive analytics, and NLP into your startup product to create competitive differentiation.' },
      { icon: 'Palette', title: 'Brand & UI/UX Design', description: 'Complete brand identity design including logo, color system, typography, and user interface design that makes your startup look professional and trustworthy from day one.' },
    ],
  },
  features: {
    title: 'What Makes Us the Ideal Startup Tech Partner',
    description: 'We understand startups because we are built like one.',
    items: [
      { icon: 'Zap', title: '4-8 Week MVP Delivery', description: 'Our lean development process and pre-built component library enable us to ship functional MVPs in as little as 4 weeks without compromising quality.' },
      { icon: 'Wallet', title: 'Startup-Friendly Pricing', description: 'Flexible engagement models — fixed-price MVP packages, equity-friendly arrangements, and deferred payment plans for pre-funded startups.' },
      { icon: 'Code', title: 'Clean, Scalable Architecture', description: 'Every line of code follows industry best practices with proper documentation, automated testing, and CI/CD pipelines — your MVP is built to scale.' },
      { icon: 'Users', title: 'Dedicated Startup Team', description: 'You get a dedicated project manager, UI/UX designer, and full-stack developers who think like co-founders, not just service providers.' },
      { icon: 'TrendingUp', title: 'Post-Launch Support & Iteration', description: 'We don\'t disappear after launch. Get ongoing support, feature iteration, bug fixes, and technical guidance as you grow and raise funding.' },
      { icon: 'Globe', title: 'Investor-Ready Documentation', description: 'Technical architecture docs, API documentation, deployment guides, and security audit reports that investors and acquirers want to see.' },
    ],
  },
  benefits: {
    title: 'Benefits That Accelerate Your Startup Journey',
    description: 'Measurable advantages that help you launch faster and raise more.',
    items: [
      { icon: 'Clock', title: 'Launch 3x Faster', description: 'Our MVP-first approach and pre-built components help you launch in weeks instead of months, giving you a critical first-mover advantage.', metric: '3x' },
      { icon: 'Wallet', title: 'Save 60% on Development Cost', description: 'Startup-friendly pricing and efficient development processes mean you get enterprise-quality technology at a fraction of the cost.', metric: '60%' },
      { icon: 'TrendingUp', title: 'Higher Fundraising Success', description: 'A polished product, professional landing page, and investor portal significantly increase your chances of securing seed and Series A funding.', metric: '2x' },
      { icon: 'Code', title: 'Zero Technical Debt', description: 'Clean architecture, comprehensive testing, and proper documentation mean your product scales seamlessly from 100 to 100,000 users.', metric: '0' },
      { icon: 'Star', title: 'Professional Brand from Day One', description: 'Expert UI/UX design gives your startup the visual credibility of a well-funded company, even if you\'re just getting started.', metric: '10/10' },
      { icon: 'Users', title: 'Retain Full Ownership', description: 'You own 100% of the source code, IP, and all assets. We provide full codebase handover with deployment documentation.', metric: '100%' },
    ],
  },
  technologies: {
    title: 'Startup Tech Stack We Work With',
    description: 'Modern, scalable, and investor-approved technology choices.',
    items: ['Next.js', 'React', 'React Native', 'Flutter', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Vercel', 'Stripe', 'Razorpay', 'OpenAI', 'Firebase', 'Docker', 'Tailwind CSS', 'Prisma ORM', 'Framer Motion'],
  },
  caseStudy: {
    title: 'Success Story: QuickBill (Fintech Startup)',
    client: 'QuickBill Technologies',
    industry: 'Fintech Startup — Digital Invoicing & Payments, Bangalore',
    challenge: 'QuickBill was a two-founder fintech startup from Bangalore with a vision to simplify digital invoicing for small Indian businesses. They had validated the idea through customer interviews but needed a working product to apply for Y Combinator and pitch to Indian angel investors. With only INR 5 lakhs in savings, they needed an MVP that looked professional, handled invoicing workflows, integrated with UPI payment rails, and could be demoed to investors within 6 weeks.',
    solution: 'NexGenAiTech built a complete web-based MVP in 5 weeks — featuring user authentication, business profile setup, invoice creation with GST compliance, UPI payment link generation, payment status tracking, and a clean admin dashboard. We also designed a stunning landing page, built an interactive pitch deck website with animated charts showing market size and revenue projections, and set up a secure investor portal with the business plan and financial model.',
    results: [
      'MVP delivered in 5 weeks — 1 week ahead of deadline',
      'Successfully pitched to 12 angel investors with interactive demo',
      'Raised INR 2.5 Crore in pre-seed funding within 3 months',
      'Onboarded 500+ beta users in first month post-launch',
      'Featured in YourStory and Inc42 tech publications',
      'Scaled from MVP to full product with our ongoing development support',
    ],
  },
  cta: {
    title: 'Ready to Build Your Startup MVP?',
    subtitle: 'Join 50+ startups that launched with NexGenAiTech as their technology partner. Get a free consultation and a detailed MVP proposal within 48 hours.',
  },
  breadcrumbs: [
    { label: 'Solutions', href: '/services' },
    { label: 'Solutions for Startups' },
  ],
}

// ─── Page ───────────────────────────────────────────────────────────────

export default function SolutionsForStartupsPage() {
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