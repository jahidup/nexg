import {
  Brain, Globe, Smartphone, Code, Palette, Server, Shield,
  HeartPulse, Landmark, ShoppingBag, GraduationCap,
  Truck, Building2, Factory, Share2,
  Search, PenTool, Hammer, TestTube2, Rocket, Wrench,
  Target, TrendingUp, Zap, Users, Star, Clock, Award,
  Eye, Lightbulb, BarChart3, Lock, Headphones,
  Bot, MessageSquare, Workflow, Boxes, Sparkles, Cpu, Database, Cloud,
  Network, GitBranch, Layers, LineChart, MessagesSquare, Cog,
} from 'lucide-react'

// ─── Core Constants ──────────────────────────────────────────────────────────

export const LOGO_URL = 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png'
export const WA_NUMBER = '918055698328'
export const WA_LINK = `https://wa.me/${WA_NUMBER}`
export const FOUNDER_AVATAR = 'https://res.cloudinary.com/dg6bvfken/image/upload/v1781889322/sankalp-pathshala/student-profiles/NexGenAiTech-Founder-Jahid_onqv8z.jpg'

// ─── Navigation ──────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/industries' },
  { label: 'Industries', href: '/industries' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Insights', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

// Dropdown groups used by the premium header (desktop). Each group renders a
// flyout panel of related links.
export const NAV_GROUPS: {
  label: string
  href: string
  items: { label: string; href: string; desc: string }[]
}[] = [
  {
    label: 'Services',
    href: '/services',
    items: [
      { label: 'AI & Machine Learning', href: '/services/ai-development', desc: 'Custom models, NLP, vision & predictive analytics' },
      { label: 'Custom Software', href: '/services/custom-software-development', desc: 'Workflow automation & enterprise platforms' },
      { label: 'Web & App Development', href: '/services/full-stack-web-development', desc: 'Next.js, React Native & PWAs' },
      { label: 'SaaS Products', href: '/services/saas-development', desc: 'Multi-tenant systems & subscription billing' },
      { label: 'UI/UX Design', href: '/services/ui-ux-design', desc: 'Research-driven product design' },
      { label: 'Mobile Apps', href: '/services/mobile-app-development', desc: 'Cross-platform iOS & Android' },
    ],
  },
  {
    label: 'Solutions',
    href: '/industries',
    items: [
      { label: 'For Startups', href: '/solutions-for-startups', desc: 'MVPs that validate fast' },
      { label: 'For Healthcare', href: '/solutions-for-healthcare', desc: 'Telemedicine & EHR' },
      { label: 'For E-Commerce', href: '/solutions-for-ecommerce', desc: 'AI storefronts & pricing' },
      { label: 'For Education', href: '/solutions-for-schools', desc: 'LMS & adaptive learning' },
      { label: 'For Coaching Centers', href: '/solutions-for-coaching-centers', desc: 'Admissions & analytics' },
      { label: 'For NGOs', href: '/solutions-for-ngos', desc: 'Donor & impact platforms' },
    ],
  },
]

export const OFFERS_NAV = [
  { label: 'Offers & Packages', href: '/offers' },
  { label: 'Process', href: '/process' },
  { label: 'AI Chat', href: '/ai-chat' },
]

// ─── Stats ────────────────────────────────────────────────────────────────────

export const STATS = [
  { label: 'Projects Delivered', value: 50, suffix: '+' },
  { label: 'Clients Worldwide', value: 100, suffix: '+' },
  { label: 'Support Availability', value: 24, suffix: '/7' },
  { label: 'Years of Expertise', value: 2, suffix: '+' },
]

// ─── Services (Preview — Homepage) ───────────────────────────────────────────

export const FEATURED_SERVICES = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Build intelligent solutions with machine learning, deep learning, NLP, and computer vision to automate and scale your business operations with cutting-edge AI.',
  },
  {
    icon: Globe,
    title: 'Full-Stack Web Development',
    desc: 'Create stunning, responsive, and high-performance websites and web applications using the latest frameworks — from landing pages to enterprise platforms.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Develop cross-platform mobile applications for iOS and Android that deliver seamless user experiences, high engagement, and robust performance.',
  },
]

// ─── Services (Full — Services Page) ─────────────────────────────────────────

