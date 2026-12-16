import { Metadata } from 'next'
import IndustryPageClient, { IndustryPageData } from '@/components/layout/IndustryPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Coaching Center Management Software | Online Platform for Coaching | NexGenAiTech',
  description: 'NexGenAiTech provides coaching center management software with student enrollment, batch management, online classes, test series, progress tracking, payment collection, and video course platforms for coaching institutes across India.',
  keywords: 'coaching management, coaching center software, online coaching platform, coaching institute ERP, student enrollment system, batch management software, test series platform, coaching payment management',
  alternates: { canonical: '/solutions-for-coaching-centers' },
  openGraph: {
    title: 'Coaching Center Management Software | NexGenAiTech',
    description: 'Complete digital platform for coaching centers — enrollment, batch management, online classes, test series, and payment collection.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coaching Center Management Software | NexGenAiTech',
    description: 'End-to-end digital solutions for coaching institutes in India.',
  },
}

// ─── JSON-LD Structured Data ────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Coaching Center Management Software',
  description: 'Complete coaching center management software with student enrollment, batch management, online classes, test series platforms, progress tracking, and automated payment collection.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.com',
  },
  serviceType: 'Coaching Center Management Software',
  industry: 'Education — Coaching Institutes',
  areaServed: { '@type': 'Country', name: 'India' },
}

// ─── Page Data ──────────────────────────────────────────────────────────

