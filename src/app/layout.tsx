import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Atkinson_Hyperlegible_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { CommandMenu } from "@/components/ui/command-menu";
import { PROJECTS } from "@/data/projects";
import { SITE_URL, EMAIL, LINKEDIN_URL, GITHUB_URL } from "@/data/site";

const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
  display: "swap",
});

const atkinsonMono = Atkinson_Hyperlegible_Mono({
  variable: "--font-atkinson-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aditya Chinchakar | Senior Product Designer, Accessibility & AI",
    template: "%s | Aditya Chinchakar",
  },
  description: "Senior Product Designer with 9+ years shipping AI-powered enterprise products, working at the intersection of accessibility and AI. Founder of Aulys, a WCAG 2.2 Figma plugin built solo.",
  keywords: [
    "Aditya Chinchakar",
    "Accessibility Product Designer",
    "WCAG 2.2",
    "AI Product Designer",
    "Design Systems Lead",
    "Enterprise UX Designer",
  ],
  authors: [{ name: "Aditya Chinchakar", url: SITE_URL }],
  creator: "Aditya Chinchakar",
  publisher: "Aditya Chinchakar",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Aditya Chinchakar — Senior Product Designer",
    title: "Aditya Chinchakar | Senior Product Designer, Accessibility & AI",
    description: "9+ years shipping AI enterprise products. Founder of Aulys (WCAG 2.2 Figma Plugin).",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Chinchakar | Senior Product Designer, Accessibility & AI",
    description: "9+ years shipping AI enterprise products. Founder of Aulys (WCAG 2.2 Figma Plugin).",
    creator: "@adityachinchakar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Aditya Chinchakar",
      url: SITE_URL,
      jobTitle: "Senior Product Designer",
      description: "Senior Product Designer with 9+ years shipping AI-powered EdTech, FinTech, and Enterprise SaaS products. Founder of Aulys — an AI accessibility SaaS and Figma plugin, conceived, designed, and coded solo. Focused on accessibility and AI-native enterprise products.",
      email: EMAIL,
      image: `${SITE_URL}/opengraph-image`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressCountry: "IN",
        addressRegion: "Maharashtra",
      },
      sameAs: [
        LINKEDIN_URL,
        GITHUB_URL,
        "https://medium.com/@adichinchakar",
      ],
      knowsAbout: [
        "Product Design", "UX Design", "Design Systems", "AI UX Design",
        "React", "Next.js", "TypeScript", "Figma", "WCAG 2.2 Accessibility",
        "Design Ops", "0-to-1 Product Development", "Enterprise UX",
        "EdTech UX", "FinTech UX", "AI Product Design", "Design Leadership",
        "Figma Plugin Development", "Generative AI Interfaces", "Prompt UX",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "Senior Product Designer",
        occupationLocation: { "@type": "City", name: "Pune, India" },
        skills: "Product Design, AI UX Design, Design Systems, Accessibility (WCAG 2.2), React, Next.js, Figma",
      },
      worksFor: { "@type": "Organization", name: "Infosys", url: "https://www.infosys.com" },
      alumniOf: [
        { "@type": "Organization", name: "Simplifai", url: "https://simplifai.ai" },
      ],
      founder: {
        "@type": "Organization",
        name: "Aulys",
        url: "https://aulys-app.vercel.app",
        description: "AI-powered accessibility SaaS: Figma Plugin scanning 500 layers in under 10 seconds for WCAG 2.2 compliance, plus a Web Audit tool with AI-powered remediation",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Google UX Design Professional Certificate",
          credentialCategory: "certification",
          recognizedBy: { "@type": "Organization", name: "Google" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Accessibility Specialist",
          credentialCategory: "certification",
          recognizedBy: { "@type": "Organization", name: "Uxcel" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "AI Associate",
          credentialCategory: "certification",
          recognizedBy: { "@type": "Organization", name: "Salesforce" },
          validFrom: "2024-09",
          validUntil: "2029-09",
        },
      ],
      award: "Simplifai Hackathon 2.0 Winner — 1st place, AI-driven workflow builder",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Aditya Chinchakar, product designer",
      description: "Portfolio of Aditya Chinchakar, a product designer specialising in accessibility. Case studies in enterprise AI products, design systems and accessibility tooling.",
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "ItemList",
      name: "Product Design Case Studies by Aditya Chinchakar",
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.conceptual ? `${p.company} (concept)` : p.company,
        url: `${SITE_URL}${p.href}`,
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${atkinson.variable} ${atkinsonMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="antialiased bg-zinc-50 text-zinc-600"
        suppressHydrationWarning
      >
        <SmoothScroll>
          {/* Skip to main content — WCAG 2.4.1 Bypass Blocks */}
          <a
            href="#main-content"
            className="absolute left-4 top-4 z-[9999] -translate-y-20 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white focus:translate-y-0 transition-transform"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
        <CommandMenu />
      </body>
    </html>
  );
}
