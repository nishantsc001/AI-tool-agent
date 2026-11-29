# Synthetix AI - Autonomous AI Business Growth Suite

An enterprise-grade platform combining **Sub-480ms AI Voice Calling Agents**, high-conversion **Next.js web architectures** with **Programmatic SEO**, closed-loop **Meta Conversions API (CAPI)** and **Google Ads Offline Conversion Tracking (OCT)**, and an autonomous **CRM multi-channel prospecting engine** with a unified **Operations Dashboard**.

---

## 🚀 Key Capabilities

### 1. 24/7 AI Voice Calling Agents (`/` & `/dashboard`)
* **Inbound AI Receptionist**: Handles concurrent calls with zero hold time, qualifies caller intent, answers FAQs, and verifies availability.
* **Outbound Speed-to-Lead**: Calls ad/form prospects within 45 seconds of submission.
* **In-Browser Audio Simulator**: Real-time waveform visualizer, neural speech playback via Web Speech Synthesis, sub-480ms latency display, and live transcript streaming.
* **Industry Presets**: Tailored prompts for Dental Practices, Solar & Home Services, Commercial & Luxury Real Estate, B2B SaaS, and Automotive Dealerships.

### 2. High-Performance Web & Closed-Loop Ads Engine
* **Next.js 16 Server Architecture**: 99/100 Google Core Web Vitals optimization.
* **Programmatic SEO Engine**: Automated generation of localized landing pages targeting high-intent buyer searches.
* **Closed-Loop Ad Attribution**: Pushes qualified deal values back to Meta CAPI (`/api/conversions`) and Google Ads OCT, training ad auction algorithms to bid on high-ticket buyers and cutting CPA by up to 64%.

### 3. Autonomous CRM & Multi-Channel Workflows
* **Omnichannel Prospecting Sequence**: Lead Captured ➔ Outbound Voice Call (<45s) ➔ WhatsApp Brochure ➔ SMS Calendar Link ➔ Dynamic Email Sequence ➔ CRM Pipeline Stage Progression.
* **Interactive Visual Execution**: Test run button animates step-by-step pipeline execution in real-time.

### 4. Interactive Business ROI Calculator
* Live sliders for monthly inbound inquiries, average deal value, and close rates.
* Instant calculations for recovered leads, additional monthly/annual revenue, and staff hours saved.

### 5. Centralized Operations Dashboard (`/dashboard`)
* **Overview Tab**: Live pipeline revenue ($144,500), 84 daily calls, 38s speed-to-lead, 4.2x ROAS, and real-time activity stream.
* **Voice Call Center**: Recordings table, duration, sentiment badges, and dialogue transcript player modal.
* **CRM Pipeline Kanban**: 4-stage pipeline with manual "AI Call" dial trigger on any lead.
* **Active Automations Hub**: Toggle workflows and trigger test runs.
* **SEO & Ads CAPI Loop**: Live connection status and offline revenue transmission logs.
* **Agent Studio & Telephony Config**: Custom voice persona selection (Sarah, Alex, Liam), response latency target, emergency fallback phone routing, and knowledge base prompt editor.

---

## 🛠️ Tech Stack

* **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server Components)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Telephony & Speech**: Web Speech Synthesis API, Vapi/Retell AI webhook architecture, Twilio SIP trunking ready

---

## 🏁 Getting Started

### Prerequisites
* Node.js 18+ (Tested on Node.js v24)
* npm 10+

### Installation
```bash
# Clone the repository
git clone https://github.com/nishantsc001/AI-tool-agent.git
cd AI-tool-agent

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public marketing website or [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the operations dashboard.

### Production Build
```bash
npm run build
npm run start
```

---

## 🔌 API Endpoints

* `POST /api/leads` - Ingests inbound leads, computes AI score (0-100), and schedules outbound speed-to-lead voice dispatch.
* `POST /api/conversions` - Dispatches SHA-256 hashed offline conversion events to Meta Conversions API (CAPI) and Google Ads OCT.
* `POST /api/voice/webhook` - Telephony status webhook receiver for call started, completed, and transcript analysis events.

---

## 📞 Direct Contacts & Location Presence

* **Business Email**: [nishantsc0@proton.me](mailto:nishantsc0@proton.me)
* **US Direct Line**: [+1 (650) 491-3377](tel:+16504913377)
* **WhatsApp & Global**: [+91 88251 22097](https://wa.me/918825122097)
* **Offices**: USA (New York / San Francisco) • India (Bengaluru)

---

## 📄 License
MIT © Synthetix AI Inc.
