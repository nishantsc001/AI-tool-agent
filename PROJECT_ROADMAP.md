# Apex & Core — Autonomous AI Solutions Lab & Enterprise Roadmap

## 1. Executive Summary & Company Profile

**Company:** Apex & Core Systems Engineering & Strategic Advisory  
**Platform URL:** [https://apex-core-eta.vercel.app/](https://apex-core-eta.vercel.app/)  
**Core Mission:** Engineering durable digital operations, autonomous AI agents, conversational voice telephony, high-performance web platforms, and closed-loop revenue intelligence for mid-market and enterprise organizations.

This roadmap outlines the transformation of Apex & Core from an institutional technical advisory agency into an **interactive enterprise AI solutions showcase and live software lab**. Prospective clients do not just read marketing claims—they interact with functional, evidence-based AI applications that diagnose bottlenecks, extract insights, and automate core business workflows.

---

## 2. Technical Audit of Existing Architecture

### 2.1 Technology Stack
- **Framework:** Next.js 16.4.5 (App Router with Turbopack, partial prefetching, and component caching enabled)
- **Runtime & Language:** React 19.3.0, TypeScript 5 (Strict Mode), Node.js v20+
- **Styling & UI:** Tailwind CSS v4, Lucide React (v1.70.0), CSS Variables for institutional dark palette
- **Data Validation:** Zod schema validation
- **State & Architecture:** Server Components + Selective Client Components (`'use client'`) for interactive widgets
- **Deployment Target:** Vercel (Edge & Node.js Serverless Functions)

### 2.2 Visual Language & Design System Baseline
All new pages and components strictly adhere to Apex & Core's established **Precision Design** guidelines:
- **Palette (60-30-10 Rule):**
  - *Dominant Surface (60%):* Deep institutional canvas (`#0D0F12`), elevation surface (`#14171D`), hairline borders (`#1F242E` / `#232730`).
  - *Structure (30%):* Crisp white (`#F3F4F6`), muted slate (`#9CA3AF`), dark carbon badges (`#101318`).
  - *High-Intent Accents (10%):* Cobalt Blue (`#2563EB` / `#3B82F6`), Emerald Green (`#10B981` / `#34D399`), Amber Alert (`#F59E0B`), Cyan Telemetry (`#06B6D4` / `#38BDF8`), Purple Protocol (`#8B5CF6`).
- **Typography:** System sans-serif with negative tracking on headings (`tracking-tight`), `JetBrains Mono` / `SF Mono` for data tags, metrics, and latency badges.
- **Accessibility:** 100% WCAG AAA contrast ratio compliance, minimum 44px tap targets for mobile interactive controls.

### 2.3 Existing Routes & Assets Audit
| Route | Classification | Status | Reusability in AI Lab |
|---|---|---|---|
| `/` | Enterprise Homepage | Active | Navigates to `/lab`; embeds Lab Showcase Banner |
| `/services` & `/services/[slug]` | Service Spec Sheets | Active | Direct handoff from Audit recommendations |
| `/dashboard` | Telemetry Console | Active | Reusable mock telemetry data & status indicators |
| `/task-agents` | Task Bots OS | Active | Reusable bot agent UI patterns & ticket cards |
| `/shorts-studio` | Generative Video Suite | Active | Video composition pipeline |
| `/contact` | Technical Intake Desk | Active | Direct lead capture routing from Audit reports |
| `/contract`, `/terms`, `/privacy` | Legal Governance | Active | Governance and BAA compliance references |
| `/api/leads` | Lead Ingestion API | Active | Extended for Audit contact requests |
| `/api/conversions` | Offline CAPI / Google OCT | Active | Extended for audit attribution tracking |

---

## 3. Reusable AI & Systems Architecture

To maintain maintainability and avoid vendor lock-in, all AI capabilities are built upon an abstract provider-agnostic infrastructure layer:

```
src/
├── app/
│   ├── lab/                       # AI Solutions Lab Hub
│   │   ├── page.tsx               # Product Showcase & Interactive Index
│   │   ├── audit/                 # Product 1: AI Business Audit Agent
│   │   │   ├── page.tsx           # Audit Scanner UI & Interactive Results
│   │   │   └── report/[id]/       # Shareable & Printable Audit Dossier
│   │   ├── receptionist/          # Product 2: AI Voice Receptionist (Planned Architecture)
│   │   ├── lead-engine/           # Product 3: Lead Conversion Engine (Planned Architecture)
│   │   ├── doc-processor/         # Product 4: Document Intelligence (Planned Architecture)
│   │   ├── support-os/            # Product 5: Customer Support OS (Planned Architecture)
│   │   ├── revenue-intel/         # Product 6: Revenue Intelligence (Planned Architecture)
│   │   └── admin/                 # Phase 5: Protected Operations Dashboard
│   └── api/
│       └── lab/
│           ├── audit/             # Audit Submission & Execution
│           │   ├── analyze/       # Backend crawl, parse, and AI synthesis
│           │   └── report/[id]/   # Stored report retrieval
│           └── admin/             # Audit stats, rate limits, usage logs
├── lib/
│   ├── ai/
│   │   ├── provider.ts            # Abstract AI Provider Interface
│   │   ├── gemini.ts              # Google Gemini 1.5 / 2.0 Integration
│   │   ├── openai.ts              # OpenAI GPT-4o / GPT-4o-mini Integration
│   │   └── fallback.ts            # Deterministic Offline Rule-Based Engine
│   ├── audit/
│   │   ├── crawler.ts             # SSRF-Protected Website Scraper & Inspector
│   │   ├── parser.ts              # DOM, Meta, Schema.org & Performance Analyzer
│   │   ├── scoring.ts             # Transparent 100-Point Scoring Algorithm
│   │   └── reportGenerator.ts     # Structured JSON & Printable Dossier Engine
│   ├── security/
│   │   ├── ssrf.ts                # Strict IP, Loopback & Protocol Whitelist
│   │   ├── rateLimit.ts           # Sliding Window IP & Domain Rate Limiter
│   │   └── sanitize.ts            # Untrusted Input & Prompt Injection Filtering
│   ├── storage/
│   │   └── memoryStore.ts         # In-Memory & File-Backed Resilient Storage
│   └── types/
│       └── audit.ts               # Strict Zod Schemas & TypeScript Definitions
```

---

## 4. AI Solutions Lab: The Six Core Products

### Product 1: Apex Intelligence — AI Business Audit Agent (Active MVP)
- **Target Audience:** Business owners, CMOs, CTOs, Agency Directors, Clinical Practice Managers.
- **Functionality:** Real-time crawl of public business domains to detect conversion leaks, mobile failures, missing speed-to-lead automation, lack of after-hours phone triage, SEO gaps, and security header posture.
- **Evidence-Based vs Hypotheses:** Every metric highlights whether it was *Verified by Direct DOM/HTTP Inspection* or *Inferred as an AI Hypothesis*.
- **Operating Modes:**
  - *Demo Mode:* Instantly inspect pre-calculated, verified audits across 4 diverse industries (Healthcare Dental Clinic, Commercial Solar EPC, B2B SaaS, Luxury Real Estate).
  - *Live Mode:* Safe, live scan of user-entered URLs with rate-limiting and SSRF safeguards.

### Product 2: AI Receptionist & Appointment Agent (Architecture Preview)
- **Target Audience:** Clinics, legal practices, high-ticket services.
- **Capabilities:** Sub-480ms conversational telephony, multi-calendar conflict resolution, EHR/CRM appointment sync, after-hours triage.

### Product 3: AI Lead Conversion Engine (Architecture Preview)
- **Target Audience:** High-growth sales teams and digital agencies.
- **Capabilities:** Sub-45s inbound speed-to-lead qualification, WhatsApp/SMS two-way automated follow-up, predictive lead scoring.

### Product 4: AI Document Processing Agent (Architecture Preview)
- **Target Audience:** Logistics, healthcare, legal, and financial operations.
- **Capabilities:** Autonomous OCR, PDF tabular data extraction, HIPAA-compliant clinical intake digitization, invoice parsing.

### Product 5: AI Customer Support OS (Architecture Preview)
- **Target Audience:** E-commerce, multi-location services, SaaS.
- **Capabilities:** Multi-tier ticket categorization, self-correcting autonomous resolution, sentiment-aware agent escalation.

### Product 6: AI Revenue Intelligence Agent (Architecture Preview)
- **Target Audience:** CFOs, revenue directors, private equity portfolio managers.
- **Capabilities:** Closed-loop Meta CAPI / Google OCT tracking, customer acquisition CPA optimization, churn prediction.

---

## 5. Security & Threat Mitigation Architecture

1. **SSRF (Server-Side Request Forgery) Prevention:**
   - Whitelist allowed protocols (`http:`, `https:` only).
   - Resolve DNS before request execution.
   - Deny RFC 1918 private IP ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), loopbacks (`127.0.0.0/8`, `::1`), link-local (`169.254.0.0/16`), and AWS/GCP metadata endpoints (`169.254.169.254`).
   - Limit redirect chains to 3 hops maximum with re-validation on each jump.
