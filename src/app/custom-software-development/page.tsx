import { Metadata } from 'next'
import SeoPageClient, { SeoPageData } from '@/components/layout/SeoPageClient'

export const metadata: Metadata = {
  title: 'Custom Software Development Company India | Enterprise Solutions | NexGenAiTech',
  description: 'NexGenAiTech is a leading custom software development company in India building enterprise solutions including ERP, CRM, automation systems, and tailored business software for startups and enterprises.',
  keywords: 'custom software development India, enterprise software development, ERP development, CRM development, business automation software, custom application development, NexGenAiTech',
  alternates: { canonical: '/custom-software-development' },
  openGraph: {
    title: 'Custom Software Development Company India | Enterprise Solutions | NexGenAiTech',
    description: 'Build tailored enterprise software with NexGenAiTech. ERP, CRM, automation systems, and custom business applications.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development Company India | NexGenAiTech',
    description: 'Enterprise-grade custom software development.',
  },
}

const pageData: SeoPageData = {
  hero: {
    badge: 'Custom Software Development',
    title: 'Custom Software Development India — Enterprise Solutions Built for Your Business',
    subtitle: 'NexGenAiTech builds tailor-made enterprise software — ERP systems, CRM platforms, workflow automation tools, and custom business applications — designed to streamline operations, boost productivity, and drive growth. No off-the-shelf limitations.',
  },
  overview: {
    title: 'Software Built Around Your Business, Not the Other Way Around',
    description: `<p>Off-the-shelf software is designed for the masses — and that means it's never perfectly suited to your unique business processes, workflows, or growth objectives. Custom software development eliminates these limitations by building solutions that align precisely with how your business operates today and where you want it to grow tomorrow.</p>
<p>At NexGenAiTech, we are a <strong>leading custom software development company in India</strong> with deep expertise in building enterprise-grade software solutions that transform how businesses operate. From <strong>ERP and CRM systems</strong> to <strong>workflow automation, data management platforms, and industry-specific applications</strong> — we engineer software that becomes a competitive advantage.</p>
<p>Our development process is deeply collaborative. We begin by thoroughly understanding your business — your processes, pain points, integration requirements, scalability needs, and long-term vision. This understanding drives every architecture decision, feature prioritization, and UI design choice. The result is software that your team actually wants to use because it makes their jobs easier.</p>
<p>We use <strong>modern, proven technologies</strong> — React/Next.js, Node.js, Python, PostgreSQL, and cloud platforms (AWS, GCP) — to build scalable, maintainable, and secure software. Every solution includes comprehensive documentation, training materials, and knowledge transfer to ensure your team can fully leverage the new system.</p>
<p>With <strong>50+ custom software projects delivered</strong> for startups, SMEs, and enterprises across India and globally, NexGenAiTech has the experience and methodology to deliver complex software projects on time, within budget, and to the highest quality standards.</p>`,
    stats: [
      { value: '50+', label: 'Custom Projects Delivered' },
      { value: '30%', label: 'Operational Cost Reduction' },
      { value: '200+', label: 'Automated Workflows' },
      { value: '99.5%', label: 'System Uptime' },
    ],
    benefits: [
      'Fully customized to your unique business processes and workflows — no forced compromises',
      'Seamless integration with your existing tools, databases, and third-party systems',
      'Scalable architecture designed to grow with your business from startup to enterprise',
      'Comprehensive documentation, training, and knowledge transfer for your team',
      'Dedicated project manager with transparent progress reporting and agile delivery',
      'Post-launch maintenance, updates, and feature development support',
    ],
  },
  features: {
    title: 'Our Custom Software Development Services',
    description: 'Enterprise-grade software solutions tailored to your business requirements.',
    items: [
      { icon: 'Building2', title: 'ERP System Development', description: 'Custom Enterprise Resource Planning systems integrating finance, HR, inventory, procurement, and operations into a unified platform — replacing spreadsheets and disconnected tools.' },
      { icon: 'Users', title: 'CRM Platform Development', description: 'Tailored Customer Relationship Management systems with lead tracking, pipeline management, automated follow-ups, customer analytics, and integration with marketing and sales tools.' },
      { icon: 'Zap', title: 'Business Process Automation', description: 'Workflow automation tools that eliminate manual tasks, reduce errors, and accelerate processes — including document automation, approval workflows, data processing, and reporting automation.' },
      { icon: 'Database', title: 'Database & Data Management', description: 'Custom database solutions with data modeling, migration, ETL pipelines, real-time dashboards, reporting engines, and data governance frameworks for your critical business data.' },
      { icon: 'Server', title: 'API & Integration Development', description: 'Custom API development and third-party system integrations — connecting your software with CRMs, ERPs, payment gateways, communication tools, accounting software, and more.' },
      { icon: 'BarChart3', title: 'Analytics & Reporting Platforms', description: 'Business intelligence dashboards with real-time data visualization, KPI tracking, custom reports, drill-down analysis, and automated report generation and distribution.' },
      { icon: 'Lock', title: 'Security & Compliance Systems', description: 'Access control systems, audit logging, compliance tracking, security monitoring, and data protection solutions for regulated industries — healthcare, finance, and government.' },
      { icon: 'Cloud', title: 'Cloud Migration & Modernization', description: 'Legacy software modernization, cloud migration, microservices architecture, containerization, and DevOps automation to transform aging systems into modern, scalable platforms.' },
      { icon: 'Headphones', title: 'Support & Maintenance', description: 'Ongoing software maintenance including bug fixes, security patches, performance optimization, feature development, scaling support, and 24/7 technical assistance.' },
    ],
  },
  technologies: {
    title: 'Technologies for Custom Software',
    description: 'Enterprise-grade technologies proven for reliability, scalability, and performance.',
    items: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Django', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'Terraform', 'GraphQL', 'REST API', 'Prisma', 'Tailwind CSS', 'RabbitMQ', 'Apache Kafka'],
  },
  process: {
    title: 'Our Custom Software Development Process',
    description: 'A proven, transparent methodology for complex software projects.',
    steps: [
      { step: 1, title: 'Business Analysis & Requirements', description: 'We conduct in-depth workshops to understand your business processes, pain points, stakeholders, and requirements. We document everything in a detailed requirements specification and technical architecture document.' },
      { step: 2, title: 'System Architecture & Design', description: 'Our architects design the system — database schema, API structure, module breakdown, integration points, security model, and deployment strategy. We create wireframes and UI/UX mockups for approval.' },
      { step: 3, title: 'Iterative Development', description: 'We build in 2-week agile sprints, delivering working increments of the software. Each sprint includes development, code review, unit testing, and a demo for your feedback and approval.' },
      { step: 4, title: 'Integration & Testing', description: 'We integrate all modules, connect third-party systems, and conduct comprehensive testing — functional, performance, security, and user acceptance testing (UAT) with your team.' },
      { step: 5, title: 'Deployment & Training', description: 'We deploy to production, configure monitoring, and conduct training sessions for your team — including user manuals, video walkthroughs, and admin documentation.' },
      { step: 6, title: 'Maintenance & Evolution', description: 'Post-launch, we provide ongoing maintenance, bug fixes, security updates, performance optimization, and feature development — evolving the software as your business needs change.' },
    ],
  },
  industries: {
    title: 'Industries We Build Custom Software For',
    description: 'Tailored software solutions across diverse business sectors.',
    items: [
      { icon: 'Landmark', name: 'Finance & Banking', description: 'Trading platforms, loan management, compliance' },
      { icon: 'HeartPulse', name: 'Healthcare', description: 'Patient management, billing, diagnostics' },
      { icon: 'Factory', name: 'Manufacturing', description: 'Production tracking, inventory, quality control' },
      { icon: 'Truck', name: 'Logistics & Supply Chain', description: 'Fleet management, warehouse automation' },
      { icon: 'GraduationCap', name: 'Education', description: 'Student management, LMS, assessment tools' },
      { icon: 'Building2', name: 'Real Estate', description: 'Property management, CRM, listings platform' },
      { icon: 'Users', name: 'HR & Workforce', description: 'Payroll, attendance, performance management' },
      { icon: 'ShoppingBag', name: 'Retail & Wholesale', description: 'POS systems, distribution management' },
    ],
  },
  whyChoose: {
    title: 'Why Choose NexGenAiTech for Custom Software',
    description: 'We build software that solves real business problems and drives measurable results.',
    benefits: [
      { icon: 'Target', title: 'Business-First Approach', description: 'We don\'t just write code — we solve business problems. Every feature, every architecture decision is driven by your business objectives, not by technical preferences.' },
      { icon: 'Rocket', title: 'Agile & Transparent Process', description: '2-week sprints with regular demos, transparent progress tracking, and continuous feedback loops ensure you\'re always in control and the project stays on track.' },
      { icon: 'Server', title: 'Enterprise-Grade Architecture', description: 'Scalable, maintainable, and secure architecture designed to handle growth — with proper separation of concerns, modular design, and comprehensive error handling.' },
      { icon: 'Zap', title: 'Integration Expertise', description: 'Deep experience integrating custom software with existing systems — ERPs, CRMs, databases, APIs, and third-party services — with minimal disruption to operations.' },
      { icon: 'Headphones', title: 'Complete Ownership & Documentation', description: 'You own 100% of the source code and intellectual property. We provide comprehensive documentation, architecture diagrams, and knowledge transfer for full independence.' },
      { icon: 'Award', title: 'Proven Delivery Track Record', description: '50+ custom software projects successfully delivered with on-time performance and high client satisfaction. We have the experience to manage complex, multi-module enterprise projects.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions About Custom Software Development',
    items: [
      { question: 'How much does custom software development cost in India?', answer: 'Custom software development costs vary significantly based on complexity. Small business applications start at ₹2,00,000–₹5,00,000. Mid-size enterprise solutions with multiple modules cost ₹5,00,000–₹20,00,000. Complex enterprise platforms with advanced integrations and compliance requirements can range from ₹20,00,000–₹50,00,000+. We provide detailed estimates after thorough requirements analysis.' },
      { question: 'How long does custom software development take?', answer: 'Small applications with core functionality take 8–16 weeks. Mid-size enterprise solutions with multiple modules typically take 16–32 weeks. Complex enterprise platforms with extensive integrations, compliance, and custom workflows may take 32–52 weeks or more. We provide accurate timelines during the planning phase.' },
      { question: 'Do I own the source code of the custom software?', answer: 'Yes, absolutely. You own 100% of the source code, intellectual property, and all assets created during the project. We provide complete source code handover, documentation, and knowledge transfer upon project completion. There are no licensing fees or lock-in dependencies.' },
      { question: 'Can you integrate with our existing software systems?', answer: 'Yes, integration is one of our core strengths. We have extensive experience integrating custom software with existing ERPs, CRMs, databases, APIs, payment gateways, communication tools, accounting software, and other third-party systems. We use standard protocols (REST, GraphQL, SOAP, webhooks) for reliable integrations.' },
      { question: 'What is the difference between custom software and SaaS?', answer: 'Custom software is built specifically for your organization — tailored to your unique processes, hosted on your infrastructure, and fully owned by you. SaaS (Software as a Service) is a subscription-based product shared among multiple customers with standardized features. Custom software offers maximum flexibility and control, while SaaS offers faster deployment and lower upfront costs.' },
      { question: 'Do you provide training for our team?', answer: 'Yes, we provide comprehensive training as part of every project delivery. This includes user training sessions (in-person or virtual), administrator training, detailed user manuals, video walkthroughs, and FAQ documentation. We ensure your team is confident and capable of using the new software effectively.' },
      { question: 'What kind of ongoing support do you offer?', answer: 'We offer flexible support plans including bug fixes, security patches, performance monitoring, feature enhancements, scaling support, and 24/7 emergency response. Our support plans range from basic maintenance (bug fixes and updates) to comprehensive managed services (full ongoing development and operations).' },
      { question: 'Can you modernize our legacy software?', answer: 'Absolutely. We specialize in legacy software modernization — migrating old systems to modern technologies, refactoring monolithic applications into microservices, updating outdated UIs, migrating to cloud infrastructure, and improving performance and security while maintaining business continuity.' },
      { question: 'How do you ensure software quality?', answer: 'We follow a comprehensive quality assurance process including code reviews, unit testing, integration testing, performance testing, security testing, and user acceptance testing (UAT). We use automated testing tools, CI/CD pipelines, and follow coding standards and best practices to ensure consistent, high-quality software.' },
      { question: 'Can custom software scale with our business?', answer: 'Yes, scalability is a core design principle in every system we build. We use modular architecture, cloud-native infrastructure, database optimization, caching layers, and load balancing to ensure your software handles growth smoothly — from hundreds to millions of users without performance degradation.' },
    ],
  },
  cta: {
    title: 'Ready to Build Your Custom Software?',
    subtitle: 'Get a free consultation with our enterprise software experts. We\'ll analyze your requirements, propose the best architecture, and create a detailed project plan — no obligation.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Custom Software Development', href: '/custom-software-development' },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom Software Development',
  description: 'Enterprise-grade custom software development including ERP, CRM, automation systems, and business applications.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.online',
    logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+918055698328', availableLanguage: ['English', 'Hindi'] },
  },
  serviceType: 'Custom Software Development',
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
    { '@type': 'ListItem', position: 3, name: 'Custom Software Development', item: 'https://nexgenaitech.online/custom-software-development' },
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

export default function CustomSoftwareDevelopmentPage() {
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
