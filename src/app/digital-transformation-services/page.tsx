import { Metadata } from 'next'
import SeoPageClient, { SeoPageData } from '@/components/layout/SeoPageClient'

export const metadata: Metadata = {
  title: 'Digital Transformation Services India | Business Digitization | NexGenAiTech',
  description: 'NexGenAiTech offers comprehensive digital transformation services in India — cloud migration, process automation, legacy modernization, data analytics, and business digitization for enterprises.',
  keywords: 'digital transformation services India, business digitization, cloud migration services, process automation, legacy software modernization, digital strategy consulting, NexGenAiTech',
  alternates: { canonical: '/digital-transformation-services' },
  openGraph: {
    title: 'Digital Transformation Services India | Business Digitization | NexGenAiTech',
    description: 'Transform your business with digital innovation. Cloud migration, automation, and modernization services.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Transformation Services India | NexGenAiTech',
    description: 'End-to-end digital transformation for modern enterprises.',
  },
}

const pageData: SeoPageData = {
  hero: {
    badge: 'Digital Transformation Services',
    title: 'Digital Transformation Company India — Modernize, Automate, Accelerate',
    subtitle: 'NexGenAiTech helps enterprises embrace digital transformation — from cloud migration and legacy modernization to process automation and data-driven decision making. We turn digital ambition into business reality.',
  },
  overview: {
    title: 'Digital Transformation Is Not Optional — It\'s Essential',
    description: `<p>The business world is undergoing a fundamental shift. Organizations that embrace digital transformation gain a decisive competitive advantage — operating more efficiently, serving customers better, making data-driven decisions faster, and adapting to market changes more agility. Those that don't risk falling behind, no matter how established they are.</p>
<p>At NexGenAiTech, we are a <strong>leading digital transformation company in India</strong> that partners with enterprises to navigate their digital journey successfully. We don't just implement technology — we transform how your business operates, communicates, and delivers value. Our approach is holistic, covering strategy, technology, people, and processes.</p>
<p>Our digital transformation services span the full spectrum — from <strong>cloud migration and infrastructure modernization</strong> to <strong>process automation, data analytics, AI integration, and legacy system replacement</strong>. We work across industries including finance, healthcare, manufacturing, retail, education, and government — tailoring our approach to each organization's unique challenges and goals.</p>
<p>What sets NexGenAiTech apart is our <strong>pragmatic, results-driven approach</strong>. We don't pursue technology for technology's sake. Every recommendation is tied to measurable business outcomes — cost reduction, revenue growth, operational efficiency, customer satisfaction, or competitive advantage. We start with quick wins that demonstrate value and then progressively tackle more complex transformation initiatives.</p>
<p>With experience transforming <strong>50+ organizations</strong> and a team of digital strategy consultants, cloud architects, automation engineers, and data scientists — NexGenAiTech is the digital transformation partner that delivers real, lasting business impact.</p>`,
    stats: [
      { value: '50+', label: 'Organizations Transformed' },
      { value: '30%', label: 'Cost Reduction Achieved' },
      { value: '3X', label: 'Process Efficiency Gains' },
      { value: '90%', label: 'Project Success Rate' },
    ],
    benefits: [
      'Comprehensive digital strategy aligned with your business goals and industry context',
      'Phased transformation roadmap with quick wins and long-term initiatives',
      'Minimal disruption to ongoing operations during migration and modernization',
      'Change management support including training, documentation, and stakeholder communication',
      'Measurable ROI tracking with clear KPIs and progress dashboards',
      'Post-transformation optimization and continuous improvement support',
    ],
  },
  features: {
    title: 'Our Digital Transformation Services',
    description: 'End-to-end services to modernize, automate, and digitize your business.',
    items: [
      { icon: 'Lightbulb', title: 'Digital Strategy Consulting', description: 'We develop comprehensive digital transformation roadmaps — assessing your current digital maturity, identifying opportunities, defining priorities, and creating actionable strategies with clear timelines and ROI projections.' },
      { icon: 'Cloud', title: 'Cloud Migration & Infrastructure', description: 'We migrate your on-premise infrastructure to AWS, GCP, or Azure — including application migration, database migration, cloud-native architecture, cost optimization, and hybrid/multi-cloud strategies.' },
      { icon: 'Zap', title: 'Business Process Automation', description: 'We automate repetitive, error-prone manual processes using RPA (Robotic Process Automation), workflow engines, custom scripts, and AI-powered automation — reducing costs and accelerating operations by 3-10x.' },
      { icon: 'Database', title: 'Data Analytics & BI', description: 'We build data pipelines, data warehouses, and business intelligence dashboards that transform raw data into actionable insights — enabling data-driven decision making across your organization.' },
      { icon: 'Wrench', title: 'Legacy System Modernization', description: 'We modernize aging software systems — migrating from legacy frameworks to modern tech stacks, refactoring monoliths into microservices, and upgrading outdated databases and infrastructure.' },
      { icon: 'Brain', title: 'AI & Machine Learning Integration', description: 'We integrate AI capabilities into your existing business processes — from intelligent document processing and chatbots to predictive analytics and automated decision systems.' },
      { icon: 'Globe', title: 'Digital Customer Experience', description: 'We redesign your customer-facing digital touchpoints — websites, mobile apps, self-service portals — creating seamless, omnichannel experiences that delight customers and increase satisfaction.' },
      { icon: 'Shield', title: 'Cybersecurity & Compliance', description: 'We strengthen your digital security posture — implementing zero-trust architecture, security monitoring, compliance frameworks (SOC 2, GDPR, HIPAA), penetration testing, and incident response planning.' },
      { icon: 'Users', title: 'Change Management & Training', description: 'We manage the human side of transformation — stakeholder engagement, communication plans, training programs, and adoption tracking — ensuring your team embraces new tools and processes.' },
    ],
  },
  technologies: {
    title: 'Digital Transformation Technologies',
    description: 'Proven technologies driving successful digital transformations.',
    items: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Python', 'Node.js', 'React', 'Next.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Apache Kafka', 'Power BI', 'Tableau', 'Zapier', 'UiPath', 'OpenAI', 'LangChain'],
  },
  process: {
    title: 'Our Digital Transformation Process',
    description: 'A structured, phased approach that minimizes risk and maximizes impact.',
    steps: [
      { step: 1, title: 'Digital Maturity Assessment', description: 'We assess your current digital capabilities — technology stack, processes, data infrastructure, talent, and culture — identifying strengths, gaps, and transformation opportunities across your organization.' },
      { step: 2, title: 'Strategy & Roadmap Creation', description: 'We develop a comprehensive digital transformation strategy with prioritized initiatives, timelines, resource requirements, and ROI projections — aligned with your business objectives and budget constraints.' },
      { step: 3, title: 'Quick Wins & Pilot Projects', description: 'We implement high-impact, low-risk initiatives first — demonstrating value, building confidence, and creating momentum. These quick wins generate measurable results within 4-8 weeks.' },
      { step: 4, title: 'Core Transformation Execution', description: 'We execute the major transformation initiatives — cloud migration, system modernization, process automation, and analytics implementation — following agile methodology with regular checkpoints and adjustments.' },
      { step: 5, title: 'Integration & Change Management', description: 'We integrate new systems with existing operations, manage organizational change, train teams, and ensure smooth adoption — minimizing disruption while maximizing the transformation\'s impact.' },
      { step: 6, title: 'Optimization & Scaling', description: 'Post-transformation, we continuously optimize performance, scale infrastructure, add new capabilities, and evolve the digital strategy — ensuring your organization stays ahead in an ever-changing digital landscape.' },
    ],
  },
  industries: {
    title: 'Industries We Transform Digitally',
    description: 'Tailored digital transformation across diverse industry sectors.',
    items: [
      { icon: 'Landmark', name: 'Banking & Finance', description: 'Core banking, digital lending, compliance' },
      { icon: 'HeartPulse', name: 'Healthcare', description: 'EHR, telemedicine, patient engagement' },
      { icon: 'Factory', name: 'Manufacturing', description: 'IoT, smart factory, predictive maintenance' },
      { icon: 'Truck', name: 'Logistics', description: 'Supply chain visibility, route optimization' },
      { icon: 'ShoppingBag', name: 'Retail & E-Commerce', description: 'Omnichannel, personalization, inventory' },
      { icon: 'GraduationCap', name: 'Education', description: 'Digital classrooms, LMS, analytics' },
      { icon: 'Building2', name: 'Real Estate', description: 'PropTech, virtual tours, CRM digitization' },
      { icon: 'Users', name: 'Government & Public Sector', description: 'E-governance, digital services, automation' },
    ],
  },
  whyChoose: {
    title: 'Why Choose NexGenAiTech for Digital Transformation',
    description: 'We deliver transformation that creates real, measurable business impact.',
    benefits: [
      { icon: 'Target', title: 'Business-Outcome Focus', description: 'Every transformation initiative is tied to measurable business outcomes — cost reduction, revenue growth, efficiency gains, or customer satisfaction improvements. We don\'t pursue technology for its own sake.' },
      { icon: 'Zap', title: 'Phased, Low-Risk Approach', description: 'We start with quick wins that deliver immediate value, then progressively tackle more complex initiatives. This phased approach minimizes risk, builds confidence, and ensures continuous ROI throughout the transformation journey.' },
      { icon: 'Users', title: 'Change Management Expertise', description: 'Technology is only half the battle. We manage the human side of transformation — training teams, communicating changes, addressing resistance, and ensuring adoption — so new systems and processes actually get used.' },
      { icon: 'BarChart3', title: 'Data-Driven Decisions', description: 'We build analytics capabilities that enable data-driven decision making across your organization — transforming gut-feel management into evidence-based leadership with real-time dashboards and automated reporting.' },
      { icon: 'Shield', title: 'Security & Compliance', description: 'Security is embedded in every transformation initiative. We implement zero-trust architecture, compliance frameworks, continuous monitoring, and incident response — protecting your digital assets throughout the transformation.' },
      { icon: 'Headphones', title: 'Long-Term Partnership', description: 'Digital transformation is not a one-time project — it\'s an ongoing journey. We offer long-term partnership models with dedicated teams, continuous optimization, and strategic technology advisory as your organization evolves.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions About Digital Transformation',
    items: [
      { question: 'What is digital transformation and why does my business need it?', answer: 'Digital transformation is the integration of digital technology into all areas of a business, fundamentally changing how it operates and delivers value to customers. It encompasses cloud migration, process automation, data analytics, AI integration, and modernizing legacy systems. Your business needs it to stay competitive, improve efficiency, reduce costs, enhance customer experience, and enable data-driven decision making.' },
      { question: 'How much does digital transformation cost?', answer: 'Digital transformation costs vary widely based on scope. A focused automation project might cost ₹2,00,000–₹5,00,000. A department-level digital initiative ranges from ₹5,00,000–₹20,00,000. A comprehensive enterprise-wide transformation can range from ₹20,00,000–₹1,00,00,000+. We provide detailed assessments and phased roadmaps with clear cost estimates and ROI projections.' },
      { question: 'How long does a digital transformation take?', answer: 'Digital transformation timelines depend on scope. A focused automation project takes 8–12 weeks. A department-level initiative takes 3–6 months. A comprehensive enterprise transformation is typically an 12–24 month journey with multiple phases. We always start with quick wins that deliver value within weeks, building momentum for larger initiatives.' },
      { question: 'How do you minimize disruption during transformation?', answer: 'We use a phased approach with minimal disruption — implementing changes incrementally, running new systems in parallel with existing ones during transition, scheduling migrations during low-traffic periods, and providing comprehensive training and support. Our change management process ensures smooth adoption with minimal operational impact.' },
      { question: 'What industries benefit most from digital transformation?', answer: 'Every industry benefits from digital transformation, but the highest impact is typically in sectors with heavy manual processes, legacy systems, or data-intensive operations — finance, healthcare, manufacturing, logistics, retail, and government. These industries see dramatic improvements in efficiency, accuracy, customer experience, and decision making.' },
      { question: 'Do you help with cloud migration?', answer: 'Yes, cloud migration is one of our core digital transformation services. We handle assessment, planning, migration execution, and optimization for AWS, Google Cloud, and Azure — including application rehosting, replatforming, refactoring, database migration, and hybrid cloud strategies.' },
      { question: 'Can you automate our business processes?', answer: 'Absolutely. We analyze your existing workflows, identify automation opportunities, and implement automation solutions using RPA tools, custom scripts, workflow engines, and AI. Common automation targets include data entry, report generation, approval workflows, invoice processing, and customer onboarding — typically achieving 3-10x efficiency gains.' },
      { question: 'What if our employees resist the changes?', answer: 'Change resistance is natural and we plan for it. Our change management approach includes stakeholder engagement from day one, clear communication about benefits, hands-on training programs, designated change champions within your organization, feedback mechanisms, and gradual rollout with ample support. We have successfully navigated change management in 50+ organizations.' },
      { question: 'How do you measure digital transformation success?', answer: 'We establish clear KPIs at the project start — operational efficiency metrics (process time, error rates), financial metrics (cost savings, revenue impact), customer metrics (satisfaction, retention), and employee metrics (adoption rates, productivity). We track these through dashboards and regular business reviews, adjusting strategy as needed.' },
      { question: 'Do you provide post-transformation support?', answer: 'Yes, we offer comprehensive post-transformation support including system monitoring, performance optimization, security updates, feature enhancements, user support, and strategic technology advisory. Digital transformation is an ongoing journey, and we remain your long-term partner for continuous improvement and evolution.' },
    ],
  },
  cta: {
    title: 'Ready to Transform Your Business Digitally?',
    subtitle: 'Get a free digital maturity assessment. Our consultants will evaluate your current state, identify opportunities, and create a transformation roadmap — no obligation.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Digital Transformation', href: '/digital-transformation-services' },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Digital Transformation Services',
  description: 'Comprehensive digital transformation services including cloud migration, process automation, legacy modernization, and data analytics.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.online',
    logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+918055698328', availableLanguage: ['English', 'Hindi'] },
  },
  serviceType: 'Digital Transformation',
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
    { '@type': 'ListItem', position: 3, name: 'Digital Transformation Services', item: 'https://nexgenaitech.online/digital-transformation-services' },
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

export default function DigitalTransformationServicesPage() {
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
