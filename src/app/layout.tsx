import React, { Suspense } from "react";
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
  metadataBase: new URL('https://apex-core-eta.vercel.app'),
  title: {
    default: "Apex & Core | Intelligent Systems & Software Engineering",
    template: "%s | Apex & Core",
  },
  description:
    "We build AI-powered automation, intelligent voice agents, and custom software solutions that help modern businesses simplify operations and scale efficiently.",
  keywords: [
    "AI Voice Agents",
    "AI Receptionist",
    "AI Business Automation",
    "CRM System Integrations",
    "Custom Software Development",
    "Data Engineering",
    "Apex & Core",
  ],
  authors: [{ name: "Apex & Core Software Engineering" }],
  openGraph: {
    title: "Apex & Core | Engineering Intelligent Systems for Modern Businesses",
    description: "AI Voice Agents, Business Automation, CRM Integrations, and Custom Software tailored for US businesses.",
    url: "https://apex-core-eta.vercel.app",
    siteName: "Apex & Core",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex & Core | Engineering Intelligent Systems",
    description: "AI-powered automation, voice receptionists, and custom software solutions for modern businesses.",
  },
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
  "telephone": "+1-650-491-3377",
  "email": "nishantsc0@proton.me",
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
        <Suspense fallback={null}>
          <EngineeringChatWidget />
        </Suspense>
      </body>
    </html>
  );
}