export const SERVICES_DATA = [
  {
    icon: Brain,
    title: 'AI & Machine Learning Development',
    desc: 'Leverage the transformative power of artificial intelligence and machine learning to build intelligent solutions that automate processes, predict outcomes, and create deeply personalized experiences for your users. Our AI engineers work with cutting-edge models and frameworks to deliver production-ready systems.',
    features: ['Custom Machine Learning Models', 'Deep Learning & Neural Networks', 'Natural Language Processing (NLP)', 'Computer Vision & Image Recognition', 'Predictive Analytics & Forecasting', 'AI Chatbots & Virtual Assistants', 'Recommendation Engines', 'AI Model Fine-Tuning & Optimization'],
    tech: ['Python', 'TensorFlow', 'PyTorch', 'scikit-learn', 'OpenAI', 'Hugging Face', 'LangChain', 'FastAPI'],
  },
  {
    icon: Globe,
    title: 'Full-Stack Web Development',
    desc: 'Build modern, responsive, and scalable web applications using the latest technologies and best practices. From stunning marketing websites to complex enterprise platforms and real-time dashboards, we deliver exceptional digital experiences that perform flawlessly at scale.',
    features: ['Custom Web Applications', 'Progressive Web Apps (PWA)', 'E-commerce Platforms', 'Content Management Systems', 'REST & GraphQL API Development', 'Real-Time Applications (WebSocket)', 'Performance Optimization & Caching', 'SEO & Core Web Vitals'],
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Redis'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Create stunning cross-platform and native mobile applications that your users will love. We focus on performance, intuitive UX, and reliable functionality — delivering apps that drive engagement and retention from day one.',
    features: ['Cross-Platform Apps (React Native/Flutter)', 'Native iOS & Android Development', 'UI/UX Design & Prototyping', 'Push Notifications & Deep Linking', 'Offline-First Functionality', 'App Store Optimization (ASO)', 'In-App Purchases & Subscriptions', 'Analytics & Crash Reporting'],
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Expo', 'Redux', 'GraphQL'],
  },
  {
    icon: Server,
    title: 'SaaS Product Development',
    desc: 'Design and build Software-as-a-Service products from concept to launch and beyond. We architect multi-tenant systems, implement subscription billing, and create the scalable cloud infrastructure your SaaS needs to grow from MVP to millions of users.',
    features: ['Multi-Tenant Architecture', 'Subscription Billing (Stripe/Paddle)', 'Admin Dashboards & Analytics', 'API-First Product Design', 'Cloud Deployment & CI/CD', 'Role-Based Access Control', 'Tenant Isolation & Data Security', 'White-Label & Custom Branding'],
    tech: ['AWS', 'Docker', 'Stripe', 'PostgreSQL', 'Redis', 'Kubernetes', 'Terraform', 'Next.js'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Create beautiful, intuitive, and accessible user interfaces that delight users and drive conversions. Our design process is rooted in user research, data-driven decisions, and iterative testing — ensuring every pixel serves a purpose.',
    features: ['User Research & Persona Development', 'Wireframing & Interactive Prototyping', 'Design Systems & Component Libraries', 'Responsive & Mobile-First Design', 'Accessibility (WCAG 2.1 AA)', 'Micro-Interactions & Animations', 'Usability Testing & A/B Testing', 'Brand Identity & Visual Design'],
    tech: ['Figma', 'Adobe XD', 'Framer', 'Tailwind CSS', 'Storybook', 'Lottie', 'Maze', 'Hotjar'],
  },
  {
    icon: Code,
    title: 'Custom Software Development',
    desc: 'Build tailor-made software solutions that address your unique business challenges. From workflow automation tools to enterprise platforms and third-party integrations, we bring your vision to life with clean, maintainable, and scalable code.',
    features: ['Custom Business Applications', 'Workflow Automation Tools', 'Legacy System Modernization', 'Third-Party API Integrations', 'Data Migration & ETL Pipelines', 'Technical Consulting & Architecture', 'DevOps & Infrastructure Setup', 'Ongoing Maintenance & Support'],
    tech: ['Python', 'Java', 'Go', 'React', 'Node.js', 'Microservices', 'gRPC', 'Docker'],
  },
]

// ─── Industries (Preview — Homepage) ─────────────────────────────────────────

export const INDUSTRIES_PREVIEW = [
  { icon: HeartPulse, title: 'Healthcare', desc: 'AI diagnostics, patient management, telemedicine platforms, and EHR integration systems.' },
  { icon: Landmark, title: 'Fintech', desc: 'Payment processing, fraud detection, robo-advisors, and blockchain-based financial solutions.' },
  { icon: ShoppingBag, title: 'E-Commerce', desc: 'Smart storefronts, AI recommendation engines, inventory management, and dynamic pricing.' },
  { icon: GraduationCap, title: 'Education', desc: 'E-learning platforms, adaptive learning systems, student analytics, and AI-powered tutoring.' },
]

// ─── Industries (Full — Industries Page) ─────────────────────────────────────

export const ALL_INDUSTRIES = [
  {
    icon: HeartPulse,
    title: 'Healthcare & Life Sciences',
    desc: 'We develop AI-powered diagnostic tools, patient management systems, telemedicine platforms, and electronic health record (EHR) integrations that improve patient outcomes and streamline clinical workflows. Our solutions comply with healthcare data standards and prioritize patient privacy.',
    uses: ['AI Diagnostics & Imaging', 'Patient Portals & Management', 'Telemedicine Platforms', 'EHR/EMR Integration', 'Clinical Decision Support', 'Healthcare Analytics'],
  },
  {
    icon: Landmark,
    title: 'Fintech & Banking',
    desc: 'From payment processing systems and fraud detection algorithms to robo-advisors and blockchain solutions, we build secure, scalable financial technology that meets regulatory compliance requirements while delivering exceptional user experiences.',
    uses: ['Payment Gateways & Processing', 'Fraud Detection & Prevention', 'Robo-Advisors & Wealth Management', 'Regulatory Compliance Tools', 'Blockchain & DeFi Solutions', 'Credit Scoring Models'],
  },
  {
    icon: ShoppingBag,
    title: 'E-Commerce & Retail',
    desc: 'We build intelligent e-commerce platforms with AI-driven recommendation engines, dynamic pricing systems, inventory management, and multi-channel selling capabilities that maximize conversions and customer lifetime value.',
    uses: ['AI-Powered Search & Discovery', 'Personalized Recommendations', 'Inventory & Supply Chain AI', 'Dynamic Pricing Engines', 'Multi-Channel Selling', 'Customer Analytics & Segmentation'],
  },
  {
    icon: GraduationCap,
    title: 'Education & EdTech',
    desc: 'Our e-learning solutions include adaptive learning platforms, student analytics dashboards, AI tutoring systems, and comprehensive learning management systems (LMS) that enhance educational outcomes at every level.',
    uses: ['E-Learning Platforms', 'Adaptive Learning Systems', 'Student Analytics Dashboards', 'AI Tutoring & Assessment', 'Learning Management Systems', 'Course Marketplace Platforms'],
  },
  {
    icon: Truck,
    title: 'Logistics & Supply Chain',
    desc: 'We optimize logistics operations with route optimization algorithms, fleet management systems, supply chain analytics, warehouse automation tools, and real-time tracking platforms that reduce costs and improve delivery times.',
    uses: ['Route Optimization AI', 'Fleet Management & Tracking', 'Supply Chain Analytics', 'Warehouse Automation', 'Demand Forecasting', 'Last-Mile Delivery Solutions'],
  },
  {
    icon: Building2,
    title: 'Real Estate & PropTech',
    desc: 'From AI-powered property valuation and virtual tour platforms to lead management CRM and market analysis tools, we build technology that modernizes real estate operations and enhances the property discovery experience.',
    uses: ['AI Property Valuation', 'Virtual Tour Platforms', 'Lead Management CRM', 'Market Analysis Tools', 'Document Automation', 'Property Listing Portals'],
  },
  {
    icon: Factory,
    title: 'Manufacturing & Industry 4.0',
    desc: 'We help manufacturers embrace Industry 4.0 with predictive maintenance systems, quality control automation, supply chain optimization, IoT integration, and production analytics dashboards that drive efficiency and reduce downtime.',
    uses: ['Predictive Maintenance', 'Quality Control Automation', 'IoT Integration & Monitoring', 'Production Analytics', 'Supply Chain Optimization', 'Digital Twin Systems'],
  },
  {
    icon: Share2,
    title: 'Social Media & Digital Marketing',
    desc: 'We build content recommendation engines, sentiment analysis tools, user engagement analytics platforms, automated moderation systems, and social listening tools that help brands understand and engage their audiences at scale.',
    uses: ['Content Recommendation AI', 'Sentiment Analysis', 'User Engagement Analytics', 'Automated Content Moderation', 'Social Listening Tools', 'Influencer Marketing Platforms'],
  },
]

// ─── Process ──────────────────────────────────────────────────────────────────

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Strategy',
    desc: 'We begin every project with a deep-dive discovery phase. We analyze your business goals, target audience, competitive landscape, and technical requirements to define a comprehensive project roadmap. This includes stakeholder interviews, market research, and feasibility studies to ensure we\'re solving the right problems with the right technology.',
    icon: Search,
  },
  {
    num: '02',
    title: 'Design & Prototyping',
    desc: 'Our design team creates detailed wireframes, interactive prototypes, and visual designs that align with your brand identity and user expectations. We follow a user-centered design process with iterative feedback loops, ensuring every screen and interaction is thoughtfully crafted before a single line of code is written.',
    icon: PenTool,
  },
  {
    num: '03',
    title: 'Development & Engineering',
    desc: 'Our engineers build your solution using cutting-edge technologies with clean, maintainable, and well-documented code. We follow agile sprints with regular demos and feedback sessions, ensuring the development stays aligned with your vision. Every feature is built with scalability, security, and performance in mind from day one.',
    icon: Hammer,
  },
  {
    num: '04',
    title: 'Testing & Quality Assurance',
    desc: 'Rigorous multi-layer QA testing ensures your product is bug-free, performant, and ready for the real world. This includes unit testing, integration testing, end-to-end testing, performance benchmarking, security audits, accessibility testing, and cross-browser/device compatibility verification.',
    icon: TestTube2,
  },
  {
    num: '05',
    title: 'Deployment & Launch',
    desc: 'We deploy your solution to production with battle-tested CI/CD pipelines, ensuring a smooth, zero-downtime launch. Our deployment process includes staging environment validation, DNS configuration, SSL setup, CDN optimization, monitoring setup, and a comprehensive launch checklist review.',
    icon: Rocket,
  },
  {
    num: '06',
    title: 'Maintenance & Growth',
    desc: 'Post-launch, we provide continuous support, performance monitoring, bug fixes, and feature enhancements to keep your solution running at peak performance. We also provide analytics insights, growth recommendations, and technical consulting to help your product evolve with your business.',
    icon: Wrench,
  },
]

