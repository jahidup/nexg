'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import ScrollProgress from '@/components/layout/ScrollProgress'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main className="flex-1">

        {/* ── Page Hero ─────────────────────────────────────────────────── */}
        <section className="page-hero">
          <div className="mongo-container text-center">
            <motion.span
              className="badge-green-soft mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Legal
            </motion.span>
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl text-on-dark mb-6"
              style={{ fontWeight: 500 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Privacy Policy
            </motion.h1>
            <motion.p
              className="text-on-dark-muted text-lg max-w-2xl mx-auto"
              style={{ fontWeight: 400 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Last updated: January 1, 2025
            </motion.p>
          </div>
        </section>

        {/* ── Green Divider ──────────────────────────────────────────────── */}
        <div className="green-divider" />

        {/* ── Main Content ──────────────────────────────────────────────── */}
        <section className="bg-surface section-spacing">
          <div className="mongo-container max-w-4xl mx-auto">
            <div className="mongo-card">

              {/* 1. Introduction */}
              <div className="mb-2">
                <h2 className="text-heading-3 text-ink mb-4">1. Introduction</h2>
              </div>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                NexGenAiTech (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting the privacy and security of your personal information. This Privacy Policy describes how we collect, use, disclose, store, and protect information when you visit our website, use our services, or interact with us in any capacity. By accessing our website or engaging our services, you acknowledge that you have read, understood, and agree to the practices described in this Privacy Policy. We encourage you to read this document carefully and to contact us if you have any questions or concerns.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 2. Information We Collect */}
              <h2 className="text-heading-3 text-ink mb-4">2. Information We Collect</h2>

              <h3 className="text-heading-4 text-ink mb-3 mt-6">2.1 Personal Information</h3>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                We may collect personally identifiable information that you voluntarily provide to us when you fill out contact forms, request a quote, subscribe to our newsletter, or engage our services. This information may include your full name, email address, phone number, company or organization name, job title, physical address, and any other details you choose to share. We only collect personal information that is necessary to fulfill the purposes for which it was provided, and we do not collect more information than is reasonably required.
              </p>

              <h3 className="text-heading-4 text-ink mb-3">2.2 Usage Data</h3>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                When you access our website, we automatically collect certain usage data and technical information. This includes your IP address, browser type and version, operating system, referring URLs, pages visited, time spent on each page, click patterns, device identifiers, and the date and time of your visit. This data is collected passively through cookies, web beacons, and similar tracking technologies, and is used to analyze trends, improve our website&apos;s functionality, and enhance your overall experience.
              </p>

              <h3 className="text-heading-4 text-ink mb-3">2.3 Cookies</h3>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                We use cookies and similar tracking technologies to enhance your browsing experience, remember your preferences, and gather analytical data about how our website is used. Cookies are small text files stored on your device that help us recognize your browser and capture certain information. You can configure your browser to reject all or some cookies, or to alert you when a cookie is being set, though doing so may affect the functionality of certain features on our website.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 3. How We Use Your Information */}
              <h2 className="text-heading-3 text-ink mb-4">3. How We Use Your Information</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                We use the information we collect for a variety of legitimate business purposes. These include providing, maintaining, and improving our services; processing and fulfilling your requests and transactions; communicating with you regarding project updates, support inquiries, and service-related announcements; personalizing your experience and delivering content tailored to your interests; analyzing usage patterns to optimize our website and services; detecting, preventing, and addressing technical issues, fraud, or security threats; and complying with applicable legal obligations. We do not sell, rent, or trade your personal information to third parties for their marketing purposes.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 4. Information Sharing & Disclosure */}
              <h2 className="text-heading-3 text-ink mb-4">4. Information Sharing &amp; Disclosure</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                We do not share your personal information with third parties except in the following circumstances: when we have obtained your explicit consent to do so; when disclosure is necessary to comply with a legal obligation, court order, or governmental request; when we engage trusted third-party service providers who assist us in operating our website, conducting our business, or serving you, provided that these parties agree to keep your information confidential and use it only as instructed by us; or when we believe that disclosure is necessary to protect our rights, your safety, or the safety of others, investigate fraud, or respond to a government request. We may also share aggregated, non-personally identifiable information for analytical and marketing purposes.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 5. Data Security */}
              <h2 className="text-heading-3 text-ink mb-4">5. Data Security</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include encryption of data in transit using SSL/TLS protocols, secure storage of data at rest, regular security audits and vulnerability assessments, access controls that limit who can view and handle your data, and employee training on data protection best practices. While we strive to use commercially acceptable means to protect your information, no method of transmission over the Internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 6. Cookies & Tracking Technologies */}
              <h2 className="text-heading-3 text-ink mb-4">6. Cookies &amp; Tracking Technologies</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Our website uses various types of cookies to enhance and personalize your experience. Essential cookies are required for the basic functionality of our website and cannot be disabled. Analytical cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. Marketing cookies may be used to track visitors across websites to display relevant advertisements. We also use web beacons, pixel tags, and similar technologies to monitor page activity and compile aggregate statistics about website usage. You can manage your cookie preferences through your browser settings at any time.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 7. Third-Party Services */}
              <h2 className="text-heading-3 text-ink mb-4">7. Third-Party Services</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Our website and services may contain links to third-party websites, plugins, or integrations, including analytics tools, payment processors, and communication platforms. These third-party services may collect information about you when you interact with their content or features. We are not responsible for the privacy practices of these third-party services, and we encourage you to review their respective privacy policies before providing any personal information. The inclusion of any third-party link or service on our website does not imply our endorsement or sponsorship of that service.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 8. Your Rights */}
              <h2 className="text-heading-3 text-ink mb-4">8. Your Rights</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Depending on your jurisdiction, you may have certain rights regarding your personal information. These rights may include the right to access the personal information we hold about you; the right to request correction of any inaccurate or incomplete data; the right to request deletion of your personal information, subject to certain legal exceptions; the right to data portability, allowing you to receive your data in a structured, commonly used, and machine-readable format; the right to restrict or object to the processing of your personal information in certain circumstances; and the right to withdraw your consent at any time where processing is based on consent. To exercise any of these rights, please contact us using the details provided below, and we will respond to your request within a reasonable timeframe.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 9. Children's Privacy */}
              <h2 className="text-heading-3 text-ink mb-4">9. Children&apos;s Privacy</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Our website and services are not directed at individuals under the age of 16, and we do not knowingly collect personal information from children. If we become aware that we have inadvertently collected personal information from a child without verification of parental consent, we will take immediate steps to delete that information from our systems. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us immediately so that we can take appropriate action to remove such data.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 10. Changes to This Policy */}
              <h2 className="text-heading-3 text-ink mb-4">10. Changes to This Policy</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                We reserve the right to update or modify this Privacy Policy at any time to reflect changes in our practices, technologies, legal requirements, or other factors. When we make material changes, we will update the &quot;Last updated&quot; date at the top of this page and, where appropriate, provide you with additional notice such as a prominent announcement on our website. We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information. Your continued use of our website or services after any changes to this Policy constitutes your acceptance of the revised terms.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 11. Contact Us */}
              <h2 className="text-heading-3 text-ink mb-4">11. Contact Us</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please do not hesitate to reach out to us. You can contact NexGenAiTech by visiting our Contact page, sending an email to our support team, or messaging us directly through our website&apos;s chat feature. We are committed to addressing your privacy-related inquiries promptly and transparently, and we will respond to all legitimate requests within a reasonable period.
              </p>

            </div>
          </div>
        </section>

        {/* ── CTA Banner ────────────────────────────────────────────────── */}
        <section className="section-spacing-sm">
          <div className="mongo-container max-w-4xl mx-auto">
            <div className="cta-banner-dark text-center">
              <h2 className="text-heading-3 text-on-dark mb-4">
                Questions about our privacy practices?
              </h2>
              <p className="text-on-dark-muted mb-8 max-w-xl mx-auto">
                We&apos;re here to help. Reach out to our team for any privacy-related inquiries or concerns.
              </p>
              <Link href="/contact" className="btn-on-dark">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
