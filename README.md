# Serene — AI Mental Health Companion

A calm, dark-themed "digital sanctuary" that helps people check in with their mood, journal their reflections, explore wellbeing content, and talk (by text or voice) with a supportive AI companion.

Live demo: [https://serene-ai.vercel.app/](https://serene-ai-nu.vercel.app/)

> Serene is an AI companion, **not a substitute for professional care**. If you are in crisis, contact your local emergency services or a helpline immediately (see [Crisis Resources](#crisis-resources-coming-soon) below).

---

## What it is

Serene is a single-page web app for everyday mental wellbeing. It gives people a quiet place to:

- Name how they feel with a quick mood check-in.
- Talk through stress, anxiety, low mood, loneliness, and academic/work pressure with a warm AI companion.
- Build a habit of reflection through journaling.
- Learn evidence-informed coping skills (breathing, grounding, journaling prompts).
- Reach crisis help quickly through an always-visible SOS button.

The design goal is honesty: Serene never pretends to know something it can't, never diagnoses, and never invents data about the user.

## Screens

| Screen | Purpose |
|---|---|
| **Home** | Greets the user by name, quick mood check-in chips (Peaceful, Calm, Balanced, Reflective, Overwhelmed), "Start Chatting" and "Take a breath" actions |
| **Chat** | Talk with the "Serene AI Companion" by text, read replies aloud with voiceover, use quick-prompt chips, and open Mood Insights |
| **Insights** | Mental-health articles (e.g. Understanding Anxiety, Navigating Overwhelm) plus a "Personalized For You" card |
| **Journal** ("Your Journey") | Mood Rhythm calendar, Weekly Insight, Saved Advice, and an add-entry button |
| **Library** | Search + category filters (All, Meditation, Sleep, Audio, Grounding, Exercise), a featured "4-7-8 Deep Relaxation" session, and resource cards |
| **Profile** | Name, pronouns, content preferences, weekly goals, voice settings, SOS contacts, data controls, sign out |
| **SOS** (always visible red button) | Crisis helplines, trusted contacts, and a quick breathing exercise |
| **Breathing modal** | Guided breathing exercise (Box, 4-7-8, 1-minute calm) with optional audio |

## Tech stack

- **Frontend:** React 19 + TypeScript, Vite 6, Tailwind CSS 4, `motion` for animation, `lucide-react` icons.
- **Backend:** Node.js + Express (`server.ts`), Vite middleware in development and static serving in production.
- **AI:** Google Gemini via `@google/genai` (text chat) and ElevenLabs (voiceover / text-to-speech). A realtime Grok / xAI voice agent is planned.
- **State:** `localStorage` (no server-side chat storage).

## Project structure

```
AI-Mental-Health-Bot-main/
├── index.html                 # Vite entry HTML
├── server.ts                  # Local Express dev server (mounts the shared API handlers)
├── server/
│   └── handlers.ts            # Shared API logic (chat + health + voiceover), used by dev and Vercel
├── api/                       # Vercel Serverless Functions (production backend)
│   ├── chat.ts                # POST /api/chat
│   ├── health.ts              # GET  /api/health
│   └── tts.ts                 # POST /api/tts (voiceover audio)
├── vercel.json                # Vercel build / output config
├── .env.example               # Environment variable template
├── vite.config.ts             # Vite + React + Tailwind config
├── metadata.json              # App metadata / declared capabilities
├── package.json
├── tsconfig.json
├── data-science/
│   └── data/raw/              # Raw datasets (gitignored); audit + pipeline planned
└── src/
    ├── main.tsx               # React entry point
    ├── App.tsx                # Root component, routing, state, localStorage sync
    ├── index.css              # Global styles / Tailwind
    ├── types.ts               # Shared TypeScript types
    ├── lib/
    │   └── speech.ts          # Voiceover client: shared API base, audio cache, useSpeech hook
    ├── data/
    │   └── mockData.ts        # Seed data (see Current status below)
    └── components/
        ├── Header.tsx
        ├── BottomNav.tsx
        ├── HomeView.tsx
        ├── ChatView.tsx
        ├── InsightsView.tsx
        ├── JournalView.tsx
        ├── LibraryView.tsx
        ├── ProfileView.tsx
        ├── BreathingModal.tsx
        ├── SOSModal.tsx
        ├── AddJournalModal.tsx
        └── AuthModal.tsx
```

Because the API handlers are shared, the exact same code runs locally and on Vercel — no "works in dev, 404 in production" mismatch.

## Getting started

Requirements: Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Create a .env file (see Environment variables)
cp .env.example .env      # then fill in your keys

# 3. Start the dev server (Express + Vite middleware)
npm run dev               # http://localhost:3000
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Express + Vite dev server on port 3000 |
| `npm run build` | Build the frontend (`vite build`) and bundle the server (`esbuild`) |
| `npm run start` | Run the production bundle (`node dist/server.cjs`) |
| `npm run preview` | Preview the built frontend |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run clean` | Remove `dist` and `server.js` |

## Environment variables

Create a `.env` file in the project root. **Never commit keys.**

| Variable | Used by | Notes |
|---|---|---|
| `GEMINI_API_KEY` | `server/handlers.ts` (`@google/genai`) | Required for AI chat replies. Without it, `/api/chat` returns `503 not_configured` and the UI shows an "AI is not configured" banner. |
| `TEXT_MODEL` | chat model | Optional. Defaults to `gemini-3.5-flash` (with `gemini-3.8-flash` as an automatic fallback when the provider is overloaded). Verify the current name against the provider's docs. |
| `ELEVENLABS_API_KEY` | `server/handlers.ts` (voiceover) | Required for spoken audio. Without it, `/api/tts` returns `503 not_configured` and the UI disables the voice controls. Server-side only. |
| `ELEVENLABS_VOICE_ID` | voiceover | Optional. Overrides the default voice (Sarah — mature, reassuring, confident). |
| `ELEVENLABS_TTS_MODEL` | voiceover | Optional. Default `eleven_multilingual_v2`. |
| `XAI_API_KEY` | voice agent | Planned: realtime Grok voice agent. Server-side only. |
| `VOICE_MODEL` | voice agent | Planned, default `grok-voice-latest`. |
| `VITE_API_URL` | frontend | Optional. Only needed if the backend is hosted separately from the frontend. |

A template is provided in [.env.example](file:///d:/Projects/AI-Mental-Health-Bot-main/.env.example).

### Deploying to Vercel

The frontend is static, but chat and voiceover run as serverless functions in
[api/](file:///d:/Projects/AI-Mental-Health-Bot-main/api) and need the server-side keys.

`.env*` is gitignored, so **your local keys are never uploaded**. Setting them in `.env`
only affects `npm run dev`. Production reads them from Vercel.

1. Open your project on Vercel → **Settings → Environment Variables**.
2. Add these for the **Production** environment (add `Preview` too if you use preview URLs):

   | Name | Value |
   |---|---|
   | `GEMINI_API_KEY` | your chat key |
   | `ELEVENLABS_API_KEY` | your voiceover key |
   | `TEXT_MODEL` | optional, defaults to `gemini-3.5-flash` |
   | `ELEVENLABS_VOICE_ID` | optional, overrides the default voice |
   | `ELEVENLABS_TTS_MODEL` | optional, defaults to `eleven_multilingual_v2` |

   Use the exact names above — no trailing spaces, no surrounding quotes, and make sure
   you are in the same project you are visiting.

3. **Redeploy.** Environment variables are read when a deployment is created, so an
   existing deployment keeps the old (empty) values until you build again:
   **Deployments → ⋯ → Redeploy**, or push a new commit.

4. Verify. Open `https://<your-app>.vercel.app/api/health` — it must report the services
   as configured:

   ```json
   {"status":"ok","services":{"chat":true,"voiceover":true,"voiceAgent":false}}
   ```

   If `chat` or `voiceover` is `false`, the key is not reaching the function — re-check
   the variable name and scope, then redeploy. If the URL returns `404 NOT_FOUND`, the
   functions were not deployed (check the project's Root Directory and that `api/` is
   committed on the deployed branch).

Voiceover requests generate audio on demand, so [vercel.json](file:///d:/Projects/AI-Mental-Health-Bot-main/vercel.json)
raises the function timeout (`functions.maxDuration`) — otherwise long clips can be cut
off by the default limit.

### API endpoints

- `GET /api/health` — reports service status and which keys are configured (`{ status, services: { chat, voiceover, voiceAgent }, textModel, voiceModel, voiceAgentModel }`).
- `POST /api/chat` — accepts `{ message, history, userProfile }` and returns `{ reply, suggestedMood }`. Returns `503 not_configured` if no key is set, `400 bad_request` for an empty message, and `502` for upstream failures. It never fabricates a reply.
- `POST /api/tts` — accepts `{ text, voiceId? }` and returns `audio/mpeg` (ElevenLabs). Returns `503 not_configured` when `ELEVENLABS_API_KEY` is missing, `400` for empty/oversized text, and `502` for provider failures or quota/auth problems. Identical requests are cached in memory so they are not billed twice.

## Safety and privacy

These are non-negotiable design rules:

- Serene is **not a therapist** and must never diagnose, prescribe, or recommend medication or doses.
- **Crisis detection** should run on every message. When self-harm, suicide, abuse, or immediate danger is detected, Serene stops normal conversation, responds calmly, encourages contacting a trusted person or emergency services, and opens the SOS screen.
- Serene never claims to know things it cannot know (e.g. it should never claim to have sensed the user's breathing).
- Serene never invents insights, streaks, authors, or statistics.
- Chat text is **not stored on the server** — it stays in the user's browser unless they opt in to sync.
- Datasets shipped with the project are **population-level statistics only**. They power insights and an optional self-check screener, are never used to diagnose anyone, and are never used as therapy conversation data.

Recommended visible disclaimer in the UI:

> Serene is an AI companion, not a substitute for professional care. If you're in crisis, contact local emergency services or a helpline.

## Crisis resources (coming soon)

Crisis helplines must be region-aware and stored in one editable config file so they can be updated without touching components. Planned coverage:

- **India:** Tele-MANAS **14416** / **1-800-891-4416**, KIRAN **1800-599-0019**, emergency **112**
- **US:** 988 Suicide & Crisis Lifeline (call/text 988)
- **Other regions:** local emergency number + https://findahelpline.com

Always verify every number against its official source before shipping.

## Datasets

Three population-level datasets power Insights cards and an optional "Wellbeing self-check" screener (never a diagnosis). The raw files are stored locally under `data-science/data/raw/` (gitignored) and are not shipped to the browser:

1. **Student Depression Detection** (~4,464 rows) — university-student survey with a `Depression (Yes/No)` label.
2. **Final Student Dataset** (~289,161 rows) — academic, engagement, and wellbeing features (`stress_level_scale`, `anxiety_score`, `depression_score`, `burnout_score`, `sleep_hours_per_day`, `needs_help_band`, etc.). Audit for constant/synthetic columns before use.
3. **Social Media User Behavior** (~25,000 rows) — screen time, sleep, addiction level, cyberbullying, and self-reported mental-health effect.

Rules for using them: precompute small JSON insight files (never ship the raw CSVs to the browser), always label results as *"in this dataset"* and *"correlation, not cause"*, and never re-identify anyone.

## Current status and roadmap

The app currently runs with a working, honest chat API, but many visible features are still backed by mock data. Known gaps and the planned fixes:

- **Backend (Phase 1 — done):** the API now runs as Vercel Serverless Functions under `api/`, sharing one implementation with the local Express dev server. Canned fallback replies were removed — a missing key returns `503 not_configured`, failures return honest errors, and the chat UI shows a banner plus a **Retry** button. `/api/health` reports which services are configured.
- **Chat (partly done):** a two-layer mental-health scope guard and crisis-aware replies are in place (see [Safety and privacy](#safety-and-privacy)). Still planned: streaming replies (SSE), longer memory with rolling summaries, and auto-opening the SOS panel when a crisis is detected client-side.
- **Mock data:** `mockData.ts` seeds a default user ("Alex Chen"), a fixed 14-day streak, and hard-coded journal/insight content. Planned: replace with real, persisted, per-user state and an empty-but-friendly first-run experience.
- **Mood calendar, Weekly Insight, Auth, SOS region-awareness** are placeholders. Planned: real calendar navigation, computed insights, real (or removed) auth, and region-aware helplines.
- **Voice (partly done):** real spoken output ships today via ElevenLabs — read-aloud in chat, narrated Library guides, and opt-in breathing cues — generated server-side and cached. Still planned: a realtime Grok (xAI) voice-agent session via an ephemeral server token and a `useGrokVoice` hook.

## Deployment

The app is intended to run on Vercel (frontend) with either Vercel Serverless Functions or a separately hosted Express backend. Set the environment variables above in your hosting provider's dashboard, and expose `/api/health` so configuration problems are obvious.

---

Built with care for people who could use a quiet place to breathe.
