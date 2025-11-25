# CareBuddy — Project Report

## Executive Summary
CareBuddy is a web-based patient care platform built with React + TypeScript and Supabase. It centralizes appointment booking, patient records, provider search, and a chat interface. This report summarizes architecture, implementation details, how to run the project locally, security and testing notes, and recommended next steps.

## Table of Contents
1. Background & Objectives
2. Solution Overview
3. Feature Details
4. Architecture & Data Flow
5. Tech Stack
6. Implementation Highlights
7. Database & Migrations
8. Supabase Functions
9. Running Locally
10. Security Considerations
11. Known Issues & Vulnerabilities
12. Tests & QA
13. Roadmap / Future Work
14. Appendix: Key Files

## 1. Background & Objectives
- Provide a single platform for users to book appointments, access medical records, chat with providers, and find care.
- Make a maintainable codebase using modern frontend tooling and an integrated backend (Supabase).

## 2. Solution Overview
- SPA frontend with routes for `Appointments`, `Chat`, `MedicalRecords`, `FindProviders`, `Profile`, and admin features.
- Supabase for user authentication, Postgres database, and edge functions for server-side logic such as chat handling.

## 3. Feature Details
- Appointments: Booking UI and calendar (see `src/pages/Appointments.tsx` and `components/AppointmentBooking.tsx`).
- Chat: Real-time chat UI at `src/pages/Chat.tsx` with server-side supabase function `supabase/functions/chat/index.ts`.
- Medical Records: CRUD interface for patient records at `src/pages/MedicalRecords.tsx`.
- Find Providers: Provider search (filters and listing) at `src/pages/FindProviders.tsx`.
- Profile: User profile management at `src/pages/Profile.tsx`.

## 4. Architecture & Data Flow
- Frontend (browser) -> Supabase Auth -> REST/Realtime DB
- Sensitive operations (e.g., AI prompts or server-side tokens) run in `supabase/functions`.

Textual diagram:

Frontend (React) --> Supabase Auth & Realtime --> Postgres DB
                              |
                              --> Edge Functions (chat)

## 5. Tech Stack
- Frontend: React, TypeScript, Vite
- UI: shadcn/ui components + Tailwind CSS
- Backend: Supabase (Auth, Postgres, Edge Functions)
- Dev tooling: npm, Vite

## 6. Implementation Highlights
- Entry points: `src/main.tsx`, `src/App.tsx`
- Pages: `src/pages/*.tsx`
- Components: `src/components/ui/*` (shadcn wrapper components)
- Supabase client: `src/integrations/supabase/client.ts`
- Chat function: `supabase/functions/chat/index.ts` (server-side processing and/or proxy to AI services)

## 7. Database & Migrations
- Found migration files in `supabase/migrations/`:
  - `20251124175113_feaa52d4-8236-4241-b685-11b3f6b75ee4.sql`
  - `20251124175145_b3c76168-2f71-4132-9349-5297ea8ab23c.sql`
  - `20251125040941_66055ef5-0795-4893-a0de-b142b3cedfa7.sql`

These represent schema changes (tables for users, appointments, records, etc.). Review them to confirm column names and constraints before production.

## 8. Supabase Functions
- `supabase/functions/chat/index.ts` handles chat-related server-side logic. Keep any API keys out of the client; call functions from the client with proper auth.

## 9. Running Locally
Prereqs: Node.js installed (recommended LTS), npm, Supabase CLI (if you run local Supabase emulation), and environment variables for Supabase URL & anon key.

Commands (PowerShell):

```powershell
# install deps
npm install

# run dev server
npm run dev

# build and preview production build
npm run build
npm run preview
```

If `vite` was previously not found, that resolved after `npm install` which installed the `vite` binary locally. Use `npx vite` if you want to run a local binary explicitly.

### Map integration (Leaflet)
- This project uses Leaflet + `react-leaflet` to display maps with OpenStreetMap tiles. No API key is required.

- The `Find Providers` page (`src/pages/FindProviders.tsx`) renders an interactive Leaflet map (`src/components/Map/LeafletMap.tsx`) and shows markers for providers. Providers with `latitude`/`longitude` fields from the database will be placed at those coordinates; otherwise the page displays sample locations near the map center.

- If you prefer map tiles from a commercial provider (Mapbox, etc.) you will need an account and a token and to swap the `TileLayer` URL in `LeafletMap.tsx` accordingly.

## 10. Security Considerations
- Environment variables and secrets must not be checked into source control.
- Use Supabase RLS policies to protect data.
- For PHI/medical data, ensure compliance with applicable regulations (HIPAA, GDPR). Consider encryption at rest and strict access controls.

## 11. Known Issues & Vulnerabilities
- After `npm install` the audit reported vulnerabilities; run `npm audit` and `npm audit fix` and review any non-fixable items.
- Example commands:

```powershell
npm audit
npm audit fix
```

## 12. Tests & QA
- The repo currently lacks explicit automated tests (unit or e2e). Add Jest/React Testing Library for components and Playwright/Cypress for end-to-end testing.

## 13. Roadmap / Future Work
- Add automated tests and CI pipeline.
- Add monitoring and Sentry for errors.
- Harden auth flows and add provider verification steps.
- Native mobile wrapper or PWA.

## 14. Appendix: Key Files (quick reference)
- `src/main.tsx`
- `src/App.tsx`
- `src/pages/Index.tsx`, `Appointments.tsx`, `Chat.tsx`, `Profile.tsx`, `MedicalRecords.tsx`, `FindProviders.tsx`
- `src/integrations/supabase/client.ts`
- `supabase/functions/chat/index.ts`
- `supabase/migrations/*.sql`

---

If you want, I can:
- Convert `docs/presentation.md` into a `.pptx` using Pandoc
- Create a polished PDF report from `docs/report.md`
- Add speaker notes into a `.pptx`

Tell me which output formats you prefer (PowerPoint, Google Slides, PDF, Markdown) and I will convert them or continue refining the content.