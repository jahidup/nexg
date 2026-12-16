import { Metadata } from 'next'
import SeoPageClient, { SeoPageData } from '@/components/layout/SeoPageClient'

export const metadata: Metadata = {
  title: 'UI/UX Design Services India | Professional Design Agency | NexGenAiTech',
  description: 'NexGenAiTech offers professional UI/UX design services in India — wireframing, prototyping, design systems, mobile app design, website design, and user research for startups and enterprises.',
  keywords: 'UI UX design services India, UI design company, UX design agency, wireframing, prototyping, design systems, mobile app design, website design, user research, NexGenAiTech',
  alternates: { canonical: '/ui-ux-design-services' },
  openGraph: {
    title: 'UI/UX Design Services India | Professional Design Agency | NexGenAiTech',
    description: 'Professional UI/UX design services — wireframing, prototyping, design systems, and user research.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UI/UX Design Services India | NexGenAiTech',
    description: 'Professional UI/UX design for digital products.',
  },
}

const pageData: SeoPageData = {
  hero: {
    badge: 'UI/UX Design Services',
    title: 'UI/UX Design Agency India — Designs That Users Love, Businesses Trust',
    subtitle: 'NexGenAiTech delivers user-centered UI/UX design services — from research and wireframing to pixel-perfect interfaces and comprehensive design systems. We create digital experiences that are intuitive, beautiful, and built to convert.',
  },
  overview: {
    title: 'Design Is Not How It Looks — It\'s How It Works',
    description: `<p>In today's digital landscape, the quality of your user experience directly determines the success of your product. Users form an opinion about your app or website within the first 50 milliseconds — and if the design doesn't meet their expectations, they leave. Great UI/UX design isn't just about aesthetics; it's about creating experiences that are intuitive, efficient, and delightful.</p>
<p>At NexGenAiTech, we are a <strong>professional UI/UX design agency in India</strong> that combines deep user research with creative design thinking to deliver digital experiences that engage users, reduce friction, and drive conversions. Our design process is rooted in empathy — we put your users at the center of every decision.</p>
<p>Our UI/UX design services cover the complete design lifecycle — from <strong>user research, competitive analysis, and information architecture</strong> to <strong>wireframing, prototyping, visual design, and design system creation</strong>. We design for web, mobile, SaaS platforms, and enterprise applications — always with a mobile-first, accessibility-first approach.</p>
<p>Every design we create is backed by data and validated with real users. We don't rely on assumptions — we conduct usability testing, A/B testing, and iterative refinement to ensure our designs solve real user problems and achieve measurable business outcomes. Our designs are also developer-friendly, with clean specifications and handoff documentation that ensures pixel-perfect implementation.</p>
<p>With a portfolio spanning <strong>50+ design projects</strong> across industries — from consumer apps and e-commerce platforms to enterprise dashboards and SaaS products — NexGenAiTech brings the design expertise and process maturity that transforms good products into exceptional ones.</p>`,
    stats: [
      { value: '50+', label: 'Design Projects Delivered' },
      { value: '40%', label: 'User Engagement Increase' },
      { value: '60%', label: 'Task Completion Improvement' },
      { value: '98%', label: 'Client Satisfaction' },
    ],
    benefits: [
      'User-centered design backed by research, testing, and data-driven decisions',
      'Pixel-perfect UI design with consistent visual language and brand alignment',
      'Comprehensive design systems with reusable components for scalable, consistent products',
      'Mobile-first responsive design optimized for every screen size and device',
      'Accessibility-compliant designs following WCAG 2.1 guidelines for inclusive experiences',
      'Developer-friendly deliverables with detailed specifications, assets, and handoff documentation',
    ],
  },
  features: {
    title: 'Our UI/UX Design Services',
    description: 'Complete design solutions from research to pixel-perfect deliverables.',
    items: [
      { icon: 'Search', title: 'User Research & Discovery', description: 'In-depth user research including interviews, surveys, persona development, journey mapping, and competitive analysis — building a deep understanding of your users\' needs, behaviors, and pain points.' },
      { icon: 'PenTool', title: 'Information Architecture', description: 'Logical content structure, intuitive navigation hierarchies, user flow mapping, and site/app architecture — ensuring users can find what they need quickly and effortlessly.' },
      { icon: 'Hammer', title: 'Wireframing & Prototyping', description: 'Low-fidelity wireframes for layout and structure, followed by interactive high-fidelity prototypes using Figma — allowing stakeholders to experience the design before development begins.' },
      { icon: 'Palette', title: 'Visual UI Design', description: 'Stunning visual design with attention to typography, color theory, spacing, iconography, and micro-interactions — creating interfaces that are both beautiful and functional, aligned with your brand identity.' },
      { icon: 'Code', title: 'Design System Creation', description: 'Comprehensive design systems with reusable component libraries, style guides, token systems, and documentation — ensuring consistency and accelerating future design and development work.' },
      { icon: 'Smartphone', title: 'Mobile App Design', description: 'Native-quality mobile UI/UX design for iOS and Android — with thumb-friendly layouts, platform-specific conventions, smooth interactions, and designs optimized for small screens and touch interactions.' },
      { icon: 'Globe', title: 'Website & Web App Design', description: 'Responsive web design for corporate websites, landing pages, web applications, and SaaS platforms — with conversion-optimized layouts, clear CTAs, and engaging visual storytelling.' },
      { icon: 'Eye', title: 'Usability Testing & Optimization', description: 'Moderated and unmoderated usability testing with real users, heatmaps, session recordings, A/B testing, and iterative design optimization based on quantitative and qualitative data.' },
      { icon: 'Wrench', title: 'Design Handoff & QA', description: 'Detailed design specifications, redline documentation, asset export, developer handoff in Figma/Zeplin, and design QA during development to ensure pixel-perfect implementation.' },
    ],
  },
  technologies: {
    title: 'Design Tools We Master',
    description: 'Industry-standard design and collaboration tools for efficient workflows.',
    items: ['Figma', 'Framer', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'After Effects', 'Principle', 'InVision', 'Zeplin', 'Maze', 'Hotjar', 'Google Analytics', 'Miro', 'Notion', 'Jira', 'Storybook', 'Tailwind CSS', 'Design Tokens', 'Responsive Design'],
  },
  process: {
    title: 'Our UI/UX Design Process',
    description: 'A research-driven, iterative process that delivers exceptional user experiences.',
    steps: [
      { step: 1, title: 'Discovery & Research', description: 'We start by understanding your business, users, and goals. We conduct stakeholder interviews, user research, competitive analysis, and create user personas and journey maps to guide all design decisions.' },
      { step: 2, title: 'Wireframing & Architecture', description: 'We create low-fidelity wireframes, define information architecture, map user flows, and establish the structural foundation — ensuring optimal content organization and navigation.' },
      { step: 3, title: 'Interactive Prototyping', description: 'We build interactive high-fidelity prototypes in Figma that simulate the real user experience — allowing you to click through screens, test interactions, and validate the design before development.' },
      { step: 4, title: 'Visual Design & Branding', description: 'We apply your brand identity (or create one) with stunning visual design — selecting typography, colors, imagery, and micro-interactions that create a cohesive, memorable user experience.' },
      { step: 5, title: 'Testing & Iteration', description: 'We test the prototype with real users, gather feedback, analyze task completion rates and satisfaction scores, and iterate on the design until it achieves the desired usability metrics.' },
      { step: 6, title: 'Handoff & Implementation Support', description: 'We deliver comprehensive design specifications, component libraries, and asset packages — and provide design QA support during development to ensure pixel-perfect implementation.' },
    ],
  },
  industries: {
    title: 'Industries We Design For',
    description: 'UI/UX design solutions across diverse business sectors.',
    items: [
      { icon: 'ShoppingBag', name: 'E-Commerce', description: 'Product pages, checkout flows, storefronts' },
      { icon: 'HeartPulse', name: 'Healthcare', description: 'Patient portals, wellness apps, telehealth' },
      { icon: 'Landmark', name: 'FinTech', description: 'Banking apps, investment platforms, wallets' },
      { icon: 'GraduationCap', name: 'EdTech', description: 'Learning platforms, course interfaces' },
      { icon: 'Building2', name: 'SaaS & Enterprise', description: 'Dashboards, admin panels, onboarding' },
      { icon: 'Truck', name: 'Logistics', description: 'Tracking interfaces, booking systems' },
      { icon: 'Users', name: 'Social & Community', description: 'Social feeds, messaging, profiles' },
      { icon: 'Factory', name: 'Manufacturing', description: 'Inventory UIs, monitoring dashboards' },
    ],
  },
  whyChoose: {
    title: 'Why Choose NexGenAiTech for UI/UX Design',
    description: 'We create designs that users love and businesses profit from.',
    benefits: [
      { icon: 'Search', title: 'Research-Driven Design', description: 'Every design decision is backed by user research, data analysis, and usability testing — not assumptions or personal preferences. We design for your actual users, not hypothetical ones.' },
      { icon: 'Target', title: 'Conversion-Focused', description: 'We don\'t just make things pretty — we design for results. Every layout, CTA placement, and interaction is optimized to guide users toward conversion and reduce friction in the customer journey.' },
      { icon: 'Palette', title: 'Brand-Aligned Aesthetics', description: 'We create visually stunning designs that are perfectly aligned with your brand identity — from typography and color palettes to illustration styles and photography direction.' },
      { icon: 'Code', title: 'Developer-Friendly Deliverables', description: 'Our designs come with detailed specifications, component libraries, and design tokens that developers love — ensuring fast, accurate implementation with minimal back-and-forth.' },
      { icon: 'Eye', title: 'Accessibility & Inclusivity', description: 'We design for everyone — following WCAG 2.1 guidelines, supporting screen readers, ensuring keyboard navigation, and creating experiences that are inclusive for users of all abilities.' },
      { icon: 'Zap', title: 'Fast & Efficient Process', description: 'Our streamlined design process delivers results quickly — with weekly deliverables, regular feedback sessions, and agile iteration cycles that keep your project on track and on budget.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions About UI/UX Design',
    items: [
      { question: 'How much does UI/UX design cost in India?', answer: 'UI/UX design costs in India vary by project scope. A simple website or landing page design starts at ₹25,000–₹75,000. A complete mobile app design (research through final UI) ranges from ₹75,000–₹3,00,000. Complex enterprise/SaaS dashboard design can range from ₹2,00,000–₹8,00,000+. We provide detailed quotes after understanding your project requirements.' },
      { question: 'How long does the UI/UX design process take?', answer: 'A simple website design takes 2–3 weeks. A mobile app design typically takes 4–8 weeks including research, wireframing, prototyping, and visual design. Complex enterprise or SaaS platforms with multiple modules and user roles may take 8–16 weeks. We provide accurate timelines during the discovery phase.' },
      { question: 'What is the difference between UI and UX design?', answer: 'UX (User Experience) design focuses on the overall experience — how a product feels, flows, and functions. It includes user research, wireframing, information architecture, and usability testing. UI (User Interface) design focuses on the visual presentation — colors, typography, layouts, icons, and interactive elements. Great products need both — UX ensures it works well, UI ensures it looks and feels great.' },
      { question: 'Do you conduct user research before designing?', answer: 'Yes, user research is the foundation of our design process. We conduct stakeholder interviews, user interviews, surveys, competitive analysis, and create user personas and journey maps. This research guides every design decision and ensures we solve real user problems rather than relying on assumptions.' },
      { question: 'What tools do you use for UI/UX design?', answer: 'We primarily use Figma for all design work — wireframing, prototyping, visual design, and design systems. We also use tools like Maze for usability testing, Hotjar for behavior analytics, Miro for workshops and mind mapping, and Principle/After Effects for interaction animations.' },
      { question: 'Can you redesign my existing app or website?', answer: 'Absolutely. We specialize in UX redesigns — analyzing your existing product through heuristic evaluation, user testing, and analytics review to identify pain points and opportunities. We then create improved designs that enhance usability, modernize the visual experience, and improve conversion rates.' },
      { question: 'Do you create design systems?', answer: 'Yes, we build comprehensive design systems that include reusable component libraries, design tokens (colors, typography, spacing), icon sets, illustration guidelines, usage documentation, and Figma component libraries. Design systems ensure consistency across all product touchpoints and accelerate future development.' },
      { question: 'Do you provide design-to-development handoff?', answer: 'Yes, we provide thorough design handoff including annotated Figma files with specs, redline documentation, exported assets, interaction specifications, and developer documentation. We also offer design QA support during development to review implementations and ensure pixel-perfect accuracy.' },
      { question: 'Can you work with our existing brand guidelines?', answer: 'Yes, we work seamlessly with existing brand guidelines — incorporating your brand colors, typography, logo usage, tone of voice, and visual language into the design. If you don\'t have formal brand guidelines, we can help create them as part of the project.' },
      { question: 'How do you measure design success?', answer: 'We measure design success through both qualitative and quantitative metrics: task completion rates, time-on-task, error rates, user satisfaction scores (SUS, NPS), conversion rates, bounce rates, and engagement metrics. We set measurable KPIs at the project start and track them post-launch.' },
    ],
  },
  cta: {
    title: 'Ready to Transform Your User Experience?',
    subtitle: 'Get a free design consultation with our UX experts. We\'ll audit your current product, identify improvement opportunities, and propose a design strategy — no strings attached.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'UI/UX Design Services', href: '/ui-ux-design-services' },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'UI/UX Design Services',
  description: 'Professional UI/UX design services including user research, wireframing, prototyping, visual design, and design system creation.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.online',
    logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+918055698328', availableLanguage: ['English', 'Hindi'] },
  },
  serviceType: 'UI/UX Design',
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
    { '@type': 'ListItem', position: 3, name: 'UI/UX Design Services', item: 'https://nexgenaitech.online/ui-ux-design-services' },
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

export default function UiUxDesignServicesPage() {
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
