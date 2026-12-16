import { Metadata } from 'next'
import IndustryPageClient, { IndustryPageData } from '@/components/layout/IndustryPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'School Management Software & Digital Solutions for Schools | NexGenAiTech',
  description: 'NexGenAiTech provides comprehensive school management software, LMS platforms, online exam systems, attendance tracking, parent portals, fee management, and digital classroom solutions for schools across India.',
  keywords: 'school ERP, school management software, LMS for schools, education technology India, school management system, online exam platform, digital classroom, parent portal software, fee management system, attendance tracking system',
  alternates: { canonical: '/solutions-for-schools' },
  openGraph: {
    title: 'School Management Software & Digital Solutions for Schools | NexGenAiTech',
    description: 'Transform your school with NexGenAiTech\'s comprehensive digital solutions — school ERP, LMS, online exams, attendance tracking, parent portals, and more.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'School Management Software | NexGenAiTech',
    description: 'Comprehensive digital solutions for schools — ERP, LMS, online exams, and more.',
  },
}

// ─── JSON-LD Structured Data ────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'School Management Software & Digital Solutions',
  description: 'Comprehensive school management software including ERP, LMS, online exam systems, attendance tracking, parent portals, fee management, and digital classroom solutions.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.com',
  },
  serviceType: 'School Management Software',
  industry: 'Education',
  areaServed: { '@type': 'Country', name: 'India' },
}

// ─── Page Data ──────────────────────────────────────────────────────────

