import type { Metadata } from 'next';
import LandingClient from './LandingClient';

export const metadata: Metadata = {
  title: '24/7 AI Voice Receptionist | Test Live Demo — Apex & Core',
  description:
    'Never miss another customer call. Our 24/7 AI Voice Receptionist answers in under 1 second, shares hours & info, and books appointments automatically.',
  openGraph: {
    title: '24/7 AI Voice Receptionist — Answer Every Call & Book Automatically',
    description:
      'Test our live 24/7 AI receptionist and see how it answers calls and books appointments in real time.',
    type: 'website',
  },
};

export default function AiReceptionistLandingPage() {
  return <LandingClient />;
}
