import { Metadata } from 'next'
import SeoPageClient, { SeoPageData } from '@/components/layout/SeoPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'AI Development Company India | NexGenAiTech - Custom AI Solutions',
  description: 'NexGenAiTech is a leading AI development company in India specializing in custom AI/ML solutions, NLP, computer vision, chatbots, predictive analytics, and intelligent automation for startups and enterprises.',
  keywords: 'AI development company India, artificial intelligence development, machine learning development, NLP services, computer vision, AI chatbot development, predictive analytics, custom AI solutions, NexGenAiTech',
  alternates: { canonical: '/ai-development-company' },
  openGraph: {
    title: 'AI Development Company India | NexGenAiTech - Custom AI Solutions',
    description: 'Build intelligent AI solutions with NexGenAiTech. Expert AI/ML development, NLP, computer vision, chatbots, and predictive analytics.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Development Company India | NexGenAiTech',
    description: 'Custom AI solutions for startups and enterprises.',
  },
}

// ─── Page Data ────────────────────────────────────────────────────────────

const pageData: SeoPageData = {
  hero: {
    badge: 'AI & Machine Learning Development',
    title: 'AI Development Company India — Custom AI Solutions That Transform Businesses',
    subtitle: 'NexGenAiTech builds powerful, production-ready AI and machine learning solutions — from intelligent chatbots and NLP engines to computer vision systems and predictive analytics platforms. We help startups and enterprises harness the full potential of artificial intelligence.',
  },
  overview: {
    title: 'Why AI Development Matters for Your Business',
    description: `<p>Artificial intelligence is no longer a futuristic concept — it is the driving force behind today's most successful businesses. From automating repetitive tasks and predicting customer behavior to generating real-time insights from massive datasets, AI empowers organizations to make smarter decisions, reduce operational costs, and deliver exceptional user experiences.</p>
<p>At NexGenAiTech, we are a <strong>leading AI development company in India</strong> with a proven track record of delivering intelligent, scalable, and production-grade AI solutions. Our team of AI engineers and data scientists combines deep expertise in machine learning, deep learning, natural language processing (NLP), and computer vision to build custom AI systems tailored to your unique business requirements.</p>
<p>Whether you need a conversational AI chatbot for customer support, a recommendation engine for your e-commerce platform, an image recognition system for quality control, or a predictive analytics dashboard for financial forecasting — we have the skills and experience to bring your vision to life. Every AI solution we develop is rigorously tested, optimized for performance, and designed to integrate seamlessly with your existing technology stack.</p>
<p>We believe AI should be accessible to businesses of all sizes. That's why we offer flexible engagement models, transparent pricing, and end-to-end project management. From initial discovery and data strategy to model training, deployment, and ongoing support — NexGenAiTech is your trusted partner for <strong>custom AI development in India</strong> and worldwide.</p>`,
    stats: [
      { value: '50+', label: 'AI Projects Delivered' },
      { value: '100+', label: 'Clients Worldwide' },
      { value: '98%', label: 'Client Satisfaction' },
      { value: '24/7', label: 'Support Available' },
    ],
    benefits: [
      'Custom AI/ML models trained on your specific data for maximum accuracy and relevance',
      'End-to-end development — from data pipeline architecture to production deployment',
      'Scalable AI infrastructure that grows with your business demands',
      'Transparent pricing with no hidden costs or surprise fees',
      'Dedicated project manager and 24/7 technical support',
      'Post-launch monitoring, model retraining, and performance optimization',
    ],
  },
  features: {
    title: 'Our AI Development Services',
    description: 'Comprehensive AI development solutions to automate, predict, and scale your business operations.',
    items: [
      { icon: 'Brain', title: 'Custom Machine Learning Models', description: 'We build custom ML models — classification, regression, clustering, and ensemble methods — tailored to your specific business data and objectives for maximum predictive accuracy.' },
      { icon: 'Cpu', title: 'Deep Learning & Neural Networks', description: 'From CNNs for image analysis to RNNs/LSTMs for sequential data and Transformers for advanced NLP — we architect deep learning solutions using TensorFlow and PyTorch.' },
      { icon: 'Search', title: 'Natural Language Processing (NLP)', description: 'Sentiment analysis, text classification, named entity recognition, document summarization, and conversational AI — we build NLP pipelines that understand and process human language at scale.' },
      { icon: 'Eye', title: 'Computer Vision & Image Recognition', description: 'Object detection, facial recognition, OCR, image segmentation, and visual inspection systems — we develop computer vision solutions for retail, healthcare, manufacturing, and more.' },
      { icon: 'Bot', title: 'AI Chatbots & Virtual Assistants', description: 'Intelligent conversational agents powered by GPT, LangChain, and custom NLP — deployed on websites, WhatsApp, Slack, and other channels for 24/7 automated customer engagement.' },
      { icon: 'TrendingUp', title: 'Predictive Analytics & Forecasting', description: 'Time-series forecasting, demand prediction, churn analysis, and risk modeling — we turn your historical data into actionable predictions that drive strategic business decisions.' },
      { icon: 'Sparkles', title: 'Recommendation Engines', description: 'Collaborative and content-based filtering systems for e-commerce, media streaming, and content platforms — we build recommendation engines that boost engagement and conversions.' },
      { icon: 'TestTube2', title: 'AI Model Fine-Tuning & Optimization', description: 'We fine-tune pre-trained models like GPT, BERT, and Stable Diffusion for your domain-specific use cases, optimizing for accuracy, latency, and cost-efficiency.' },
      { icon: 'Database', title: 'Data Engineering & Pipeline Design', description: 'ETL pipelines, data lakes, feature stores, and real-time streaming architectures — we build the data infrastructure that powers your AI systems.' },
    ],
  },
  technologies: {
    title: 'AI Technologies We Work With',
    description: 'We use the most advanced and industry-proven AI/ML frameworks and tools to build robust solutions.',
    items: ['Python', 'TensorFlow', 'PyTorch', 'scikit-learn', 'OpenAI GPT', 'LangChain', 'Hugging Face', 'FastAPI', 'Flask', 'Docker', 'AWS', 'Google Cloud', 'MongoDB', 'PostgreSQL', 'Redis', 'MLflow', 'Kubernetes', 'Apache Kafka'],
  },
  process: {
    title: 'Our AI Development Process',
    description: 'A systematic, transparent approach from ideation to production deployment.',
    steps: [
      { step: 1, title: 'Discovery & Consultation', description: 'We begin with a thorough understanding of your business goals, data landscape, and AI requirements. Our team conducts feasibility analysis and defines a clear project roadmap.' },
      { step: 2, title: 'Data Strategy & Collection', description: 'We assess your existing data sources, identify gaps, and design a comprehensive data collection and preprocessing strategy to ensure high-quality training datasets.' },
      { step: 3, title: 'Model Design & Development', description: 'Our AI engineers design, train, and validate custom machine learning and deep learning models using the most suitable algorithms and frameworks for your use case.' },
      { step: 4, title: 'Testing & Optimization', description: 'Rigorous testing including cross-validation, A/B testing, bias detection, and performance benchmarking. We optimize for accuracy, speed, and resource efficiency.' },
      { step: 5, title: 'Deployment & Integration', description: 'We deploy your AI solution to production using containerized microservices, API endpoints, or edge deployment — integrated seamlessly with your existing systems.' },
      { step: 6, title: 'Monitoring & Continuous Improvement', description: 'Post-launch, we monitor model performance, retrain with new data, and continuously optimize to maintain accuracy as your business data evolves.' },
    ],
  },
  industries: {
    title: 'Industries We Serve with AI Solutions',
    description: 'We deliver AI-powered solutions across diverse industry verticals.',
    items: [
      { icon: 'HeartPulse', name: 'Healthcare', description: 'Medical imaging, drug discovery, patient diagnostics' },
      { icon: 'Landmark', name: 'Finance & Banking', description: 'Fraud detection, credit scoring, algorithmic trading' },
      { icon: 'ShoppingBag', name: 'E-commerce & Retail', description: 'Recommendations, demand forecasting, personalization' },
      { icon: 'GraduationCap', name: 'Education', description: 'Adaptive learning, content grading, intelligent tutoring' },
      { icon: 'Truck', name: 'Logistics & Supply Chain', description: 'Route optimization, demand prediction, inventory management' },
      { icon: 'Factory', name: 'Manufacturing', description: 'Quality inspection, predictive maintenance, defect detection' },
      { icon: 'Building2', name: 'Real Estate', description: 'Property valuation, lead scoring, market analysis' },
      { icon: 'Users', name: 'HR & Recruitment', description: 'Resume screening, candidate matching, workforce analytics' },
    ],
  },
  whyChoose: {
    title: 'Why Choose NexGenAiTech for AI Development',
    description: 'We combine deep technical expertise with business-focused AI solutions.',
    benefits: [
      { icon: 'Brain', title: 'Deep AI/ML Expertise', description: 'Our team of AI engineers and data scientists has hands-on experience building production AI systems across multiple industries and use cases.' },
      { icon: 'Target', title: 'Business-Focused Approach', description: 'We don\'t just build models — we solve business problems. Every AI solution is designed to deliver measurable ROI and strategic value.' },
      { icon: 'Zap', title: 'Rapid Development', description: 'Agile methodology with 2-week sprints ensures fast iterations, early demos, and on-time delivery of your AI project.' },
      { icon: 'Shield', title: 'Data Security & Privacy', description: 'Enterprise-grade security protocols, data encryption, and compliance with GDPR and other privacy regulations protect your sensitive data.' },
      { icon: 'Headphones', title: '24/7 Dedicated Support', description: 'Round-the-clock technical support, proactive monitoring, and rapid incident response for your production AI systems.' },
      { icon: 'Award', title: 'Proven Track Record', description: '50+ successful AI projects delivered with a 98% client satisfaction rate, backed by transparent processes and real results.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions About AI Development',
    items: [
      { question: 'What is the cost of AI development in India?', answer: 'AI development costs in India vary based on project complexity, data requirements, and the type of AI solution needed. Simple ML models and chatbots start from ₹50,000–₹2,00,000, while complex deep learning systems with computer vision or NLP capabilities range from ₹3,00,000 to ₹15,00,000+. We provide detailed project estimates after a free consultation and requirements analysis.' },
      { question: 'How long does it take to develop an AI solution?', answer: 'Development timelines depend on project scope. A basic chatbot or recommendation engine can be delivered in 4–8 weeks. Medium-complexity AI solutions with custom model training typically take 8–16 weeks. Complex enterprise AI platforms with multiple models and integrations may take 16–32 weeks. We provide realistic timelines during the discovery phase.' },
      { question: 'What industries can benefit from AI development?', answer: 'Virtually every industry can benefit from AI. We have built solutions for healthcare (medical imaging, diagnostics), finance (fraud detection, credit scoring), e-commerce (personalization, demand forecasting), education (adaptive learning), logistics (route optimization), manufacturing (quality control), real estate (property valuation), and many more. AI is a transformative technology applicable across all sectors.' },
      { question: 'Do you use OpenAI and ChatGPT for AI development?', answer: 'Yes, we work extensively with OpenAI APIs (GPT-4, GPT-3.5, DALL-E) and combine them with frameworks like LangChain for building advanced AI applications. We also build custom models using TensorFlow, PyTorch, and Hugging Face transformers when clients need proprietary, domain-specific AI solutions that don\'t rely on third-party APIs.' },
      { question: 'Can you integrate AI into our existing software?', answer: 'Absolutely. We specialize in seamlessly integrating AI capabilities into existing applications, whether they\'re web apps, mobile apps, or enterprise systems. We build modular AI microservices with REST/GraphQL APIs that can be integrated into any tech stack — React, Next.js, Node.js, Python, Java, and more.' },
      { question: 'What is the difference between machine learning and deep learning?', answer: 'Machine learning (ML) is a subset of AI that uses statistical algorithms to learn patterns from data. Deep learning is a specialized subset of ML that uses neural networks with multiple layers to learn complex patterns. ML works well for structured data tasks (classification, regression), while deep learning excels with unstructured data like images, audio, and text. We use both depending on your project requirements.' },
      { question: 'How do you ensure AI model accuracy and reliability?', answer: 'We follow a rigorous process: comprehensive data cleaning and preprocessing, cross-validation during training, bias detection and mitigation, extensive testing with real-world data, performance benchmarking, and continuous monitoring post-deployment. We also implement fallback mechanisms and human-in-the-loop systems for critical applications.' },
      { question: 'Do you provide post-deployment support for AI models?', answer: 'Yes, we provide comprehensive post-deployment support including 24/7 monitoring, performance tracking, regular model retraining with new data, bug fixes, security updates, and feature enhancements. AI models can drift over time as data patterns change, and our ongoing support ensures your AI solution maintains peak accuracy.' },
      { question: 'What data do you need from us to build an AI model?', answer: 'The data requirements depend on your specific AI use case. Generally, we need historical data relevant to the problem you want to solve — for example, transaction data for fraud detection, product data and user behavior for recommendations, or labeled images for computer vision. During the discovery phase, we analyze your available data and provide a detailed data strategy plan.' },
      { question: 'Is my data secure with NexGenAiTech?', answer: 'Absolutely. We follow enterprise-grade security practices including data encryption (at rest and in transit), secure API authentication, access controls, and compliance with international privacy regulations. All data is handled in isolated environments, and we sign NDAs before starting any project. Your data privacy and security are our top priorities.' },
    ],
  },
  cta: {
    title: 'Ready to Build Intelligent AI Solutions?',
    subtitle: 'Get a free consultation with our AI experts. We\'ll analyze your requirements, propose the best AI approach, and provide a detailed project roadmap — no strings attached.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'AI Development Company', href: '/ai-development-company' },
  ],
}

// ─── JSON-LD Structured Data ──────────────────────────────────────────────

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AI & Machine Learning Development',
  description: 'Custom AI and machine learning development services including NLP, computer vision, chatbots, and predictive analytics.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.online',
    logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+918055698328',
      availableLanguage: ['English', 'Hindi'],
    },
  },
  serviceType: 'AI Development',
  areaServed: 'Worldwide',
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NexGenAiTech',
  url: 'https://nexgenaitech.online',
  logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
  description: 'Professional AI & Full-Stack Development company delivering intelligent digital solutions.',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+918055698328',
    contactType: 'sales',
    availableLanguage: ['English', 'Hindi'],
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nexgenaitech.online' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://nexgenaitech.online/services' },
    { '@type': 'ListItem', position: 3, name: 'AI Development Company', item: 'https://nexgenaitech.online/ai-development-company' },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pageData.faqs.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

// ─── Page Component ──────────────────────────────────────────────────────

export default function AiDevelopmentCompanyPage() {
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
