import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import EngineeringChatWidget from "@/components/apex/EngineeringChatWidget";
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
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Apex & Core Systems",
  "alternateName": "Apex & Core | Systems Engineering & Advisory",
  "url": "https://apexcore.systems",
  "description":
    "Authoritative technical engineering consultancy diagnosing operational bottlenecks and deploying durable digital architectures.",
  "telephone": "+1-838-203-7844",
  "email": "nishantsc0@proton.me",
  "address": [
    {
      "@type": "PostalAddress",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "addressCountry": "US"
    },
    {
      "@type": "PostalAddress",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "addressCountry": "US"
    },
    {
      "@type": "PostalAddress",
      "addressLocality": "London",
      "addressCountry": "GB"
    },
    {
      "@type": "PostalAddress",
      "addressLocality": "Bengaluru",
      "addressRegion": "KA",
      "addressCountry": "IN"
    }
  ],
  "knowsAbout": [
    "Systems Architecture",
    "Autonomous Voice Telephony",
    "Database Orchestration",
    "Programmatic Infrastructure",
    "Meta CAPI & Server-Side Attribution"
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#0D0F12] text-[#F3F4F6] antialiased selection:bg-[#2563EB] selection:text-white">
        {children}
        <EngineeringChatWidget />
      </body>
    </html>
  );
}
