'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import ScrollProgress from '@/components/layout/ScrollProgress'

export default function TermsPage() {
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
              Terms of Service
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

              {/* 1. Acceptance of Terms */}
              <h2 className="text-heading-3 text-ink mb-4">1. Acceptance of Terms</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                By accessing or using the website, services, or products provided by NexGenAiTech (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). These Terms constitute a legally binding agreement between you (&quot;Client,&quot; &quot;you,&quot; or &quot;your&quot;) and NexGenAiTech. If you do not agree with any part of these Terms, you must discontinue use of our website and services immediately. We recommend that you review these Terms periodically, as your continued use of our services following any modifications constitutes your acceptance of the revised Terms.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 2. Services Description */}
              <h2 className="text-heading-3 text-ink mb-4">2. Services Description</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                NexGenAiTech provides a range of technology services including but not limited to artificial intelligence and machine learning development, full-stack web development, mobile application development, SaaS product development, UI/UX design, custom software development, and technical consulting. The specific scope, deliverables, timelines, and fees for each engagement will be outlined in a separate Statement of Work (SOW) or project proposal agreed upon by both parties. We reserve the right to modify, suspend, or discontinue any service or feature at any time with reasonable notice to affected clients.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 3. Client Obligations */}
              <h2 className="text-heading-3 text-ink mb-4">3. Client Obligations</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                As a client, you agree to provide accurate and complete information necessary for the successful completion of your project. This includes timely feedback on deliverables, access to relevant systems, assets, documentation, and stakeholder availability for discovery meetings and approval sessions. You are responsible for ensuring that all materials, content, and data you provide to us do not infringe upon the intellectual property rights of any third party. You agree not to use our services for any unlawful purpose and to comply with all applicable laws, regulations, and industry standards relevant to your project and business.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 4. Payment Terms */}
              <h2 className="text-heading-3 text-ink mb-4">4. Payment Terms</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Payment terms for each engagement will be specified in the applicable Statement of Work or project proposal. Unless otherwise agreed in writing, our standard payment structure requires an initial deposit before work commences, followed by milestone-based payments aligned with project deliverables. All invoices are due within the timeframe specified on the invoice, and late payments may incur a monthly interest charge of 1.5% on the outstanding balance. We reserve the right to pause or suspend work on any project where payments are overdue by more than 14 days beyond the due date. All fees are quoted in the currency specified in the SOW and are exclusive of applicable taxes unless stated otherwise.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 5. Intellectual Property */}
              <h2 className="text-heading-3 text-ink mb-4">5. Intellectual Property</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Upon full and final payment, all intellectual property rights in the custom deliverables created specifically for your project will be transferred to you, unless otherwise specified in the SOW. This transfer does not include our pre-existing proprietary tools, frameworks, libraries, or methodologies, which remain the exclusive property of NexGenAiTech. We retain the right to use general knowledge, skills, experience, and techniques acquired during the course of the engagement for future projects. You grant us a non-exclusive, royalty-free license to use, reproduce, and display your trademarks, logos, and brand materials solely for the purpose of performing the services and showcasing the completed project in our portfolio, unless you request otherwise in writing.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 6. Confidentiality */}
              <h2 className="text-heading-3 text-ink mb-4">6. Confidentiality</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Both parties agree to maintain the confidentiality of all proprietary and sensitive information shared during the course of the engagement. Confidential information includes, but is not limited to, business plans, technical specifications, source code, algorithms, trade secrets, financial data, client lists, and any information expressly designated as confidential. Neither party shall disclose, publish, or disseminate confidential information to any third party without the prior written consent of the disclosing party, except as required by law or as necessary to perform the obligations under the applicable SOW. These confidentiality obligations shall survive the termination or expiration of these Terms for a period of two (2) years.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 7. Limitation of Liability */}
              <h2 className="text-heading-3 text-ink mb-4">7. Limitation of Liability</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                To the maximum extent permitted by applicable law, NexGenAiTech shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, business opportunities, or goodwill, arising out of or in connection with these Terms or our services, regardless of the theory of liability. Our total aggregate liability for any and all claims arising under these Terms shall not exceed the total amount paid by you to us during the twelve (12) months immediately preceding the event giving rise to the claim. This limitation of liability applies regardless of whether the alleged liability is based on contract, tort, negligence, strict liability, or any other legal theory, even if we have been advised of the possibility of such damages.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 8. Warranty Disclaimer */}
              <h2 className="text-heading-3 text-ink mb-4">8. Warranty Disclaimer</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Our services are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, whether express, implied, or statutory, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that our services will be uninterrupted, error-free, or completely secure, or that any defects or errors will be corrected. While we strive to deliver high-quality work that meets the specifications outlined in the applicable SOW, we do not guarantee that the final deliverables will achieve any specific business results, revenue targets, or performance metrics beyond what is expressly agreed upon in writing.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 9. Termination */}
              <h2 className="text-heading-3 text-ink mb-4">9. Termination</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                Either party may terminate the services for convenience by providing thirty (30) days&apos; written notice to the other party. In the event of termination for convenience by the Client, the Client shall pay for all work completed up to the date of termination, as well as any non-cancellable expenses incurred on behalf of the project. Either party may terminate immediately upon written notice if the other party materially breaches these Terms or the applicable SOW and fails to cure such breach within fifteen (15) days of receiving notice of the breach. Upon termination, we will deliver all completed and in-progress work, source code, and documentation to you, subject to full payment of all outstanding invoices. Provisions that by their nature should survive termination shall remain in effect.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 10. Governing Law */}
              <h2 className="text-heading-3 text-ink mb-4">10. Governing Law</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                These Terms of Service shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts located in India. Before initiating any formal legal proceedings, both parties agree to attempt to resolve disputes through good-faith negotiation for a period of at least thirty (30) days. If negotiation fails, the dispute may be submitted to binding arbitration in accordance with the applicable arbitration rules, with the arbitration proceedings conducted in English.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 11. Changes to Terms */}
              <h2 className="text-heading-3 text-ink mb-4">11. Changes to Terms</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                NexGenAiTech reserves the right to modify, amend, or update these Terms of Service at any time at our sole discretion. When we make material changes to these Terms, we will update the &quot;Last updated&quot; date at the top of this page and provide notice through our website or via email to registered users. Your continued use of our website and services following the posting of revised Terms constitutes your acceptance of and agreement to the updated Terms. If you do not agree with the modified Terms, you must cease all use of our services and contact us to arrange for the orderly termination of any ongoing engagement.
              </p>

              <div className="green-divider-sm my-8" />

              {/* 12. Contact Information */}
              <h2 className="text-heading-3 text-ink mb-4">12. Contact Information</h2>
              <p className="text-body-md text-slate leading-relaxed mb-4">
                If you have any questions, concerns, or feedback regarding these Terms of Service, or if you need to report a violation of these Terms, please contact us through our Contact page, by email, or via the chat feature on our website. Our team will review your inquiry and respond within a reasonable timeframe. We value open communication and are committed to resolving any issues or disputes amicably and efficiently.
              </p>

            </div>
          </div>
        </section>

        {/* ── CTA Banner ────────────────────────────────────────────────── */}
        <section className="section-spacing-sm">
          <div className="mongo-container max-w-4xl mx-auto">
            <div className="cta-banner-dark text-center">
              <h2 className="text-heading-3 text-on-dark mb-4">
                Questions about our terms?
              </h2>
              <p className="text-on-dark-muted mb-8 max-w-xl mx-auto">
                We&apos;re happy to clarify anything. Get in touch with our team for assistance.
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