// ─── Offers ──────────────────────────────────────────────────────────────────

export const OFFER_PACKAGES = [
  {
    featured: true,
    title: 'Professional Website',
    originalPrice: '₹7,999',
    discountedPrice: '₹2,999',
    description: 'Complete responsive website with modern professional design, SEO optimization, and mobile-first approach. Perfect for businesses establishing their online presence with a premium look.',
    features: [
      'Up to 5 Pages',
      'Responsive Design (All Devices)',
      'Contact Form Integration',
      'SEO Optimization',
      'Mobile-First Development',
      'SSL Certificate',
      '1 Month Free Support',
      'Social Media Integration',
      'Performance Optimization',
      'Google Analytics Setup',
    ],
    tag: 'BEST SELLER',
  },
  {
    featured: false,
    title: 'Startup Package',
    originalPrice: '₹19,999',
    discountedPrice: '₹9,999',
    description: 'Essential digital solutions for startups including a multi-page website, mobile app wireframe, basic SEO setup, and brand identity assets to kickstart your digital journey with confidence.',
    features: [
      '5-8 Page Website',
      'Mobile App UI Design',
      'Basic SEO Setup',
      'Google Analytics',
      'Logo Design',
      '3 Months Free Support',
      'Social Media Setup',
      'Business Email Setup',
      'Domain Guidance',
    ],
    tag: 'POPULAR',
  },
  {
    featured: false,
    title: 'Business Package',
    originalPrice: '₹49,999',
    discountedPrice: '₹24,999',
    description: 'Comprehensive business solution with an advanced multi-page website, custom features, CMS integration, and ongoing optimization designed for growing businesses that need a robust online presence.',
    features: [
      '10-15 Page Website',
      'CMS Integration',
      'Advanced SEO Strategy',
      'Performance Optimization',
      'Analytics Dashboard',
      '6 Months Free Support',
      'Third-Party API Integration',
      'Backup & Security Suite',
      'Custom Features',
    ],
    tag: 'VALUE',
  },
  {
    featured: false,
    title: 'Enterprise Package',
    originalPrice: '₹99,999',
    discountedPrice: '₹49,999',
    description: 'Full-scale enterprise solution with custom software development, AI integration, dedicated account management, and comprehensive digital transformation — built for businesses ready to dominate their market.',
    features: [
      'Unlimited Pages',
      'Custom Software Development',
      'AI/ML Integration',
      'Dedicated Account Manager',
      'SaaS-Ready Architecture',
      '12 Months Free Support',
      'Priority Response (< 2hr)',
      'Custom Analytics Dashboard',
      'Multi-Team Collaboration',
    ],
    tag: 'PREMIUM',
  },
]

export const OFFER_BUNDLES = [
  {
    icon: Brain,
    title: 'AI Solution Bundles',
    desc: 'Combine AI development with web or mobile apps for a complete intelligent solution. Includes AI chatbot, recommendation engine, predictive analytics, and a custom analytics dashboard — all integrated seamlessly.',
  },
  {
    icon: Globe,
    title: 'Website Development Bundles',
    desc: 'Get a professional multi-page website with advanced SEO, Google Analytics integration, CMS for easy content management, and 6 months of priority support. Everything you need to establish a powerful online presence.',
  },
  {
    icon: Server,
    title: 'SaaS Launch Packages',
    desc: 'End-to-end SaaS product launch: system architecture design, full-stack development, Stripe billing integration, cloud deployment, CI/CD pipeline setup, and 3 months of dedicated post-launch support.',
  },
]

// ─── Skills / Technologies ───────────────────────────────────────────────────

export const SKILLS = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'TensorFlow',
  'PyTorch', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes',
  'Flutter', 'React Native', 'Tailwind CSS', 'Figma', 'Git', 'GraphQL',
  'REST APIs', 'Redis', 'Firebase', 'OpenAI', 'LangChain', 'Prisma',
  'Go', 'Java', 'Stripe', 'Vercel', 'Supabase', 'Elasticsearch',
]

// ─── About Page Content ──────────────────────────────────────────────────────

