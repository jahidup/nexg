import { Metadata } from 'next'
import IndustryPageClient, { IndustryPageData } from '@/components/layout/IndustryPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'NGO Management Software & Digital Solutions for Non-Profits | NexGenAiTech',
  description: 'NexGenAiTech provides NGO management software with donor management, volunteer management, project tracking, reporting dashboards, fundraising platforms, and impact measurement tools for non-profit organizations in India.',
  keywords: 'NGO software, non-profit technology, donor management system, volunteer management software, NGO fundraising platform, impact measurement tools, NGO reporting dashboard, non-profit CRM',
  alternates: { canonical: '/solutions-for-ngos' },
  openGraph: {
    title: 'NGO Management Software & Digital Solutions | NexGenAiTech',
    description: 'Empower your non-profit with donor management, volunteer tracking, project monitoring, and impact measurement tools.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NGO Management Software | NexGenAiTech',
    description: 'Complete digital solutions for non-profits and NGOs in India.',
  },
}

// ─── JSON-LD Structured Data ────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'NGO Management Software & Digital Solutions',
  description: 'Comprehensive NGO management software including donor management, volunteer coordination, project tracking, reporting dashboards, fundraising platforms, and impact measurement for non-profit organizations.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.com',
  },
  serviceType: 'NGO Management Software',
  industry: 'Non-Profit / NGO',
  areaServed: { '@type': 'Country', name: 'India' },
}

// ─── Page Data ──────────────────────────────────────────────────────────

