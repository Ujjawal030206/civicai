# CLAUDE.md — AI for Civic and Legal Empowerment

## Project Context
Hackathon submission (timeline: 1 week+). Goal: maximize social impact and judge appeal.
Problem statement selected: **AI for Civic and Legal Empowerment** (Civic Tech, Legal Access & Government Transparency).

Citizens have legitimate rights and entitlements — consumer protections, tenant rights,
RTI access, welfare eligibility — that go unused because navigating bureaucratic and legal
language is intimidating and time-consuming. This app translates that complexity into a
clear, guided path.

## Architecture (non-negotiable constraints)
- **Stack:** React + Vite + Tailwind CSS
- **No backend.** Fully static site. Do not scaffold a server, database, or API routes.
- **AI calls:** Made directly from the browser to the Google Gemini API
  (`https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`),
  using an API key the user enters themselves at runtime in the app UI. Uses Gemini's
  `contents` + `systemInstruction` request format (not a `messages`/`system` shape), with
  the key passed via the `x-goog-api-key` header. Currently targets `gemini-3.6-flash`
  (Gemini's genuinely free tier, no billing account required) — re-check
  [ai.google.dev](https://ai.google.dev) for the current recommended free-tier model name
  and request/response format before assuming this is still accurate, since Google
  retires and renames models over time in both directions: a just-launched model can be
  unstable (`gemini-3.7-flash` returned 5xx errors with a valid key when it was only a
  week old), and an established model can get cut off from new users with no warning
  (`gemini-2.5-flash` started rejecting new users mid-project, with Google's own error
  message naming `gemini-3.6-flash` as the replacement). When the API itself returns an
  error naming a specific replacement model, trust that over any doc page or web search —
  it's the most current, authoritative signal available.
  - Store the key in React state only (in-memory). Never persist it to localStorage,
    sessionStorage, cookies, or any file. Never hardcode a key anywhere in the repo.
  - Handle missing/invalid key and rate-limit errors gracefully in the UI.
  - Because free-tier Gemini prompts may be used by Google to improve their models, show a
    short, visible warning next to the API key input telling users not to enter real
    personal or identifying details.
- **Deployment:** GitHub Pages, set up and pushed via the `gh` CLI (assume `gh auth login`
  has already been completed by the user before you start).

## The Four Agent Modes
Each mode is a distinct guided flow, not just a generic chatbot. Give each its own clear
entry point from a landing/home screen.

1. **Rights Navigator** — user describes a specific tenant, consumer, or workplace dispute
   in plain language; the agent explains what rights and remedies apply and what steps to
   take, grounded in the embedded legal knowledge base.
2. **RTI Drafting Agent** — converts a plain-language question into a properly formatted
   RTI application addressed to the right department, following the RTI Act's required
   structure.
3. **Scheme Eligibility Reader** — user answers a few questions about their situation; the
   agent checks against embedded government scheme eligibility criteria and explains, in
   plain language, what they qualify for and how to apply.
4. **Conversational Form-Filler** — the agent interviews the user turn by turn and
   auto-populates a structured official form (e.g., RTI form, a consumer complaint form),
   showing the filled form live as answers come in, with an export/copy option at the end.

## Knowledge Base (embedded, static — no vector DB needed)
Bundle condensed, plain-text/markdown reference material into the app at build time and
inject relevant sections into the system prompt per mode:
- RTI Act, 2005 — process, format, timelines, appeal structure
- Consumer Protection Act, 2019 — key consumer rights and complaint process
- Tenant rights — Model Tenancy Act basics and general state-level tenant protections
- A representative set of central government scheme eligibility criteria (pick 5–10
  well-known schemes relevant to common citizen needs)

Keep this content small and curated rather than exhaustive — favor coverage that supports
a strong live demo over completeness. Cite the source act/scheme in agent responses so
answers feel grounded and trustworthy to judges.

## UX Requirements
- Clean landing page: what the app does, the four modes as clear entry cards, and an API
  key input (clearly labeled as session-only, never stored)
- Simple, non-intimidating language throughout — this is for citizens, not lawyers
- Mobile-first responsive design (many target users are primarily on phones)
- Each mode should have a distinct, focused chat/interview-style interface
- Visible loading/thinking states for API calls; clear error states

## Definition of Done
- [ ] React + Vite + Tailwind app scaffolded, no backend/server code present
- [ ] All four agent modes implemented and independently functional
- [ ] Legal/scheme knowledge base embedded and wired into system prompts per mode
- [ ] API key entry flow implemented; key never persisted or hardcoded anywhere
- [ ] `.gitignore` correctly excludes any env/secret files
- [ ] Responsive UI verified at mobile width
- [ ] Git repo initialized, committed, and pushed to GitHub via `gh`
- [ ] GitHub Pages enabled and the app is reachable at the live Pages URL
- [ ] README.md written: problem statement, architecture, live demo link, screenshots,
      and setup instructions
- [ ] Manually walk through all four modes end-to-end on the live deployed URL and confirm
      they work (not just localhost)