export const CORE_VALUES = [
  {
    icon: Target,
    title: 'Client-First Approach',
    desc: 'Every decision we make is guided by our clients\' business goals. We don\'t just build software — we build solutions that drive measurable results and real business growth.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation-Driven',
    desc: 'We stay at the forefront of technology, continuously exploring new tools, frameworks, and methodologies to deliver solutions that give our clients a competitive edge.',
  },
  {
    icon: Shield,
    title: 'Quality Without Compromise',
    desc: 'Every line of code we write undergoes rigorous review and testing. We believe that quality is non-negotiable, and we hold ourselves to the highest industry standards.',
  },
  {
    icon: Eye,
    title: 'Transparency & Trust',
    desc: 'We maintain open communication throughout every project. Regular updates, honest timelines, and clear documentation build the trust that long-term partnerships are built on.',
  },
  {
    icon: Zap,
    title: 'Agile & Adaptive',
    desc: 'Our agile methodology allows us to adapt quickly to changing requirements, ensuring your project stays on track even when priorities shift or new opportunities emerge.',
  },
  {
    icon: Users,
    title: 'Collaborative Spirit',
    desc: 'We work as an extension of your team. Your domain expertise combined with our technical skills creates solutions that are both technically excellent and business-relevant.',
  },
]

export const WHY_CHOOSE_US = [
  { icon: Shield, title: 'Quality Assurance', desc: 'Every project undergoes rigorous multi-layer testing, code reviews, and performance audits to ensure the highest quality standards. We follow industry best practices and maintain comprehensive test coverage.' },
  { icon: Zap, title: 'Fast Delivery', desc: 'Agile methodology with 2-week sprints ensures rapid development and on-time delivery without compromising quality. Regular demos keep you informed and in control throughout the process.' },
  { icon: Users, title: 'Dedicated Team', desc: 'A dedicated team of senior engineers, designers, and project managers who understand your vision and work tirelessly to achieve it. No juniors learning on your project.' },
  { icon: Star, title: 'Proven Track Record', desc: '100+ satisfied clients and 50+ successfully delivered projects across healthcare, fintech, e-commerce, education, and more. Our portfolio speaks for itself.' },
  { icon: Brain, title: 'AI-First Approach', desc: 'We integrate artificial intelligence and machine learning into our solutions by default, giving you a competitive edge that traditional development firms simply cannot match.' },
  { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock monitoring and support ensure your applications run smoothly at all times. Our average response time is under 2 hours for critical issues.' },
]

// ─── Animation Variants ──────────────────────────────────────────────────────

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
}

// ─── Service Slugs & Detail Pages ─────────────────────────────────────────

export const SERVICE_SLUGS: Record<string, string> = {
  'AI & Machine Learning Development': 'ai-development',
  'Full-Stack Web Development': 'full-stack-web-development',
  'Mobile App Development': 'mobile-app-development',
  'SaaS Product Development': 'saas-development',
  'UI/UX Design': 'ui-ux-design',
  'Custom Software Development': 'custom-software-development',
}