const pageData: IndustryPageData = {
  hero: {
    badge: 'Solutions for NGOs',
    title: 'NGO Management Software & Digital Solutions for Non-Profits',
    subtitle: 'Empower your non-profit organization with NexGenAiTech\'s purpose-built digital platform — from donor management and volunteer coordination to project tracking, reporting dashboards, online fundraising, and impact measurement. Designed for Indian NGOs, trusts, and charitable organizations of all sizes.',
  },
  challenges: {
    title: 'Challenges NGOs & Non-Profits Face',
    description: 'Non-profit organizations in India do incredible work, but they often operate with limited budgets, small teams, and outdated tools. Managing donors, volunteers, projects, and compliance requirements without proper technology leads to inefficiency, transparency issues, and missed opportunities for growth and impact. Here are the critical challenges we help NGOs overcome:',
    items: [
      { icon: 'Users', title: 'Fragmented Donor Management', description: 'Donor information is scattered across Excel sheets, WhatsApp groups, and paper files, making it impossible to track giving history, send timely receipts, or nurture long-term relationships.' },
      { icon: 'HandHeart', title: 'Volunteer Coordination Challenges', description: 'Managing volunteer registrations, availability, skill matching, and hour tracking manually leads to underutilization and volunteer dissatisfaction.' },
      { icon: 'ClipboardList', title: 'Project Tracking & Accountability', description: 'Without centralized project management, NGOs struggle to track budgets, milestones, deliverables, and outcomes — especially when managing multiple projects simultaneously.' },
      { icon: 'FileBarChart', title: 'Complex Reporting Requirements', description: 'FCRA compliance, annual reports, donor reports, and board presentations require data from multiple sources, consuming weeks of staff time to compile.' },
      { icon: 'Megaphone', title: 'Limited Fundraising Reach', description: 'Most Indian NGOs lack professional online fundraising tools, relying on offline events, personal networks, and word-of-mouth — severely limiting their donor base and fundraising potential.' },
      { icon: 'BarChart3', title: 'No Impact Measurement System', description: 'Demonstrating social impact to donors, grant agencies, and stakeholders is critical but extremely difficult without structured data collection and visualization tools.' },
    ],
  },
  solutions: {
    title: 'Our NGO Solutions',
    description: 'Purpose-built digital tools to maximize your non-profit\'s impact and efficiency.',
    items: [
      { icon: 'HeartPulse', title: 'Donor Management CRM', description: 'A comprehensive donor database with donation history, communication logs, tax receipt automation, recurring donation management, and donor segmentation for targeted outreach campaigns.' },
      { icon: 'Users', title: 'Volunteer Management System', description: 'Online volunteer registration, availability scheduling, skill-based matching, hour tracking with certificates, and a volunteer portal for self-service updates and event sign-ups.' },
      { icon: 'Target', title: 'Project Tracking & Management', description: 'End-to-end project lifecycle management with budget tracking, milestone monitoring, team task assignment, document management, and real-time project status dashboards.' },
      { icon: 'FileBarChart', title: 'Reporting & Compliance Dashboard', description: 'Auto-generated reports for FCRA, 12A/80G compliance, annual reports, and donor-specific impact reports. Custom report builder with export to PDF and Excel.' },
      { icon: 'Megaphone', title: 'Online Fundraising Platform', description: 'Accept donations online via UPI, cards, and net banking with customizable campaign pages, recurring donation options, tax-exempt receipt automation, and social sharing tools.' },
      { icon: 'TrendingUp', title: 'Impact Measurement Tools', description: 'Define impact KPIs, collect beneficiary data through mobile forms, visualize outcomes with charts and maps, and generate compelling impact stories for donors and stakeholders.' },
      { icon: 'Globe2', title: 'Website & Storytelling Platform', description: 'Professional NGO website with blog, project showcase, beneficiary stories, team pages, and donation integration — designed to build trust and attract supporters.' },
      { icon: 'Mail', title: 'Communication & Engagement Hub', description: 'Multi-channel communication tools including email campaigns, WhatsApp broadcasts, SMS alerts, and volunteer event notifications — all automated and trackable.' },
    ],
  },
  features: {
    title: 'Key Features of Our NGO Software',
    description: 'Every feature is designed to help non-profits do more with less.',
    items: [
      { icon: 'Shield', title: 'FCRA & 12A/80G Compliance', description: 'Built-in compliance tools for Foreign Contribution Regulation Act, tax exemption certificates, and automated generation of compliance-ready reports for regulatory filings.' },
      { icon: 'Receipt', title: 'Automated Tax Receipts', description: 'Instant 80G tax-exempt receipts emailed to donors upon donation, with bulk receipt generation for offline donations and annual consolidated statements.' },
      { icon: 'Smartphone', title: 'Mobile Data Collection', description: 'Field workers can collect beneficiary data, photos, and GPS-tagged location data using mobile forms — even offline — with automatic sync when connectivity is restored.' },
      { icon: 'PieChart', title: 'Visual Impact Dashboards', description: 'Beautiful, shareable dashboards showing funds raised, beneficiaries served, project progress, volunteer hours, and geographic reach — perfect for stakeholder presentations.' },
      { icon: 'Lock', title: 'Role-Based Access Control', description: 'Define precise permissions for admins, project managers, field staff, volunteers, and board members to ensure data security and operational clarity.' },
      { icon: 'Globe', title: 'Multi-Project & Multi-Location', description: 'Manage multiple projects across different locations from a single dashboard with unified reporting, budgeting, and stakeholder communication tools.' },
    ],
  },
  benefits: {
    title: 'Transformative Benefits for Your NGO',
    description: 'Real outcomes that help you serve more people and tell your story better.',
    items: [
      { icon: 'TrendingUp', title: '3x More Donor Retention', description: 'Automated receipts, personalized thank-you messages, and regular impact updates build stronger donor relationships that lead to repeat giving.', metric: '3x' },
      { icon: 'Clock', title: '80% Less Reporting Time', description: 'Auto-generated compliance and impact reports eliminate weeks of manual data compilation, freeing your team to focus on mission-critical work.', metric: '80%' },
      { icon: 'HeartPulse', title: '50% More Online Donations', description: 'Professional fundraising pages with UPI integration and social sharing tools significantly increase online donation volume and average gift size.', metric: '50%' },
      { icon: 'Users', title: 'Better Volunteer Engagement', description: 'Self-service portal, automated scheduling, and hour tracking increase volunteer satisfaction, participation rates, and long-term retention.', metric: '60%' },
      { icon: 'Target', title: 'Complete Project Visibility', description: 'Real-time project dashboards ensure every rupee is accounted for, every milestone is tracked, and every stakeholder stays informed.', metric: '100%' },
      { icon: 'Award', title: 'Stronger Grant Proposals', description: 'Data-driven impact reports and outcome visualizations make your grant proposals more compelling and significantly improve funding success rates.', metric: '40%' },
    ],
  },
  technologies: {
    title: 'Technologies Behind Our NGO Solutions',
    description: 'Secure, reliable, and accessible technology for social impact.',
    items: ['Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'MongoDB', 'AWS', 'Razorpay API', 'WhatsApp Business API', 'Mapbox', 'Chart.js', 'Redis', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'SendGrid', 'Docker'],
  },
  caseStudy: {
    title: 'Success Story: Seva Foundation, Mumbai',
    client: 'Seva Foundation',
    industry: 'Child Education & Women Empowerment NGO — Mumbai, Maharashtra',
    challenge: 'Seva Foundation was managing 12 active projects across 5 districts in Maharashtra with a team of just 15 staff members. Donor data was maintained in scattered Excel sheets, resulting in missed renewal opportunities and delayed tax receipts. Field workers collected beneficiary data on paper forms that took weeks to digitize. The NGO needed to submit quarterly FCRA reports and annual impact reports to 8 corporate donors, but compiling this data took 3-4 weeks each time and was often inaccurate.',
    solution: 'NexGenAiTech deployed a comprehensive NGO management platform with a donor CRM (importing 3,000+ donor records), mobile data collection app for 20 field workers, automated FCRA and 80G compliance reporting, online fundraising with Razorpay integration, and visual impact dashboards. We also built a professional website with project showcases and a donation portal.',
    results: [
      'Donor retention rate improved from 35% to 72%',
      'Online donations increased by 200% in first year',
      'FCRA reporting time reduced from 3 weeks to 2 hours',
      'Field data collection became 90% faster with mobile app',
      'Secured 3 new corporate grants worth INR 45 lakhs',
      'Volunteer base grew from 80 to 250 active members',
    ],
  },
  cta: {
    title: 'Ready to Amplify Your NGO\'s Impact?',
    subtitle: 'Join 20+ non-profits across India that trust NexGenAiTech to power their digital operations. Get a free consultation and see how we can help your organization serve more people.',
  },
  breadcrumbs: [
    { label: 'Solutions', href: '/services' },
    { label: 'Solutions for NGOs' },
  ],
}

// ─── Page ───────────────────────────────────────────────────────────────

export default function SolutionsForNGOsPage() {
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