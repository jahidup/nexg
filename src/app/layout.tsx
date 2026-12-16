import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://nexgenaitech.online";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NexGenAiTech — AI-First Software & Technology Company",
    template: "%s · NexGenAiTech",
  },
  description:
    "NexGenAiTech builds intelligent digital experiences, AI-powered solutions and scalable software that help ambitious businesses innovate faster. AI development, custom software, web, mobile & SaaS.",
  keywords: [
    "AI development company",
    "AI agents",
    "business automation",
    "WhatsApp AI automation",
    "custom software development",
    "SaaS development",
    "web development company",
    "mobile app development",
    "Next.js",
    "NexGenAiTech",
    "Jahid Ansari",
  ],
  authors: [{ name: "Jahid Ansari — NexGenAiTech" }],
  creator: "NexGenAiTech",
  publisher: "NexGenAiTech",
  alternates: { canonical: "/" },
  icons: {
    icon: "https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png",
    apple: "https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png",
  },
  openGraph: {
    title: "NexGenAiTech — AI-First Software & Technology Company",
    description:
      "We build intelligent digital experiences, AI-powered solutions and scalable software that help ambitious businesses innovate faster.",
    url: SITE_URL,
    siteName: "NexGenAiTech",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png",
        width: 1200,
        height: 630,
        alt: "NexGenAiTech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexGenAiTech — AI-First Software & Technology Company",
    description:
      "Intelligent digital experiences, AI-powered solutions and scalable software for ambitious businesses.",
    images: ["https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NexGenAiTech",
  url: SITE_URL,
  logo: "https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png",
  description:
    "AI-first software and technology company building intelligent digital experiences, AI-powered solutions and scalable software.",
  founder: {
    "@type": "Person",
    name: "Jahid Ansari",
    jobTitle: "Founder, NexGenAiTech",
  },
  sameAs: ["https://nexgenaitech.online"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "contact@nexgenaitech.online",
      telephone: "+91-80556-98328",
      areaServed: "Worldwide",
      availableLanguage: ["English"],
    },
  ],
};

const jsonLdWebsite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NexGenAiTech",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdOrganization),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>
      <body
        className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          fontFamily:
            "var(--font-inter), var(--font-geist-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#101828] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