export const SERVICE_META: Record<string, {
  slug: string
  metaTitle: string
  metaDescription: string
  shortDesc: string
  benefits: string[]
  industries: string[]
  deliverables: string[]
  timeline: string
  faqs: { q: string; a: string }[]
}> = {
  'ai-development': {
    slug: 'ai-development',
    metaTitle: 'AI Development Company | Machine Learning & AI Solutions - NexGenAiTech',
    metaDescription: 'Professional AI and Machine Learning development services. Custom AI models, NLP, computer vision, chatbots, and predictive analytics for your business.',
    shortDesc: 'Leverage the power of artificial intelligence to automate processes, predict outcomes, and create deeply personalized experiences for your users.',
    benefits: ['Automate repetitive business processes by up to 80%', 'Gain predictive insights from your data', 'Create personalized user experiences at scale', 'Reduce operational costs with intelligent automation', 'Build competitive moats with proprietary AI models'],
    industries: ['Healthcare', 'Fintech', 'E-Commerce', 'Education', 'Logistics', 'Real Estate'],
    deliverables: ['Trained AI/ML model with documentation', 'API endpoints for model integration', 'Training pipeline & data preprocessing scripts', 'Performance benchmarks & evaluation reports', 'Deployment configuration (Docker/Kubernetes)', 'Technical documentation & handover guide'],
    timeline: '4-12 weeks depending on complexity',
    faqs: [
      { q: 'What types of AI solutions do you build?', a: 'We build custom machine learning models, NLP systems, computer vision applications, AI chatbots, recommendation engines, predictive analytics platforms, and intelligent automation tools.' },
      { q: 'Do you work with existing data or do we need new data?', a: 'We work with both. If you have existing data, we clean and prepare it. If not, we help you design data collection strategies and can work with publicly available datasets for initial prototyping.' },
      { q: 'How much does AI development cost?', a: 'AI development costs vary based on complexity. Simple chatbots start around ₹50,000, while complex ML systems range from ₹2,00,000 to ₹10,00,000+. We provide detailed quotes after understanding your requirements.' },
      { q: 'What technologies do you use for AI?', a: 'We use Python, TensorFlow, PyTorch, scikit-learn, OpenAI APIs, Hugging Face, LangChain, FastAPI, and cloud platforms like AWS and GCP for deployment.' },
      { q: 'Can you integrate AI into our existing application?', a: 'Yes. We build AI as microservices with REST/GraphQL APIs that can be integrated into any existing application regardless of the tech stack.' },
      { q: 'Do you provide ongoing AI model maintenance?', a: 'Yes. AI models need continuous monitoring and retraining. We offer maintenance plans that include model performance monitoring, data drift detection, and periodic retraining.' },
      { q: 'How do you handle data privacy in AI projects?', a: 'We follow strict data privacy practices including data anonymization, secure storage, access controls, and compliance with relevant regulations like GDPR and HIPAA.' },
      { q: 'What is your AI development process?', a: 'We follow a structured process: Discovery & data assessment → Model architecture design → Data preparation & feature engineering → Model training & evaluation → Integration & deployment → Monitoring & optimization.' },
    ],
  },
  'full-stack-web-development': {
    slug: 'full-stack-web-development',
    metaTitle: 'Web Development Company | Custom Websites & Web Apps - NexGenAiTech',
    metaDescription: 'Professional full-stack web development services. Custom websites, web applications, e-commerce platforms, and progressive web apps built with modern technologies.',
    shortDesc: 'Build modern, responsive, and scalable web applications using the latest frameworks — from stunning marketing websites to complex enterprise platforms.',
    benefits: ['Lightning-fast performance with Next.js & modern frameworks', 'Fully responsive across all devices and browsers', 'SEO-optimized from the ground up', 'Scalable architecture that grows with your business', 'Secure by design with best practices built in'],
    industries: ['E-Commerce', 'Education', 'Healthcare', 'Fintech', 'Real Estate', 'SaaS'],
    deliverables: ['Production-ready web application', 'Responsive design with all breakpoints', 'Admin dashboard (if applicable)', 'API documentation', 'Deployment to production server', 'Source code & technical documentation'],
    timeline: '2-8 weeks depending on scope',
    faqs: [
      { q: 'What web technologies do you use?', a: 'We primarily use Next.js, React, TypeScript, Node.js, Tailwind CSS, PostgreSQL, Prisma, and Redis. For specific needs, we also work with Python, Go, and various cloud services.' },
      { q: 'Do you build e-commerce websites?', a: 'Yes. We build custom e-commerce platforms with product catalogs, shopping carts, payment integration (Stripe, Razorpay), inventory management, and order tracking systems.' },
      { q: 'Can you redesign my existing website?', a: 'Absolutely. We can redesign your existing website with a modern UI/UX, improved performance, better SEO, and new features while preserving your existing content and domain.' },
      { q: 'How much does a website cost?', a: 'Our professional website packages start at ₹2,999 for basic sites. Custom web applications range from ₹25,000 to ₹5,00,000+ depending on features and complexity.' },
      { q: 'Do you provide hosting and maintenance?', a: 'Yes. We deploy to Vercel, AWS, or your preferred hosting. We offer maintenance plans that include bug fixes, security updates, performance monitoring, and feature enhancements.' },
      { q: 'Will my website be SEO-friendly?', a: 'Yes. All our websites are built with SEO best practices including semantic HTML, meta tags, structured data, fast loading speeds, mobile responsiveness, and clean URL structures.' },
      { q: 'Can you integrate third-party services?', a: 'Yes. We integrate payment gateways, CRM systems, email marketing tools, analytics platforms, social media, and virtually any third-party API.' },
      { q: 'What is your web development process?', a: 'Discovery & requirements → UI/UX design & prototyping → Frontend & backend development → Testing & QA → Deployment & launch → Ongoing maintenance & support.' },
    ],
  },
  'mobile-app-development': {
    slug: 'mobile-app-development',
    metaTitle: 'Mobile App Development Company | iOS & Android Apps - NexGenAiTech',
    metaDescription: 'Professional mobile app development services. Cross-platform iOS and Android apps using React Native and Flutter. Fast, reliable, and beautiful mobile experiences.',
    shortDesc: 'Create stunning cross-platform mobile applications for iOS and Android that deliver seamless user experiences and robust performance.',
    benefits: ['Single codebase for both iOS and Android', 'Native-like performance with React Native/Flutter', 'Reduced development time and cost by 40-60%', 'Seamless integration with device hardware', 'App Store optimization for maximum visibility'],
    industries: ['Healthcare', 'Fintech', 'E-Commerce', 'Education', 'Logistics', 'Social Media'],
    deliverables: ['Published mobile app on App Store/Play Store', 'App source code with documentation', 'Admin panel (if applicable)', 'API integration & backend setup', 'App Store optimization', 'Post-launch support & bug fixes'],
    timeline: '4-16 weeks depending on features',
    faqs: [
      { q: 'Do you build native or cross-platform apps?', a: 'We specialize in cross-platform development using React Native and Flutter, which gives you both iOS and Android apps from a single codebase. For specific needs, we also build native apps.' },
      { q: 'How much does a mobile app cost?', a: 'Simple apps start around ₹50,000. Feature-rich apps range from ₹1,00,000 to ₹10,00,000+ depending on complexity, platforms, and features.' },
      { q: 'Do you handle App Store submission?', a: 'Yes. We handle the complete App Store and Google Play Store submission process including app descriptions, screenshots, and compliance with store guidelines.' },
      { q: 'Can you add push notifications?', a: 'Yes. We implement push notifications using Firebase Cloud Messaging (FCM) for Android and Apple Push Notification Service (APNs) for iOS.' },
      { q: 'Do you provide post-launch support?', a: 'Yes. We offer ongoing maintenance plans that include bug fixes, OS compatibility updates, performance monitoring, and feature enhancements.' },
      { q: 'Can the app work offline?', a: 'Yes. We build offline-first apps using local storage and data synchronization that work seamlessly without internet and sync when connectivity is restored.' },
      { q: 'What about app security?', a: 'We implement industry-standard security practices including data encryption, secure authentication, certificate pinning, and code obfuscation to protect your app and user data.' },
      { q: 'How do you test mobile apps?', a: 'We perform comprehensive testing including unit tests, integration tests, UI tests, performance testing on real devices, and beta testing with real users before launch.' },
    ],
  },
  'saas-development': {
    slug: 'saas-development',
    metaTitle: 'SaaS Development Company | Build & Launch Your SaaS - NexGenAiTech',
    metaDescription: 'End-to-end SaaS product development. Multi-tenant architecture, subscription billing, admin dashboards, and scalable cloud infrastructure from MVP to enterprise.',
    shortDesc: 'Design and build Software-as-a-Service products from concept to launch. Multi-tenant systems, subscription billing, and scalable cloud infrastructure.',
    benefits: ['Multi-tenant architecture from day one', 'Built-in subscription billing with Stripe', 'Scalable cloud infrastructure (AWS/GCP)', 'Admin dashboard with analytics', 'White-label ready for B2B clients'],
    industries: ['SaaS', 'Fintech', 'Education', 'Healthcare', 'E-Commerce', 'Enterprise'],
    deliverables: ['Production-ready SaaS application', 'Multi-tenant database architecture', 'Subscription billing integration', 'Admin & analytics dashboard', 'CI/CD pipeline configuration', 'Technical documentation & API docs'],
    timeline: '8-24 weeks depending on scope',
    faqs: [
      { q: 'What is SaaS development?', a: 'SaaS (Software as a Service) development involves building cloud-based software products that customers access via subscription. This includes multi-tenant architecture, billing systems, user management, and scalable infrastructure.' },
      { q: 'How much does SaaS development cost?', a: 'MVP SaaS products start around ₹2,00,000. Full-featured SaaS platforms range from ₹5,00,000 to ₹25,00,000+ depending on features, scalability requirements, and complexity.' },
      { q: 'Do you help with SaaS pricing strategy?', a: 'Yes. We help you design your pricing tiers, free trial vs freemium strategy, and implement the billing logic using Stripe or Paddle.' },
      { q: 'Can you build my SaaS MVP?', a: 'Absolutely. We specialize in building SaaS MVPs that validate your idea quickly. We focus on core features, clean architecture, and rapid iteration.' },
      { q: 'What technologies do you use for SaaS?', a: 'Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma, Redis, Stripe, AWS/Docker/Kubernetes, and various monitoring tools.' },
      { q: 'Do you handle cloud deployment?', a: 'Yes. We set up production infrastructure on AWS, GCP, or your preferred cloud provider, including CI/CD pipelines, monitoring, alerting, and auto-scaling.' },
      { q: 'Can I white-label the SaaS product?', a: 'Yes. We build with multi-tenant architecture that supports white-labeling, custom domains, and branded experiences per tenant.' },
      { q: 'How do you handle SaaS security?', a: 'We implement row-level security, data isolation between tenants, encrypted data at rest and in transit, regular security audits, and compliance with relevant regulations.' },
    ],
  },
  'ui-ux-design': {
    slug: 'ui-ux-design',
    metaTitle: 'UI/UX Design Services | User Experience Design - NexGenAiTech',
    metaDescription: 'Professional UI/UX design services. User research, wireframing, prototyping, design systems, and usability testing for web and mobile applications.',
    shortDesc: 'Create beautiful, intuitive, and accessible user interfaces that delight users and drive conversions through research-driven design.',
    benefits: ['Data-driven design decisions based on user research', 'Increased conversion rates through UX optimization', 'Consistent design system for scalable products', 'Accessibility compliant (WCAG 2.1 AA)', 'Reduced development time with clear design specifications'],
    industries: ['All Industries', 'SaaS', 'E-Commerce', 'Fintech', 'Healthcare', 'Education'],
    deliverables: ['User research report & persona documents', 'Wireframes & interactive prototypes', 'High-fidelity visual designs (Figma)', 'Design system & component library', 'Usability testing report', 'Developer handoff documentation'],
    timeline: '2-6 weeks per project phase',
    faqs: [
      { q: 'What UI/UX design services do you offer?', a: 'We offer user research, persona development, wireframing, interactive prototyping, visual design, design systems, accessibility auditing, and usability testing.' },
      { q: 'What tools do you use for design?', a: 'We primarily use Figma for design and prototyping. We also use tools like Maze for usability testing, Hotjar for analytics, and Storybook for component libraries.' },
      { q: 'How much does UI/UX design cost?', a: 'Landing page design starts at ₹15,000. Full product design (research through handoff) ranges from ₹50,000 to ₹5,00,000+ depending on scope.' },
      { q: 'Do you design for mobile and web?', a: 'Yes. We design for all platforms including responsive web, iOS, Android, and desktop applications. We ensure consistent experiences across all touchpoints.' },
      { q: 'What is a design system?', a: 'A design system is a collection of reusable components, guidelines, and standards that ensure consistency across your product. It includes colors, typography, spacing, components, and interaction patterns.' },
      { q: 'Do you do usability testing?', a: 'Yes. We conduct usability testing with real users to validate design decisions, identify pain points, and optimize the user experience before development begins.' },
      { q: 'Can you redesign my existing product?', a: 'Absolutely. We audit your existing interface, identify UX issues, and create a modernized design that improves usability, accessibility, and visual appeal.' },
      { q: 'How do you handle design-to-development handoff?', a: 'We provide detailed Figma designs with annotated specifications, interactive prototypes, design tokens, and developer documentation to ensure pixel-perfect implementation.' },
    ],
  },
  'custom-software-development': {
    slug: 'custom-software-development',
    metaTitle: 'Custom Software Development Company | Tailor-Made Solutions - NexGenAiTech',
    metaDescription: 'Custom software development services tailored to your unique business needs. Workflow automation, ERP, CRM, and enterprise solutions built with modern technologies.',
    shortDesc: 'Build tailor-made software solutions that address your unique business challenges — from workflow automation to enterprise platforms.',
    benefits: ['Solutions tailored to your exact business processes', 'Legacy system modernization and migration', 'Seamless integration with existing tools', 'Scalable architecture that grows with you', 'Full ownership of source code and IP'],
    industries: ['Manufacturing', 'Healthcare', 'Fintech', 'Logistics', 'Real Estate', 'Enterprise'],
    deliverables: ['Custom software application', 'System architecture documentation', 'API integration layer', 'Data migration scripts (if applicable)', 'User training materials', 'Source code & deployment guides'],
    timeline: '4-20 weeks depending on complexity',
    faqs: [
      { q: 'What types of custom software do you build?', a: 'We build business automation tools, ERP systems, CRM platforms, inventory management systems, workflow automation, data pipelines, third-party integrations, and custom dashboards.' },
      { q: 'How much does custom software cost?', a: 'Custom software projects range from ₹50,000 to ₹20,00,000+ depending on complexity, number of users, integrations, and timeline requirements.' },
      { q: 'Can you modernize our legacy system?', a: 'Yes. We specialize in legacy system modernization — migrating old applications to modern tech stacks while preserving business logic and data integrity.' },
      { q: 'Do you integrate with existing systems?', a: 'Yes. We build custom integrations with virtually any system including ERPs, CRMs, payment processors, email services, cloud storage, and third-party APIs.' },
      { q: 'What technologies do you use?', a: 'We use Python, Java, Go, Node.js, React, TypeScript, PostgreSQL, Redis, Docker, Kubernetes, gRPC, and various cloud services depending on project requirements.' },
      { q: 'Do we own the source code?', a: 'Yes. You own 100% of the source code and all intellectual property. We provide complete source code access and documentation upon project completion.' },
      { q: 'How do you handle project management?', a: 'We follow agile methodology with 2-week sprints, daily standups, sprint demos, and a dedicated project manager who keeps you informed and involved throughout.' },
      { q: 'What about post-launch support?', a: 'We offer ongoing support plans that include bug fixes, performance monitoring, security updates, feature enhancements, and technical consulting.' },
    ],
  },
}

