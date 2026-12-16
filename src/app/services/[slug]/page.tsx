import { Metadata } from 'next'
import { SERVICE_META, SERVICE_SLUGS, SERVICES_DATA, WA_NUMBER } from '@/lib/constants'
import ServiceDetailClient from './ServiceDetailClient'

// ─── Static Params ──────────────────────────────────────────────────────

export async function generateStaticParams() {
  return Object.keys(SERVICE_META).map((slug) => ({ slug }))
}

// ─── Dynamic Metadata ────────────────────────────────────────────────────

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const meta = SERVICE_META[slug]

  if (!meta) {
    return {
      title: 'Service Not Found | NexGenAiTech',
      description: 'The service you are looking for does not exist.',
    }
  }

  const serviceEntry = SERVICES_DATA.find(
    (s) => SERVICE_SLUGS[s.title] === slug
  )

  return {
    title: meta.metaTitle,
    description: meta.metaDescription,
    openGraph: {
      title: meta.metaTitle,
      description: meta.metaDescription,
      type: 'website',
      siteName: 'NexGenAiTech',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.metaTitle,
      description: meta.metaDescription,
    },
    alternates: {
      canonical: `/services/${slug}`,
    },
  }
}

// ─── Page ────────────────────────────────────────────────────────────────

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const meta = SERVICE_META[slug]

  if (!meta) {
    return <ServiceDetailClient slug={slug} />
  }

  const serviceEntry = SERVICES_DATA.find(
    (s) => SERVICE_SLUGS[s.title] === slug
  )

  return (
    <>
      {/* JSON-LD Structured Data for Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: serviceEntry?.title || meta.metaTitle,
            description: meta.metaDescription,
            provider: {
              '@type': 'Organization',
              name: 'NexGenAiTech',
              url: 'https://nexgenaitech.online',
              telephone: `+91${WA_NUMBER.slice(0, 10)}`,
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                telephone: `+91${WA_NUMBER.slice(0, 10)}`,
                availableLanguage: ['English', 'Hindi'],
              },
            },
            serviceType: serviceEntry?.title || meta.metaTitle,
            areaServed: 'Worldwide',
            offers: {
              '@type': 'Offer',
              availability: 'https://schema.org/InStock',
              priceCurrency: 'INR',
            },
          }),
        }}
      />
      <ServiceDetailClient slug={slug} />
    </>
  )
}
