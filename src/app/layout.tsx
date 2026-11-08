import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Synthetix AI | Autonomous AI Voice Agents, High-Conversion Websites & CRM Automation",
  description: "Deploy ultra-realistic 24/7 AI Voice Calling Agents, conversion-optimized websites with programmatic SEO & Ads feedback loops, and intelligent CRM outreach automations.",
  keywords: ["AI Voice Agent", "AI Calling Agent", "AI Web Design", "Programmatic SEO", "Meta Ads CAPI", "Google Ads Automation", "B2B CRM Automation", "Speed to Lead"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Synthetix AI",
  "url": "https://synthetix.ai",
  "email": "nishantsc0@proton.me",
  "telephone": "+1-838-203-7844",
  "description": "Autonomous AI growth engine for businesses: sub-480ms voice agents, programmatic SEO, and closed-loop Meta & Google Ads optimization.",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-838-203-7844",
      "contactType": "sales",
      "areaServed": "US",
      "availableLanguage": "en"
    },
    {
      "@type": "ContactPoint",
      "telephone": "+91-8825122097",
      "contactType": "customer service",
      "areaServed": ["IN", "Global"],
      "availableLanguage": ["en", "hi"]
    }
  ],
  "address": [
    {
      "@type": "PostalAddress",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "addressCountry": "US"
    },
    {
      "@type": "PostalAddress",
      "addressLocality": "Bengaluru",
      "addressRegion": "KA",
      "addressCountry": "IN"
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#090d16] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