// ─── Featured Projects ──────────────────────────────────────────────────

export const FEATURED_PROJECTS = [
  {
    title: 'SmartHealth AI Platform',
    description: 'AI-powered diagnostic assistant and patient management system for healthcare providers. Integrates NLP for symptom analysis and predictive analytics for patient outcomes.',
    industry: 'Healthcare',
    tech: ['Next.js', 'Python', 'TensorFlow', 'PostgreSQL', 'Docker'],
    image: null,
    url: '#',
    caseStudy: false,
  },
  {
    title: 'FinFlow Payment Gateway',
    description: 'Real-time payment processing platform with fraud detection ML models, multi-currency support, and comprehensive analytics dashboard for financial institutions.',
    industry: 'Fintech',
    tech: ['Node.js', 'React', 'Stripe', 'Redis', 'AWS'],
    image: null,
    url: '#',
    caseStudy: false,
  },
  {
    title: 'EduLearn LMS Platform',
    description: 'Full-featured learning management system with adaptive learning paths, AI-powered tutoring, video conferencing, and comprehensive student analytics.',
    industry: 'Education',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'OpenAI', 'WebRTC'],
    image: null,
    url: '#',
    caseStudy: false,
  },
  {
    title: 'ShopSmart E-Commerce',
    description: 'AI-driven e-commerce platform with personalized recommendations, dynamic pricing engine, inventory management, and multi-vendor marketplace support.',
    industry: 'E-Commerce',
    tech: ['Next.js', 'Node.js', 'Prisma', 'Stripe', 'Elasticsearch'],
    image: null,
    url: '#',
    caseStudy: false,
  },
  {
    title: 'LogiTrack Supply Chain',
    description: 'AI-powered logistics optimization platform with route planning, fleet management, demand forecasting, and real-time shipment tracking.',
    industry: 'Logistics',
    tech: ['Python', 'React', 'PostgreSQL', 'Docker', 'Kubernetes'],
    image: null,
    url: '#',
    caseStudy: false,
  },
  {
    title: 'PropView Real Estate',
    description: 'Property listing platform with AI-powered valuation, virtual tours, lead management CRM, and market analytics dashboard for real estate agencies.',
    industry: 'Real Estate',
    tech: ['Next.js', 'Python', 'Prisma', 'OpenAI', 'Vercel'],
    image: null,
    url: '#',
    caseStudy: false,
  },
]