const pageData: IndustryPageData = {
  hero: {
    badge: 'Solutions for Schools',
    title: 'School Management Software & Digital Solutions for Schools',
    subtitle: 'Empower your school with NexGenAiTech\'s comprehensive digital ecosystem — from school ERP and learning management systems to online exams, attendance tracking, parent portals, and smart fee management. Built for CBSE, ICSE, and state board schools across India.',
  },
  challenges: {
    title: 'Challenges Schools Face Today',
    description: 'Indian schools are under increasing pressure to digitize operations while maintaining academic excellence. Manual processes, disconnected communication channels, and lack of real-time data visibility create significant operational bottlenecks that affect administrators, teachers, parents, and students alike. Below are the most critical challenges we help schools overcome:',
    items: [
      { icon: 'FileText', title: 'Manual Record Keeping', description: 'Schools still rely on paper-based registers for attendance, grades, and fee collection, leading to data loss, errors, and inefficiency.' },
      { icon: 'Users', title: 'Parent-Teacher Communication Gap', description: 'Lack of a unified platform means important updates about student progress, events, and emergencies get delayed or lost entirely.' },
      { icon: 'CalendarDays', title: 'Complex Scheduling & Timetables', description: 'Managing timetables, exam schedules, and parent-teacher meetings across hundreds of students and dozens of teachers is error-prone without automation.' },
      { icon: 'Receipt', title: 'Fee Collection & Financial Tracking', description: 'Manual fee tracking leads to pending dues, inaccurate financial reports, and lack of transparency with parents about payment status.' },
      { icon: 'Monitor', title: 'Limited Digital Learning Tools', description: 'Most schools lack integrated LMS platforms, making it impossible to deliver online classes, share study materials, or conduct digital assessments effectively.' },
      { icon: 'BarChart3', title: 'No Real-Time Analytics', description: 'School administrators struggle to get real-time insights on student performance, attendance trends, and financial health without a centralized dashboard.' },
    ],
  },
  solutions: {
    title: 'Our School Solutions',
    description: 'End-to-end digital solutions designed to transform every aspect of school operations.',
    items: [
      { icon: 'Database', title: 'School ERP System', description: 'A centralized school ERP that handles student enrollment, staff management, academic records, and administrative workflows in one unified platform.' },
      { icon: 'BookOpen', title: 'Learning Management System (LMS)', description: 'An intuitive LMS for creating and delivering digital lessons, sharing study materials, assigning homework, and tracking student learning progress.' },
      { icon: 'ClipboardList', title: 'Online Examination Platform', description: 'A secure, anti-cheating online exam system supporting multiple question types, automatic grading, and detailed performance analytics for every student.' },
      { icon: 'UserCheck', title: 'Smart Attendance Tracking', description: 'Biometric, RFID, and QR-code based attendance systems with real-time SMS/WhatsApp notifications to parents when their child arrives or leaves school.' },
      { icon: 'PhoneCall', title: 'Parent Portal & Communication', description: 'A dedicated parent app and web portal for viewing grades, attendance, fee status, homework assignments, and communicating directly with teachers.' },
      { icon: 'Receipt', title: 'Fee Management System', description: 'Automated fee collection with online payment integration (UPI, cards, net banking), auto-generated receipts, overdue reminders, and comprehensive financial reports.' },
      { icon: 'Video', title: 'Digital Classroom Solution', description: 'Integrated virtual classroom tools with live video lectures, screen sharing, interactive whiteboards, and session recording for hybrid and remote learning.' },
      { icon: 'BarChart3', title: 'Analytics & Reporting Dashboard', description: 'Real-time dashboards for school administrators showing student performance trends, attendance analytics, fee collection status, and teacher productivity metrics.' },
    ],
  },
  features: {
    title: 'Key Features of Our School Software',
    description: 'Every feature is designed for the unique needs of Indian schools.',
    items: [
      { icon: 'Smartphone', title: 'Mobile-First Design', description: 'Admin, teacher, parent, and student apps available on Android and iOS for on-the-go access to all school information and services.' },
      { icon: 'Lock', title: 'CBSE/ICSE Compliance', description: 'Report card formats, grading systems (CCE, percentage, GPA), and assessment structures aligned with CBSE, ICSE, and state board guidelines.' },
      { icon: 'Globe', title: 'Multi-Language Support', description: 'Interface available in English, Hindi, and regional languages to ensure accessibility for teachers, parents, and staff across India.' },
      { icon: 'Cloud', title: 'Cloud-Hosted & Secure', description: 'Data hosted on secure AWS/Google Cloud servers with 256-bit encryption, automated daily backups, and 99.9% uptime guarantee.' },
      { icon: 'Zap', title: 'Bulk Data Operations', description: 'Import and export student data, attendance records, and fee reports in bulk using Excel/CSV — ideal for beginning-of-year operations.' },
      { icon: 'Settings', title: 'Customizable Workflows', description: 'Configure grading systems, fee structures, academic calendars, and notification templates to match your school\'s unique policies and brand.' },
    ],
  },
  benefits: {
    title: 'Quantifiable Benefits for Your School',
    description: 'Measurable impact that transforms school operations and student outcomes.',
    items: [
      { icon: 'TrendingUp', title: '60% Reduction in Administrative Work', description: 'Automate attendance, grading, fee collection, and report generation — freeing up staff for more impactful tasks.', metric: '60%' },
      { icon: 'Clock', title: 'Real-Time Parent Communication', description: 'Instant notifications for attendance, grades, and school events keep parents engaged and informed at all times.', metric: '24/7' },
      { icon: 'BarChart3', title: 'Improved Student Performance', description: 'Data-driven insights help teachers identify struggling students early and provide targeted interventions.', metric: '35%' },
      { icon: 'Wallet', title: 'Faster Fee Collection', description: 'Online payment integration and automated reminders reduce pending dues significantly within the first quarter.', metric: '85%' },
      { icon: 'Shield', title: '100% Data Security', description: 'Enterprise-grade security with encrypted data storage, role-based access control, and GDPR-compliant data handling.', metric: '100%' },
      { icon: 'Star', title: 'Enhanced School Reputation', description: 'A professional digital presence and transparent parent communication boost your school\'s brand and attract more admissions.', metric: '40%' },
    ],
  },
  technologies: {
    title: 'Technologies We Use for School Solutions',
    description: 'Built with modern, scalable, and secure technology stacks.',
    items: ['Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'MongoDB', 'AWS S3', 'Firebase', 'Redis', 'Razorpay API', 'Twilio/WhatsApp API', 'Docker', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'Framer Motion', 'Chart.js'],
  },
  caseStudy: {
    title: 'Success Story: Delhi Public School, Noida',
    client: 'Delhi Public School, Noida Extension',
    industry: 'K-12 Education — CBSE Affiliated, 2,500+ Students',
    challenge: 'The school was managing 2,500+ students across 80 classrooms using spreadsheets and manual registers. Fee collection was delayed by 45+ days on average, parent complaints about communication gaps were rising, and the administration team spent 6+ hours daily on paperwork. During COVID, the school struggled to conduct online classes and exams, losing an entire academic quarter.',
    solution: 'NexGenAiTech deployed a comprehensive School ERP with integrated LMS, online examination platform, automated fee management with Razorpay integration, and a dedicated parent mobile app. We migrated all existing student data, configured CBSE-compliant report card formats, and trained 120+ teachers and staff members over a 3-week onboarding period.',
    results: [
      'Fee collection time reduced from 45 days to 7 days',
      '95% parent adoption of the mobile app within 2 months',
      '60% reduction in administrative paperwork',
      '3,000+ online exams conducted seamlessly in first year',
      '40% increase in new admissions due to improved digital presence',
      'Zero data loss with automated cloud backups',
    ],
  },
  cta: {
    title: 'Ready to Digitize Your School?',
    subtitle: 'Join 50+ schools across India that trust NexGenAiTech for their digital transformation. Get a free demo and customized proposal for your school.',
  },
  breadcrumbs: [
    { label: 'Solutions', href: '/services' },
    { label: 'Solutions for Schools' },
  ],
}

// ─── Page ───────────────────────────────────────────────────────────────

export default function SolutionsForSchoolsPage() {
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