2. **Untrusted Content & Prompt Injection Defense:**
   - All scraped HTML text is treated strictly as passive data.
   - Strip script tags, hidden comments, and zero-width characters before passing to AI prompts.
   - Enforce structured JSON outputs through Zod schemas.
3. **Usage Guardrails & Rate Limiting:**
   - Client IP limited to 5 live audits per hour.
   - Target domain limited to 1 live audit every 15 minutes to prevent crawling DOS.
   - Request timeouts set to 8 seconds maximum per crawl attempt.

---

## 6. Implementation & Delivery Phases

- [x] **Phase 1:** Complete repository audit and architectural blueprint (`PROJECT_ROADMAP.md`).
- [x] **Phase 2:** Build AI Solutions Lab Hub (`/lab`) with modular product cards and architecture visualizers.
- [x] **Phase 3:** Implement the AI Business Audit Agent (`/lab/audit`), crawler, Zod validation, and scoring system.
- [x] **Phase 4:** Build the provider-independent AI engine with Gemini, OpenAI, and deterministic fallback support.
- [x] **Phase 5:** Build protected Admin Dashboard (`/lab/admin`) for audit telemetry, logs, and token cost tracking.
- [x] **Phase 6:** Integrate PDF/printable export, consultative lead capture, and report sharing.
- [x] **Phase 7:** End-to-end testing, SSRF verification, Next.js production build validation, and deployment documentation.

---

*Authored by Apex & Core Systems Engineering Council — Version 1.0.0*