// ─── Testimonials ───────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO, HealthFirst Solutions',
    content: 'NexGenAiTech transformed our patient management system with AI-powered diagnostics. The accuracy improvement was remarkable — 40% faster diagnosis times and our doctors love the new interface. Highly recommend their AI development team.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Founder, LearnBridge Academy',
    content: 'They built our entire e-learning platform from scratch. The adaptive learning feature they implemented helped increase student engagement by 65%. Their team was responsive, professional, and delivered ahead of schedule.',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    role: 'CTO, FinServ Global',
    content: 'The payment processing platform NexGenAiTech built for us handles 10,000+ transactions daily with zero downtime. Their fraud detection AI has saved us over ₹50 lakhs in potential losses. Exceptional engineering quality.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    role: 'Product Manager, ShopEase',
    content: 'Our e-commerce conversion rate increased by 35% after NexGenAiTech rebuilt our platform. The AI recommendation engine they implemented drives 40% of our total revenue now. Best investment we ever made.',
    rating: 5,
  },
  {
    name: 'Dr. Vikram Singh',
    role: 'Director, MedTech Innovations',
    content: 'NexGenAiTech delivered a HIPAA-compliant telemedicine platform that serves 5,000+ patients monthly. The video consultation feature and EHR integration work flawlessly. Their attention to healthcare compliance was impressive.',
    rating: 5,
  },
  {
    name: 'Mohammed Ali',
    role: 'Founder, QuickDeliver Logistics',
    content: 'The route optimization AI they built reduced our delivery times by 30% and fuel costs by 22%. The real-time tracking dashboard gives us complete visibility into our fleet operations. Outstanding work.',
    rating: 5,
  },
]

// ─── Client Logos (placeholders) ─────────────────────────────────────────

export const CLIENT_LOGOS = [
  'HealthFirst Solutions', 'LearnBridge Academy', 'FinServ Global',
  'ShopEase', 'MedTech Innovations', 'QuickDeliver',
  'TechVenture Capital', 'EduPrime', 'GreenGrow Agri',
]

// ═══════════════════════════════════════════════════════════════════════════
// PREMIUM REDESIGN DATA — NexGenAiTech
// ═══════════════════════════════════════════════════════════════════════════

export const SITE = {
  name: 'NexGenAiTech',
  tagline: 'AI-First Software & Technology Company',
  domain: 'https://nexgenaitech.online',
  email: 'contact@nexgenaitech.online',
  phoneDisplay: '+91 80556 98328',
  phoneHref: `tel:+91${WA_NUMBER.slice(0, 10)}`,
  location: 'India — Available Worldwide (Remote)',
  brandStatement: 'Building intelligent digital experiences for a better-connected future.',
}

// ─── Founder ─────────────────────────────────────────────────────────────────

export const FOUNDER = {
  name: 'Jahid Ansari',
  designation: 'Founder, NexGenAiTech',
  avatar: FOUNDER_AVATAR,
  headline: 'Building technology for the next generation.',
  bio: 'Jahid Ansari is the founder of NexGenAiTech, an AI-first software and technology company focused on turning complex ideas into practical, scalable digital products. He leads with a simple conviction: technology should move businesses forward — not slow them down. His work blends applied artificial intelligence, modern software architecture and thoughtful product design to build systems that are intelligent by default and reliable in production. From AI agents and automation platforms to full-stack web and mobile products, Jahid and the NexGenAiTech team partner with ambitious businesses to ship faster, automate smarter and scale with confidence.',
  socials: [
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
    { label: 'WhatsApp', href: WA_LINK, icon: 'whatsapp' },
    { label: 'Email', href: `mailto:contact@nexgenaitech.online`, icon: 'mail' },
  ],
}

// ─── What We Do — 8 premium service cards (homepage) ───────────────────────
// Each card links to a relevant page. `href` points to a service detail page
// where one exists; otherwise to the services index.

