import type { Metadata } from 'next';
import LandingClient from './LandingClient';
import { BRAND_INFO } from '@/data/apexData';

export const metadata: Metadata = {
  title: '24/7 AI Voice Receptionist | Test Live Demo — Apex & Core',
  description: `Never miss another customer call. Our 24/7 AI Voice Receptionist answers in under 1 second, shares hours & info, and books appointments automatically. Call live demo: ${BRAND_INFO.phoneDisplay}.`,
  openGraph: {
    title: '24/7 AI Voice Receptionist — Answer Every Call & Book Automatically',
    description: `Call ${BRAND_INFO.phoneDisplay} right now to test our live AI receptionist and book a demo slot in seconds.`,
    type: 'website',
  },
};

export default function AiReceptionistLandingPage() {
  return <LandingClient />;
}