const pageData: IndustryPageData = {
  hero: {
    badge: 'Solutions for Coaching Centers',
    title: 'Coaching Center Management Software & Online Platform',
    subtitle: 'Scale your coaching institute with NexGenAiTech\'s all-in-one digital platform — from student enrollment and batch management to live online classes, automated test series, real-time progress tracking, and seamless payment collection. Built for JEE, NEET, UPSC, CA, and competitive exam coaching centers.',
  },
  challenges: {
    title: 'Challenges Coaching Centers Face',
    description: 'The coaching industry in India is booming, but most institutes still operate with fragmented tools and manual processes. As student volumes grow and competition intensifies, coaching centers need robust digital infrastructure to manage operations efficiently and deliver exceptional learning experiences. Here are the key pain points we solve:',
    items: [
      { icon: 'Users', title: 'Unstructured Enrollment Process', description: 'Walk-in inquiries, phone calls, and WhatsApp messages create chaos in student enrollment. Tracking leads, follow-ups, and conversions is nearly impossible without a system.' },
      { icon: 'CalendarDays', title: 'Complex Batch & Schedule Management', description: 'Managing multiple batches across different courses, time slots, teachers, and classrooms leads to scheduling conflicts and student confusion.' },
      { icon: 'Video', title: 'Limited Online Teaching Capability', description: 'Most coaching centers lack the infrastructure for quality online classes — no integrated video platform, no recording, no interactive tools for doubt resolution.' },
      { icon: 'ClipboardList', title: 'Manual Test & Assessment Process', description: 'Creating, conducting, and evaluating tests manually is time-consuming, prone to errors, and doesn\'t provide the analytics students need to improve.' },
      { icon: 'BarChart3', title: 'No Visibility Into Student Progress', description: 'Without a centralized system, teachers and center owners cannot track individual student performance trends, weak areas, or dropout risks.' },
      { icon: 'Receipt', title: 'Payment Collection Headaches', description: 'Tracking installments, pending dues, and generating receipts manually leads to revenue leakage and disputes with students and parents.' },
    ],
  },
  solutions: {
    title: 'Our Coaching Center Solutions',
    description: 'A comprehensive digital platform to manage, teach, and grow your coaching center.',
    items: [
      { icon: 'UserCheck', title: 'Student Enrollment & CRM', description: 'A complete lead management system with inquiry tracking, automated follow-up reminders, admission workflows, and conversion analytics to maximize enrollments.' },
      { icon: 'CalendarDays', title: 'Batch & Schedule Management', description: 'Intelligent batch scheduling with conflict detection, teacher assignment, classroom allocation, and automatic student notifications for any schedule changes.' },
      { icon: 'Video', title: 'Live Online Classes', description: 'HD video conferencing with interactive whiteboard, screen sharing, live polls, hand-raise for doubts, and automatic session recording for student revision.' },
      { icon: 'ClipboardList', title: 'Automated Test Series Platform', description: 'Create unlimited tests with question banks, set timers, enable anti-cheating measures, auto-grade objective questions, and generate detailed performance reports.' },
      { icon: 'TrendingUp', title: 'Student Progress Tracking', description: 'Visual dashboards showing each student\'s test scores, attendance, topic-wise accuracy, percentile rankings, and improvement trends over time.' },
      { icon: 'Wallet', title: 'Payment Collection & EMI Management', description: 'Online fee collection with UPI, cards, and net banking integration. Track installments, send auto-reminders for pending dues, and generate GST-compliant receipts.' },
      { icon: 'BookOpen', title: 'Video Course Library', description: 'Upload and organize recorded lectures, study materials, and PDFs into a structured course library that students can access anytime for self-paced learning.' },
      { icon: 'Megaphone', title: 'Marketing & Communication Tools', description: 'Built-in tools for WhatsApp bulk messaging, email campaigns, and SMS notifications for admissions, batch updates, test schedules, and promotional offers.' },
    ],
  },
  features: {
    title: 'Key Features of Our Coaching Platform',
    description: 'Every feature is built to address the specific needs of coaching institutes.',
    items: [
      { icon: 'Smartphone', title: 'Student & Teacher Mobile Apps', description: 'Dedicated Android and iOS apps for students (attend classes, take tests, view results) and teachers (conduct classes, evaluate answers, track attendance).' },
      { icon: 'Lock', title: 'Anti-Cheating Test System', description: 'Tab-switch detection, webcam proctoring, randomized question papers, and time-limited submissions ensure exam integrity for competitive exam prep.' },
      { icon: 'BarChart3', title: 'Advanced Analytics', description: 'Center-level analytics for revenue, enrollment trends, batch-wise performance, teacher ratings, and student retention rates with exportable reports.' },
      { icon: 'Globe', title: 'Multi-Branch Support', description: 'Manage multiple coaching center branches from a single dashboard — centralized student database, unified fee tracking, and cross-branch analytics.' },
      { icon: 'Mail', title: 'Automated Communication', description: 'Trigger-based WhatsApp and email notifications for fee reminders, class schedules, test results, and important announcements — no manual effort needed.' },
      { icon: 'Database', title: 'Question Bank Management', description: 'Organize questions by subject, chapter, difficulty level, and exam type. Supports math equations, diagrams, and code snippets in questions.' },
    ],
  },
  benefits: {
    title: 'Measurable Benefits for Your Coaching Center',
    description: 'Real impact that drives growth, efficiency, and student satisfaction.',
    items: [
      { icon: 'TrendingUp', title: '40% More Enrollments', description: 'Automated lead follow-ups and professional digital presence convert more inquiries into admissions.', metric: '40%' },
      { icon: 'Clock', title: '70% Less Admin Work', description: 'Automated scheduling, fee tracking, and communication free up your team to focus on teaching and student success.', metric: '70%' },
      { icon: 'BarChart3', title: 'Better Student Results', description: 'Data-driven insights, personalized test analytics, and recorded lectures help students improve their scores significantly.', metric: '30%' },
      { icon: 'Wallet', title: 'Faster Fee Realization', description: 'Online payments and automated reminders reduce average collection time and minimize pending dues.', metric: '50%' },
      { icon: 'Star', title: 'Higher Student Retention', description: 'Transparent progress tracking and regular communication keep students and parents engaged, reducing dropout rates.', metric: '25%' },
      { icon: 'Globe', title: 'Scale to Multiple Branches', description: 'Centralized management enables you to open and operate new branches without multiplying administrative overhead.', metric: '3x' },
    ],
  },
  technologies: {
    title: 'Technologies Powering Our Coaching Solutions',
    description: 'Enterprise-grade technology built for reliability and scale.',
    items: ['Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'MongoDB', 'AWS', 'WebRTC', 'FFmpeg', 'Razorpay API', 'WhatsApp Business API', 'Redis', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'Chart.js', 'Docker'],
  },
  caseStudy: {
    title: 'Success Story: Excel Academy, Kota',
    client: 'Excel Academy',
    industry: 'JEE/NEET Coaching — Kota, Rajasthan, 5,000+ Students',
    challenge: 'Excel Academy, a premier JEE and NEET coaching institute in Kota with 5,000+ students, was struggling to manage 200+ batches across multiple branches. Manual enrollment tracking resulted in 30% lead leakage, fee collection was delayed by 60+ days, and teachers had no way to track individual student performance across hundreds of tests. The institute also wanted to launch online classes to tap into the post-COVID digital learning market.',
    solution: 'NexGenAiTech built a custom coaching management platform with a student CRM, automated batch scheduling, WebRTC-powered live classes with recording, an anti-cheating test series engine, and Razorpay-integrated fee management. We also developed student and teacher mobile apps, migrated 5 years of historical student data, and set up automated WhatsApp communication for 10,000+ parents.',
    results: [
      '30% increase in student enrollments in first 6 months',
      'Fee collection cycle reduced from 60 days to 10 days',
      '85% student adoption of the mobile app within 45 days',
      '200+ online tests conducted monthly with auto-grading',
      'Successfully launched online batches reaching 1,200+ remote students',
      'Teacher workload reduced by 50% with automated grading',
    ],
  },
  cta: {
    title: 'Ready to Transform Your Coaching Center?',
    subtitle: 'Join 30+ coaching institutes across India that use NexGenAiTech to manage enrollments, deliver online classes, and grow their business. Get a free demo today.',
  },
  breadcrumbs: [
    { label: 'Solutions', href: '/services' },
    { label: 'Solutions for Coaching Centers' },
  ],
}

// ─── Page ───────────────────────────────────────────────────────────────

export default function SolutionsForCoachingCentersPage() {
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