export const WHAT_WE_DO = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Production-grade AI systems — custom models, NLP, computer vision and predictive analytics that automate decisions and unlock new capabilities.',
    capabilities: ['Custom ML Models', 'NLP & Vision', 'Predictive Analytics', 'AI Chatbots'],
    href: '/services/ai-development',
  },
  {
    icon: Bot,
    title: 'AI Agents & Business Automation',
    desc: 'Autonomous AI agents that handle research, outreach, scheduling and back-office tasks so your team focuses on work that actually moves the needle.',
    capabilities: ['Autonomous Agents', 'Workflow Automation', 'Tool-Using Agents', 'Process Orchestration'],
    href: '/services/ai-development',
  },
  {
    icon: MessagesSquare,
    title: 'WhatsApp AI Automation',
    desc: 'Conversational AI on WhatsApp that qualifies leads, answers customers and triggers business workflows 24/7 — fully integrated with your CRM and tools.',
    capabilities: ['AI Chatbots', 'Lead Qualification', 'CRM Sync', '24/7 Auto-Replies'],
    href: '/ai-chat',
  },
  {
    icon: Code,
    title: 'Custom Software Development',
    desc: 'Tailor-made software built around your exact business processes — from internal tooling and integrations to enterprise platforms and legacy modernization.',
    capabilities: ['Bespoke Platforms', 'API Integrations', 'Legacy Modernization', 'DevOps'],
    href: '/services/custom-software-development',
  },
  {
    icon: Globe,
    title: 'Web & Application Development',
    desc: 'Fast, responsive and SEO-ready web apps built on Next.js, React and TypeScript — from marketing sites to real-time dashboards and PWAs.',
    capabilities: ['Next.js & React', 'Real-Time Apps', 'PWAs', 'SEO & Core Web Vitals'],
    href: '/services/full-stack-web-development',
  },
  {
    icon: Server,
    title: 'SaaS Product Development',
    desc: 'End-to-end SaaS products — multi-tenant architecture, subscription billing, admin dashboards and cloud infrastructure that scales from MVP to millions.',
    capabilities: ['Multi-Tenant', 'Stripe Billing', 'Admin Dashboards', 'Cloud CI/CD'],
    href: '/services/saas-development',
  },
  {
    icon: Palette,
    title: 'UI/UX & Product Design',
    desc: 'Research-driven design that turns complex flows into intuitive products — design systems, prototyping and accessibility built in from day one.',
    capabilities: ['User Research', 'Design Systems', 'Prototyping', 'WCAG 2.1 AA'],
    href: '/services/ui-ux-design',
  },
  {
    icon: Boxes,
    title: 'CRM, ERP & Business Platforms',
    desc: 'Unified business platforms that connect sales, operations, finance and customers — replacing scattered tools with one source of truth.',
    capabilities: ['CRM & ERP', 'Business Dashboards', 'Data Pipelines', 'Role-Based Access'],
    href: '/services/custom-software-development',
  },
]

// ─── AI & Automation Showcase ───────────────────────────────────────────────

export const AI_SHOWCASE = [
  { icon: Headphones, title: 'AI-Powered Customer Support', desc: 'Resolve tier-1 queries instantly with conversational AI that hands off to humans with full context.' },
  { icon: Bot, title: 'Intelligent AI Agents', desc: 'Goal-driven agents that plan, use tools and complete multi-step tasks across your stack.' },
  { icon: Workflow, title: 'Workflow Automation', desc: 'Connect your apps and automate repetitive processes end-to-end without writing glue code.' },
  { icon: Cog, title: 'Business Process Automation', desc: 'Automate approvals, data entry, reporting and operations so teams move faster with fewer errors.' },
  { icon: MessageSquare, title: 'Conversational AI', desc: 'Natural, context-aware chat across web, WhatsApp and email that feels human, not scripted.' },
  { icon: BarChart3, title: 'AI-Powered Analytics', desc: 'Turn raw data into forecasts, anomalies and recommendations your business can act on today.' },
]

// ─── Technology Stack (grouped) ─────────────────────────────────────────────

export const TECH_STACK = [
  {
    group: 'AI & Machine Learning',
    icon: Brain,
    items: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI'],
  },
  {
    group: 'Frontend',
    icon: Layers,
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express', 'Python', 'FastAPI'],
  },
  {
    group: 'Database',
    icon: Database,
    items: ['MongoDB', 'PostgreSQL', 'Redis'],
  },
  {
    group: 'Infrastructure',
    icon: Cloud,
    items: ['Vercel', 'AWS', 'Docker', 'GitHub'],
  },
]

// ─── Homepage FAQ ───────────────────────────────────────────────────────────

export const HOME_FAQ = [
  {
    q: 'What does NexGenAiTech do?',
    a: 'NexGenAiTech is an AI-first software and technology company. We design and build intelligent digital products — AI agents, automation platforms, custom software, web and mobile apps, SaaS products and business platforms — that help ambitious businesses innovate and scale faster.',
  },
  {
    q: 'What AI solutions do you develop?',
    a: 'We build custom machine learning models, NLP and computer vision systems, AI chatbots and virtual assistants, recommendation engines, predictive analytics, AI agents and workflow automation, and conversational AI for channels like WhatsApp. Every solution is engineered for production reliability, not just a demo.',
  },
  {
    q: 'Do you build custom software?',
    a: 'Yes. Custom software is core to what we do — from internal tooling and third-party integrations to full enterprise platforms, CRM/ERP systems and legacy modernization. You own 100% of the source code and intellectual property on completion.',
  },
  {
    q: 'Can you automate business workflows?',
    a: 'Absolutely. We map your repetitive processes, then automate them with AI agents, integrations and orchestration — covering approvals, data entry, lead qualification, reporting, customer support and back-office operations, with humans in the loop where it matters.',
  },
  {
    q: 'How does your development process work?',
    a: 'We follow a six-stage process: Discovery, Strategy, Design, Development, Testing, and Deployment & Support. We work in agile sprints with regular demos so you stay informed and in control throughout, and every project ships with documentation and post-launch support.',
  },
  {
    q: 'Do you work with startups?',
    a: 'Yes. We frequently build MVPs for startups — helping you validate ideas quickly with clean architecture, then scale without rebuilding. We also offer startup-friendly packages and can advise on product, pricing and tech strategy.',
  },
  {
    q: 'How can someone request a consultation?',
    a: 'Use the contact form on our Contact page, start a conversation with our AI chat assistant, or message us directly on WhatsApp. Tell us about your idea or challenge and we will get back to you with next steps and a tailored proposal.',
  },
]

// ─── Hero Visual capabilities strip ─────────────────────────────────────────

export const HERO_CAPABILITIES = [
  'AI Development',
  'Software Engineering',
  'Digital Transformation',
]

// ─── Why NexGenAiTech (premium asymmetric layout) ───────────────────────────

export const WHY_NEXGEN = [
  { icon: Brain, title: 'AI-first engineering approach', desc: 'AI is not a bolt-on. We architect intelligence into your product from the first commit — models, agents and automation designed to compound value over time.' },
  { icon: Target, title: 'Business-focused solutions', desc: 'We start from your outcomes — revenue, efficiency, retention — and engineer backwards. Every feature earns its place against a measurable business metric.' },
  { icon: Layers, title: 'Modern technology architecture', desc: 'TypeScript end-to-end, API-first design, multi-tenant where it matters, and cloud-native infrastructure built for scale and resilience.' },
  { icon: TrendingUp, title: 'Scalable development', desc: 'Clean, tested, well-documented code that grows with you. We build for the version of your business three years from now, not just launch day.' },
  { icon: Palette, title: 'User-centric product design', desc: 'Products people actually want to use. Research, prototyping and accessibility are part of engineering — not a separate phase bolted on at the end.' },
  { icon: Headphones, title: 'Ongoing technical support', desc: 'We do not disappear at launch. Monitoring, maintenance, security updates and feature evolution keep your product fast, safe and competitive.' },
]