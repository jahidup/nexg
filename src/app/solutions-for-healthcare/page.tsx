import { Metadata } from 'next'
import IndustryPageClient, { IndustryPageData } from '@/components/layout/IndustryPageClient'

// ─── SEO Metadata ──────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Healthcare Software Solutions | Medical App Development | NexGenAiTech',
  description: 'NexGenAiTech provides healthcare software solutions including hospital management systems, telemedicine platforms, patient portals, appointment booking, pharmacy management, and electronic health records for healthcare providers in India.',
  keywords: 'healthcare software, medical app development, telemedicine platform, hospital management system, patient portal, appointment booking system, pharmacy management software, electronic health records India',
  alternates: { canonical: '/solutions-for-healthcare' },
  openGraph: {
    title: 'Healthcare Software Solutions | Medical App Development | NexGenAiTech',
    description: 'Transform healthcare delivery with NexGenAiTech — hospital management, telemedicine, patient portals, and EHR solutions.',
    type: 'website',
    siteName: 'NexGenAiTech',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healthcare Software Solutions | NexGenAiTech',
    description: 'End-to-end healthcare technology solutions for Indian providers.',
  },
}

// ─── JSON-LD Structured Data ────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Healthcare Software Solutions & Medical App Development',
  description: 'Comprehensive healthcare technology solutions including hospital management systems, telemedicine platforms, patient portals, appointment booking, pharmacy management, and electronic health records.',
  provider: {
    '@type': 'Organization',
    name: 'NexGenAiTech',
    url: 'https://nexgenaitech.com',
  },
  serviceType: 'Healthcare Software Solutions',
  industry: 'Healthcare & Medical',
  areaServed: { '@type': 'Country', name: 'India' },
}

// ─── Page Data ──────────────────────────────────────────────────────────

