import { Metadata } from 'next'
import SeoPageClient, { SeoPageData } from '@/components/layout/SeoPageClient'

export const metadata: Metadata = {
  title: 'Mobile App Development Company India | Android & iOS Apps | NexGenAiTech',
  description: 'NexGenAiTech is a leading mobile app development company in India building high-performance Android & iOS apps using Flutter, React Native, and native technologies for startups and enterprises.',
  keywords: 'mobile app development company India, Android app development, iOS app development, Flutter development, React Native development, cross-platform apps, mobile application development, NexGenAiTech',
  alternates: { canonical: '/mobile-app-development-company' },
  openGraph: {
    title: 'Mobile App Development Company India | Android & iOS Apps | NexGenAiTech',
    description: 'Build powerful mobile apps with NexGenAiTech. Expert Flutter, React Native, and native Android/iOS development.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mobile App Development Company India | NexGenAiTech',
    description: 'Cross-platform and native mobile app development.',
  },
}

const pageData: SeoPageData = {
  hero: {
    badge: 'Mobile App Development',
    title: 'Mobile App Development Company India — Apps That Users Love',
    subtitle: 'NexGenAiTech builds high-performance, feature-rich mobile applications for Android and iOS using Flutter, React Native, and native technologies. From concept to App Store launch — we deliver mobile experiences that engage, retain, and convert.',
  },
  overview: {
    title: 'Mobile App Development for Every Business',
    description: `<p>Mobile apps are no longer optional — they are essential for reaching and engaging your customers where they spend most of their digital time. With over 6.8 billion smartphone users worldwide, having a well-designed, high-performance mobile app is one of the most impactful investments your business can make.</p>
<p>At NexGenAiTech, we are a <strong>leading mobile app development company in India</strong> with expertise in building cross-platform and native mobile applications that combine stunning UI design with powerful backend functionality. Whether you need a consumer-facing app, an enterprise mobility solution, or an internal business tool — we deliver mobile products that drive real business results.</p>
<p>We specialize in <strong>Flutter and React Native</strong> for cross-platform development, enabling you to launch on both Android and iOS with a single codebase — reducing development time and cost by up to 40%. For projects requiring platform-specific optimizations, we also offer native Android (Kotlin) and iOS (Swift) development.</p>
<p>Every mobile app we build is designed for performance, security, and scalability. We handle the entire mobile app lifecycle — from initial ideation, UX research, and UI design to development, testing, app store optimization (ASO), launch, and post-release maintenance. Our apps are engineered to handle millions of users, complex offline scenarios, real-time data synchronization, and seamless third-party integrations.</p>
<p>With <strong>50+ mobile projects delivered</strong> across diverse industries, NexGenAiTech brings the experience and expertise needed to build mobile apps that stand out in crowded app stores and keep users coming back.</p>`,
    stats: [
      { value: '50+', label: 'Mobile Apps Delivered' },
      { value: '40%', label: 'Cost Savings (Cross-Platform)' },
      { value: '4.8★', label: 'Average App Store Rating' },
      { value: '10M+', label: 'App Downloads Managed' },
    ],
    benefits: [
      'Cross-platform development with Flutter/React Native — one codebase for Android and iOS',
      'Native-grade performance with smooth 60fps animations and fluid interactions',
      'Offline-first architecture that works reliably even without internet connectivity',
      'Secure authentication, data encryption, and compliance with app store guidelines',
      'App Store Optimization (ASO) for maximum visibility and organic downloads',
      'Post-launch support including bug fixes, OS updates, feature enhancements, and analytics',
    ],
  },
  features: {
    title: 'Our Mobile App Development Services',
    description: 'Comprehensive mobile development solutions for every platform and use case.',
    items: [
      { icon: 'Smartphone', title: 'Cross-Platform App Development', description: 'Build once, deploy everywhere. We use Flutter and React Native to create high-performance apps that run flawlessly on both Android and iOS from a single codebase, saving time and budget.' },
      { icon: 'Code', title: 'Native Android Development', description: 'Kotlin-based native Android apps with Material Design, optimized for performance, battery efficiency, and seamless integration with Android-specific features and APIs.' },
      { icon: 'Target', title: 'Native iOS Development', description: 'Swift-based native iOS apps following Apple\'s Human Interface Guidelines, with smooth animations, push notifications, Core Data, and deep integration with iOS ecosystem.' },
      { icon: 'Palette', title: 'Mobile UI/UX Design', description: 'User-centered mobile design with intuitive navigation, thumb-friendly layouts, micro-interactions, and delightful animations that keep users engaged and reduce churn.' },
      { icon: 'Server', title: 'Backend & API Development', description: 'Robust backend services with Node.js, Python, or Firebase — including user authentication, real-time databases, push notifications, file storage, and REST/GraphQL APIs.' },
      { icon: 'Cloud', title: 'Real-Time & Sync Features', description: 'Live messaging, real-time data sync, collaborative editing, WebSocket connections, and offline-first architecture that seamlessly syncs when connectivity is restored.' },
      { icon: 'Lock', title: 'App Security & Compliance', description: 'End-to-end encryption, secure authentication (OAuth, biometric), data protection compliance (GDPR, HIPAA), certificate pinning, and code obfuscation for maximum security.' },
      { icon: 'TrendingUp', title: 'App Store Optimization (ASO)', description: 'Strategic keyword optimization, compelling screenshots and previews, engaging descriptions, rating management, and A/B testing for maximum organic visibility on App Store and Google Play.' },
      { icon: 'Headphones', title: 'App Maintenance & Support', description: 'OS version updates, device compatibility testing, performance monitoring, crash analytics, bug fixes, feature updates, and 24/7 technical support for your live app.' },
    ],
  },
  technologies: {
    title: 'Mobile Technologies We Work With',
    description: 'Industry-leading mobile development frameworks and tools.',
    items: ['Flutter', 'Dart', 'React Native', 'Kotlin', 'Swift', 'TypeScript', 'Firebase', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'Redis', 'AWS', 'Google Cloud', 'Docker', 'GraphQL', 'REST API', 'WebSocket', 'Push Notifications', 'CI/CD'],
  },
  process: {
    title: 'Our Mobile App Development Process',
    description: 'A structured approach from concept to App Store launch.',
    steps: [
      { step: 1, title: 'Ideation & Strategy', description: 'We analyze your business goals, target users, competitor apps, and market trends to define a clear app strategy, feature roadmap, and monetization model.' },
      { step: 2, title: 'UI/UX Design & Prototyping', description: 'Our designers create wireframes, interactive prototypes, and pixel-perfect UI designs optimized for mobile UX — tested with real users for intuitiveness and delight.' },
      { step: 3, title: 'App Development & Architecture', description: 'We build your mobile app with clean, modular architecture — implementing features, UI components, backend APIs, authentication, and third-party integrations in iterative sprints.' },
      { step: 4, title: 'Testing & Quality Assurance', description: 'Comprehensive testing across 20+ devices and OS versions — including functional testing, performance profiling, memory leak detection, accessibility testing, and security audits.' },
      { step: 5, title: 'App Store Submission & Launch', description: 'We handle the complete submission process for Google Play Store and Apple App Store — including asset preparation, compliance review, and launch coordination.' },
      { step: 6, title: 'Post-Launch Optimization', description: 'After launch, we monitor analytics, user feedback, crash reports, and performance metrics — continuously optimizing the app for better retention, engagement, and ratings.' },
    ],
  },
  industries: {
    title: 'Industries We Build Mobile Apps For',
    description: 'Mobile solutions across diverse industry verticals.',
    items: [
      { icon: 'ShoppingBag', name: 'E-Commerce & Retail', description: 'Shopping apps, loyalty programs, catalogs' },
      { icon: 'HeartPulse', name: 'Healthcare & Fitness', description: 'Telemedicine, wellness trackers, patient apps' },
      { icon: 'Landmark', name: 'FinTech & Banking', description: 'Mobile banking, wallets, investment apps' },
      { icon: 'GraduationCap', name: 'Education & EdTech', description: 'Learning apps, LMS, student portals' },
      { icon: 'Truck', name: 'Logistics & Delivery', description: 'Tracking apps, driver apps, dispatch systems' },
      { icon: 'Building2', name: 'Real Estate', description: 'Property search, virtual tours, CRM apps' },
      { icon: 'Users', name: 'Social & Community', description: 'Social networks, forums, dating apps' },
      { icon: 'Factory', name: 'Enterprise & HR', description: 'Workforce management, field service apps' },
    ],
  },
  whyChoose: {
    title: 'Why Choose NexGenAiTech for Mobile Development',
    description: 'We build mobile apps that are fast, beautiful, and built to scale.',
    benefits: [
      { icon: 'Zap', title: 'Cross-Platform Expertise', description: 'Deep expertise in Flutter and React Native enables us to deliver both iOS and Android apps with a single codebase, reducing cost and time by up to 40%.' },
      { icon: 'Rocket', title: 'App Store Launch Experience', description: 'We\'ve successfully launched 50+ apps on Google Play and App Store — we know the guidelines, review process, and optimization strategies inside out.' },
      { icon: 'Target', title: 'User-Centered Design', description: 'Our mobile apps are designed with users first — intuitive navigation, thumb-friendly interactions, fast load times, and delightful micro-interactions that boost engagement.' },
      { icon: 'Shield', title: 'Enterprise Security', description: 'Every app follows mobile security best practices — encrypted data storage, secure communication, certificate pinning, biometric authentication, and regulatory compliance.' },
      { icon: 'TrendingUp', title: 'Analytics & Insights', description: 'We integrate analytics (Firebase Analytics, Mixpanel, Amplitude) to track user behavior, engagement funnels, retention rates, and conversion metrics for data-driven optimization.' },
      { icon: 'Headphones', title: 'Long-Term Partnership', description: 'We don\'t disappear after launch. Our ongoing support plans include OS updates, feature development, performance monitoring, and 24/7 technical support.' },
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions About Mobile App Development',
    items: [
      { question: 'How much does mobile app development cost in India?', answer: 'Mobile app development costs in India vary by complexity. A simple app with basic features costs ₹1,00,000–₹3,00,000. A feature-rich app with backend, authentication, and integrations ranges from ₹3,00,000–₹10,00,000. Enterprise-grade apps with complex functionality can range from ₹10,00,000–₹30,00,000+. Cross-platform development with Flutter/React Native saves 30-40% compared to separate native apps.' },
      { question: 'How long does it take to develop a mobile app?', answer: 'A simple app takes 6–10 weeks. A feature-rich app with backend and integrations takes 12–20 weeks. Complex enterprise apps with advanced features may take 20–36 weeks. We follow agile sprints with 2-week cycles, providing regular demos and progress updates throughout development.' },
      { question: 'Should I choose Flutter, React Native, or native development?', answer: 'Flutter and React Native are ideal for most projects — they deliver near-native performance with significant cost savings by sharing code across platforms. Choose Flutter for beautiful UI and fast development. Choose React Native if your team has JavaScript expertise. Choose native (Kotlin/Swift) only if you need maximum performance or deep platform-specific integrations.' },
      { question: 'Do you handle app store submissions?', answer: 'Yes, we handle the complete app store submission process for both Google Play Store and Apple App Store. This includes preparing screenshots, descriptions, privacy policies, compliance documentation, and managing the review process. We also implement App Store Optimization (ASO) strategies for better organic visibility.' },
      { question: 'Can you update or redesign my existing mobile app?', answer: 'Absolutely. We specialize in app modernization — migrating legacy apps to Flutter or React Native, redesigning outdated UIs, adding new features, improving performance, and updating to latest OS versions. We can work with your existing backend or migrate to a new architecture.' },
      { question: 'Do you provide post-launch app maintenance?', answer: 'Yes, we offer comprehensive post-launch maintenance including OS compatibility updates, bug fixes, performance optimization, security patches, feature enhancements, analytics monitoring, and 24/7 emergency support. Our maintenance plans are flexible and scalable based on your needs.' },
      { question: 'Can my app work offline?', answer: 'Yes, we specialize in offline-first architecture. Your app can cache data locally, queue actions for later sync, and provide a seamless experience when connectivity is limited or unavailable. This is particularly important for apps in logistics, field services, and emerging markets.' },
      { question: 'How do you ensure app security?', answer: 'We follow comprehensive mobile security practices including encrypted local storage, SSL pinning, secure API communication, biometric authentication (fingerprint/face ID), code obfuscation, jailbreak/root detection, and regular security audits. We also ensure compliance with GDPR, HIPAA, and other applicable regulations.' },
      { question: 'Can you integrate third-party services into my app?', answer: 'Yes, we integrate a wide range of third-party services including payment gateways (Stripe, Razorpay), social login (Google, Facebook, Apple), maps (Google Maps, Mapbox), push notifications (FCM, APNS), analytics (Firebase, Mixpanel), CRMs, chat SDKs, and custom APIs.' },
      { question: 'Do you sign NDAs for mobile app projects?', answer: 'Yes, we sign Non-Disclosure Agreements before starting any project. We take confidentiality seriously and follow strict security protocols to protect your intellectual property, business logic, and proprietary data throughout the development process.' },
    ],
  },
  cta: {
    title: 'Ready to Launch Your Mobile App?',
    subtitle: 'Get a free consultation and detailed project estimate. Our mobile app experts will help you choose the right technology and plan your app development strategy.',
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Mobile App Development', href: '/mobile-app-development-company' },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Mobile App Development',
  description: 'Cross-platform and native mobile app development for Android and iOS using Flutter, React Native, Kotlin, and Swift.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.online',
    logo: 'https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+918055698328', availableLanguage: ['English', 'Hindi'] },
  },
  serviceType: 'Mobile App Development',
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
    { '@type': 'ListItem', position: 3, name: 'Mobile App Development', item: 'https://nexgenaitech.online/mobile-app-development-company' },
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

export default function MobileAppDevelopmentPage() {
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
