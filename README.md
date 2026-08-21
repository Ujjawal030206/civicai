# CivicAI — AI for Civic and Legal Empowerment

**Live demo:** https://ujjawal030206.github.io/civicai/

A hackathon submission for the **Civic Tech, Legal Access & Government Transparency**
problem statement. Citizens have real rights and entitlements — consumer protections,
tenant rights, RTI access, welfare eligibility — that go unused because the language of
law and bureaucracy is intimidating and time-consuming to navigate. CivicAI translates
that complexity into a clear, guided, conversational path, grounded in an embedded legal
knowledge base so answers are trustworthy, not hallucinated.

## The four modes

| Mode | What it does |
|---|---|
| **Rights Navigator** | Describe a tenant, consumer, or workplace dispute in plain language; get the rights and remedies that apply and concrete next steps. |
| **RTI Drafting Agent** | Turns a plain-language question into a properly formatted RTI application addressed to the right department, per the RTI Act's required structure. |
| **Scheme Eligibility Reader** | Answer a short questionnaire about your situation and see which central government welfare schemes you likely qualify for, and why. |
| **Conversational Form-Filler** | An interview-style chat auto-populates a structured official form (RTI application or consumer complaint) live as you answer, with a one-click copy/export. |

Every mode cites the specific Act or scheme it's drawing from, so the answer feels
grounded rather than invented.

## Architecture

- **React + Vite + Tailwind CSS** — fully static site, no backend, no database.
- **AI calls go straight from the browser to the Google Gemini API**
  (`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.7-flash:generateContent`),
  using the `x-goog-api-key` header. There is no server in between — your API key and your
  conversation go directly to Google. This model is on Gemini's genuinely free tier (no
  billing account required), which is why the app was moved from Anthropic to Gemini.
- **The API key lives only in React state** for the current browser session. It is never
  written to localStorage, sessionStorage, cookies, or any file, and it is never
  hardcoded anywhere in this repo. Because free-tier Gemini usage may be used by Google to
  improve their models, the app displays a visible warning next to the key input asking
  users not to enter real personal or identifying details.
- **Knowledge base is embedded at build time** — condensed, curated reference material
  (RTI Act 2005, Consumer Protection Act 2019, Model Tenancy Act basics, general
  workplace-rights basics, and a representative set of central government scheme
  criteria) lives in [`src/knowledge`](src/knowledge) and is injected into the system
  prompt for the relevant mode. No vector DB, no retrieval step — it's small enough to
  just embed directly.
- **Deployed as a static site to GitHub Pages** via GitHub Actions
  ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) on every push to
  `main`.

```
src/
  components/   shared UI (landing page, header, chat shell, API key input, form preview)
  modes/        one component per agent mode
  knowledge/    embedded legal / scheme reference text, per source
  lib/          Gemini API client, system-prompt builders, form-parsing helpers
```

## Running locally

```bash
npm install
npm run dev
```

Open the printed local URL, paste a free Gemini API key (get one at
[aistudio.google.com](https://aistudio.google.com/app/apikey), no billing account
required) into the field on the landing page or inside any mode, and try any of the four
modes.

```bash
npm run build   # production build to dist/
```

## Setup / deployment notes

This repo is deployed with the `gh` CLI and GitHub Actions:

1. `gh repo create <name> --public --source=. --push` to create the repo and push.
2. GitHub Pages is set to build from **GitHub Actions** (`gh api -X POST
   repos/<owner>/<repo>/pages -f build_type=workflow`).
3. `.github/workflows/deploy.yml` builds the Vite app and publishes `dist/` to Pages on
   every push to `main`.
4. Vite's `base` is set to the repo name in [`vite.config.js`](vite.config.js) so asset
   paths resolve correctly under the `https://<user>.github.io/<repo>/` project-page URL.

## Disclaimer

CivicAI is not a lawyer and does not provide legal representation. It explains rights and
processes in plain language, grounded in condensed reference material that may not
reflect the latest amendments or state-specific variations. Always verify time-sensitive
or high-stakes matters with an official source or a qualified professional.