const pageData: IndustryPageData = {
  hero: {
    badge: 'Solutions for Healthcare',
    title: 'Healthcare Software Solutions & Medical App Development',
    subtitle: 'Transform healthcare delivery with NexGenAiTech\'s comprehensive digital health platform — from hospital management systems and telemedicine to patient portals, smart appointment booking, pharmacy management, and electronic health records. Built for Indian hospitals, clinics, diagnostic labs, and healthcare startups.',
  },
  challenges: {
    title: 'Challenges Healthcare Providers Face',
    description: 'India\'s healthcare sector is undergoing rapid digital transformation, but providers face significant technology gaps that affect patient care, operational efficiency, and revenue management. From multi-specialty hospitals to individual clinics, healthcare organizations need robust, compliant, and user-friendly software solutions. Here are the critical challenges we address:',
    items: [
      { icon: 'FileText', title: 'Paper-Based Patient Records', description: 'Most Indian clinics and hospitals still rely on paper records, making it impossible to share patient history across departments, track treatment outcomes, or provide continuity of care.' },
      { icon: 'Calendar', title: 'Inefficient Appointment Management', description: 'Manual appointment booking leads to long waiting times, overbooked doctors, no-shows, and frustrated patients who cannot book or reschedule appointments easily.' },
      { icon: 'Stethoscope', title: 'Limited Telemedicine Capability', description: 'Post-COVID, patients expect virtual consultations, but most healthcare providers lack integrated video consultation tools, e-prescription systems, and digital follow-up workflows.' },
      { icon: 'Pill', title: 'Pharmacy & Inventory Chaos', description: 'Hospitals and pharmacies struggle with medicine stock management, expiry tracking, procurement planning, and billing integration — leading to stockouts and financial losses.' },
      { icon: 'Receipt', title: 'Complex Billing & Insurance', description: 'Healthcare billing involves multiple payers (cash, insurance, CGHS, ECHS), complex tariff structures, and compliance requirements that manual systems cannot handle efficiently.' },
      { icon: 'Lock', title: 'Data Security & Compliance', description: 'Patient health data is highly sensitive. Healthcare providers need HIPAA-compliant (or equivalent Indian standards) systems with encryption, audit trails, and access controls.' },
    ],
  },
  solutions: {
    title: 'Our Healthcare Solutions',
    description: 'End-to-end digital health solutions for every healthcare need.',
    items: [
      { icon: 'Building2', title: 'Hospital Management System (HMS)', description: 'A comprehensive HMS covering patient registration, OPD/IPD management, bed allocation, OT scheduling, lab integration, billing, and discharge summaries — all in one platform.' },
      { icon: 'Video', title: 'Telemedicine Platform', description: 'HIPAA-ready video consultation platform with appointment scheduling, waiting rooms, e-prescriptions, digital file sharing, and post-consultation follow-up workflows.' },
      { icon: 'Users', title: 'Patient Portal & Mobile App', description: 'A patient-facing app for booking appointments, accessing medical records, viewing lab results, consulting doctors online, managing prescriptions, and making payments.' },
      { icon: 'CalendarDays', title: 'Smart Appointment Booking', description: 'AI-powered appointment scheduling with doctor availability management, waiting time predictions, automatic reminders, rescheduling, and cancellation management.' },
      { icon: 'Pill', title: 'Pharmacy Management System', description: 'Complete pharmacy operations including medicine inventory tracking, expiry alerts, purchase orders, supplier management, billing with insurance integration, and stock analytics.' },
      { icon: 'Database', title: 'Electronic Health Records (EHR)', description: 'Centralized digital patient records with medical history, diagnoses, prescriptions, lab results, imaging reports, and treatment plans — accessible across departments and locations.' },
      { icon: 'FileBarChart', title: 'Lab & Diagnostic Management', description: 'Laboratory information system with sample tracking, test result entry, auto-generated reports, patient notification, and integration with hospital billing and EHR systems.' },
      { icon: 'BarChart3', title: 'Healthcare Analytics Dashboard', description: 'Real-time analytics for hospital administrators — bed occupancy rates, revenue per department, doctor utilization, patient flow, and clinical outcome metrics.' },
    ],
  },
  features: {
    title: 'Key Features of Our Healthcare Software',
    description: 'Built for the unique requirements of Indian healthcare.',
    items: [
      { icon: 'Lock', title: 'HIPAA-Grade Data Security', description: 'End-to-end encryption, role-based access, audit logging, and data masking ensure patient health information is protected to the highest standards of security and compliance.' },
      { icon: 'Smartphone', title: 'Doctor & Patient Mobile Apps', description: 'Native mobile apps for doctors (manage appointments, write e-prescriptions, view patient history) and patients (book, consult, track health records) on Android and iOS.' },
      { icon: 'Globe', title: 'ABDM & Ayushman Bharat Integration', description: 'Integration-ready with India\'s Ayushman Bharat Digital Mission (ABDM) for health ID, PHR, and interoperable health data exchange across healthcare providers.' },
      { icon: 'Receipt', title: 'Multi-Payer Billing Engine', description: 'Support for cash, insurance (TPA), CGHS, ECHS, and corporate empanelment billing with automated claim submission, tracking, and settlement workflows.' },
      { icon: 'Pill', title: 'E-Prescription & Pharmacy Integration', description: 'Digital prescriptions with drug interaction alerts, dosage calculations, and direct integration with pharmacy systems for seamless medicine dispensing.' },
      { icon: 'Cloud', title: 'Cloud-Hosted with 99.9% Uptime', description: 'Deployed on AWS/Google Cloud with auto-scaling, automated backups, disaster recovery, and CDN for fast access across India\'s diverse network conditions.' },
    ],
  },
  benefits: {
    title: 'Transformative Benefits for Healthcare Providers',
    description: 'Measurable improvements in patient care and operational efficiency.',
    items: [
      { icon: 'Clock', title: '50% Faster Patient Flow', description: 'Digital registration, smart appointments, and automated workflows reduce patient waiting times and increase the number of patients served per day.', metric: '50%' },
      { icon: 'TrendingUp', title: '30% Revenue Increase', description: 'Reduced no-shows, online payments, insurance integration, and better bed management lead to significant revenue improvement.', metric: '30%' },
      { icon: 'Stethoscope', title: 'Better Clinical Outcomes', description: 'EHR access, drug interaction alerts, and treatment history tracking enable doctors to make more informed decisions and reduce medical errors.', metric: '40%' },
      { icon: 'Users', title: '3x More Teleconsultations', description: 'An integrated telemedicine platform enables doctors to consult 3x more patients compared to in-person-only consultations.', metric: '3x' },
      { icon: 'Pill', title: 'Zero Medicine Stockouts', description: 'Automated inventory tracking, expiry alerts, and predictive procurement eliminate pharmacy stockouts and reduce medicine wastage.', metric: '0%' },
      { icon: 'Star', title: 'Higher Patient Satisfaction', description: 'Easy online booking, digital records access, and telemedicine convenience lead to significantly higher patient satisfaction and loyalty scores.', metric: '4.8/5' },
    ],
  },
  technologies: {
    title: 'Healthcare Technologies We Specialize In',
    description: 'Compliant, secure, and scalable technology for digital health.',
    items: ['Next.js', 'React Native', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS', 'WebRTC', 'DICOM/HL7 FHIR', 'Redis', 'Docker', 'Tailwind CSS', 'Prisma ORM', 'Twilio', 'Razorpay'],
  },
  caseStudy: {
    title: 'Success Story: CareWell Multi-Specialty Hospital',
    client: 'CareWell Hospital',
    industry: 'Multi-Specialty Hospital — Hyderabad, Telangana, 200+ Beds',
    challenge: 'CareWell Hospital, a 200-bed multi-specialty hospital in Hyderabad, was operating with a legacy desktop-based HMS that was 12 years old. The system was slow, prone to crashes, had no mobile capabilities, and could not integrate with modern lab equipment or insurance TPAs. Patient records were fragmented across departments, doctors had to physically visit the lab for reports, and the billing department spent hours reconciling insurance claims manually. Post-COVID, they urgently needed telemedicine capabilities.',
    solution: 'NexGenAiTech built a modern, cloud-based Hospital Management System with modules for patient registration, OPD/IPD management, pharmacy, laboratory, billing (with 8 TPA integrations), and a comprehensive EHR system. We deployed a telemedicine platform with video consultations and e-prescriptions, created patient and doctor mobile apps, and migrated 15 years of historical patient data. The entire system was deployed in phases over 4 months with zero downtime.',
    results: [
      'Patient wait time reduced from 45 minutes to 12 minutes',
      'Insurance claim processing time reduced by 70%',
      '1,500+ teleconsultations conducted in the first 3 months',
      'Pharmacy stockout incidents reduced to zero',
      'Doctor satisfaction score improved from 3.2 to 4.7 out of 5',
      'Revenue per bed increased by 25% due to better utilization',
    ],
  },
  cta: {
    title: 'Ready to Digitize Your Healthcare Practice?',
    subtitle: 'Join 15+ healthcare providers across India that trust NexGenAiTech for their digital health infrastructure. Get a free consultation and personalized demo.',
  },
  breadcrumbs: [
    { label: 'Solutions', href: '/services' },
    { label: 'Solutions for Healthcare' },
  ],
}

// ─── Page ───────────────────────────────────────────────────────────────

export default function SolutionsForHealthcarePage() {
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