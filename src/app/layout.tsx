import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ApexAssistant from "@/components/apex/ApexAssistant";
import AmbientAiBackdrop from "@/components/apex/AmbientAiBackdrop";
import DemoAccessProvider from "@/components/apex/DemoAccessProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Apex & Core | Systems Engineering & Advisory",
  description:
    "Engineering durable digital operations. We audit before we build. Institutional technical consultancy for custom headless platforms, sub-480ms autonomous voice telephony, and deep CRM database orchestration.",
  keywords: [
    "Systems Engineering",
    "Technical Advisory",
    "Autonomous Voice Telephony",
    "Headless Architecture",
    "CRM Orchestration",
    "Closed-Loop Attribution",
    "Feasibility Audit",
    "Apex & Core Systems",
  ],
  authors: [{ name: "Apex & Core Systems Engineering Group" }],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Apex & Core Systems",
  "alternateName": "Apex & Core | Systems Engineering & Advisory",
  "url": "https://apexcore.systems",
  "description":
    "Authoritative technical engineering consultancy diagnosing operational bottlenecks and deploying durable digital architectures.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "DLF Phase-3",
    "addressLocality": "Gurgaon",
    "addressRegion": "Haryana",
    "addressCountry": "IN"
  },
  "knowsAbout": [
    "Systems Architecture",
    "Autonomous Voice Telephony",
    "Database Orchestration",
    "Programmatic Infrastructure",
    "Meta CAPI & Server-Side Attribution"
  ],
  "sameAs": [
    "https://www.linkedin.com/in/apex-core-19baa2452/",
    "https://www.facebook.com/people/ApexCore/61577349102517/",
    "https://www.instagram.com/apex_core_advisory/"
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#2563EB] selection:text-white relative">
        <DemoAccessProvider>
          <AmbientAiBackdrop />
          <div className="relative z-10 min-h-screen flex flex-col">
            {children}
          </div>
          <Suspense fallback={null}>
            <ApexAssistant />
          </Suspense>
        </DemoAccessProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
