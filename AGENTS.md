# AGENTS.md — Live Scam-Call Shield (Master Project Blueprint)

> **CRITICAL INSTRUCTION FOR ANTIGRAVITY:** Read this entire file before planning, writing, or modifying any code. Both teammates (**Person A** and **Person B**) are beginners working across two separate laptops on the same GitHub repository. Strictly follow the **File Ownership Rules**, **Locked API Contracts**, **Security Guardrails**, **Full 5-Day Working Plan**, and (for Person A) the **Frontend UI Contract** defined below. Never deviate without explicit user confirmation.

## 1. Project Overview & Hackathon Context

* **Project Name:** Live Scam-Call Shield
* **Event:** Sarvam Year-End Hackathon (December 26–30, 2026)
* **Track:** Open Initiative Track
* **Team:** 2-person team (**Person A** & **Person B**)
* **One-Line Summary:** An active, vernacular voice-protection web app powered by Sarvam AI that listens during suspicious phone calls, detects social-engineering manipulation in real time, and speaks up calmly in the user's mother tongue before they share an OTP or enter their UPI PIN.

### The Problem It Solves

* Digital payment fraud in India rarely relies on technical hacking—it wins through **live vocal panic**. Fraudsters call in Hindi, Marathi, Tamil, or regional dialects impersonating bank officers, police ("Digital Arrest"), or courier agents and manufacture extreme urgency until a panicked victim voluntarily authorises an irreversible UPI transfer.
* **Target Persona:** First-time smartphone and UPI users aged 50+—urban and semi-urban parents and small shopkeepers who make daily digital payments but struggle with English alerts and technical security menus.
* **Verified Impact Metrics:**
  * **19.45 lakh UPI fraud cases** worth **₹1,701.29 crore** in just 8 months (Apr–Nov 2026, Lok Sabha data).
  * **40% of Indian households** hit by financial fraud in the past 3 years; **55%** initiated via impersonation calls; **83%** recovered nothing (LocalCircles, Dec 2026).
  * **₹22,495 crore** lost to cyber financial fraud in 2025; actual victim refund rate across FY24–FY26 is **~0.37%** (₹206+ crore refunded out of ₹56,087+ crore reported lost, MHA/NCRP).
* **Why Existing Solutions Fail:** Bank security checks logins (not coerced PIN entries), caller-ID blacklists lag behind fresh SIMs, static SMS warnings fail under panic, and 1930 helplines react after funds have vanished.

## 2. How It Works (User Journey & Core Features)

The app uses a **1-tap on-demand shield** (privacy by design—no invasive 24/7 background recording, no bank logins, no login wall).

### Core User Flow

1. **Landing Screen (Single-Viewport Hero):** User lands on a calm, full-bleed dark video-background screen with a **10-language selector** in the header and hero, trusted family contact status, and one prominent **"Activate Call Shield"** CTA.
2. **Active Listening Session (Inline Dark Glassmorphic View):** Tapping **Activate Call Shield** pauses the background video, requests microphone access, and transitions cleanly into the live session view with a pulsing orb, 5-stage Sarvam pipeline strip, live transcript panel, and risk panel.
3. **Continuous Speech Capture:** When a suspicious call arrives, the user puts the phone on speakerphone. The browser's `MediaRecorder` captures short **4–5 second WebM audio chunks** and sends them to `/api/analyze-chunk`.
4. **Real-Time Threat Detection:**
   * **Saaras** transcribes regional/Hinglish speech (and translates to English for high-accuracy scoring).
   * **Sarvam Prism** scores three manipulation cues: **Authority Impersonation**, **Artificial Urgency**, and **UPI PIN / OTP Coercion**, returning a calibrated probability (`0–100%`).
5. **Spoken Native Intervention:** Once risk crosses **75% (`CRITICAL`)**, the session transitions to high-contrast **Red Alert** (Red Orb + Red-Tinted Risk Panel + Risk Meter + Cue Chips + Live Transcript), and **Bulbul** immediately speaks a calm warning aloud in the user's selected mother tongue.
6. **Alert Cooldown:** Enforce a **15-second cooldown** after triggering a spoken warning so repeated audio alerts do not overlap while the transcript continues logging.
7. **Family Alert & 1930 Report:** On confirmed high risk, **Mayura** translates the transcript into the family member's preferred language, **Sarvam 105B** drafts a structured **1930 / NCRP Cybercrime Incident Summary**, and a **Telegram Bot Webhook** dispatches an instant alert to the trusted family contact.

### Must-Have Features

1. **Single-Viewport 4-View App (`Shield`, `Verify Notice`, `How It Works`, `Help`):** Cohesive dark video-background glassmorphic interface with zero login walls.
2. **10 Working Indian Languages:** **Hindi (`hi-IN`), Marathi (`mr-IN`), Tamil (`ta-IN`), Telugu (`te-IN`), Kannada (`kn-IN`), Malayalam (`ml-IN`), Bengali (`bn-IN`), Gujarati (`gu-IN`), Punjabi (`pa-IN`), and Odia (`od-IN`)**. Selecting a language dynamically syncs across header, hero, mobile menu, transcription, on-screen alerts, and Bulbul spoken warnings.
3. **Verify Notice View (`Document AI` + `Prism`):** Allows uploading a photo or PDF of fake WhatsApp police warrants, RBI notices, or KYC-freeze letters (plus 1-click sample notices), extracting text with **Sarvam Document AI** and flagging scam indicators.
4. **1-Click Demo Mode Modal (Stage Fallback):** Three instant test scenarios—**(1) Fake Bank KYC**, **(2) Digital Arrest**, and **(3) Harmless Family Call**—that run through the full live UI and Sarvam pipeline so judges can test reliably even in noisy rooms.

## 3. Sarvam AI Product Stack (6 Products)

| # | Sarvam Product | Exact Role in Code | Implementation Notes |
| --- | --- | --- | --- |
| 1 | **Saaras** (`saaras:v4`) | Speech-to-text & speech translation | Use `/speech-to-text` REST endpoint with 4–5s WebM chunks. Use `mode="translate"` (or parallel English translation) so Prism gets clean English text for maximum accuracy. |
| 2 | **Sarvam Prism** | Fast manipulation risk scoring | Run structured Yes/No + score decisions for `Impersonation`, `Urgency`, and `UPI PIN / OTP Ask`. Output calibrated `risk_score` (0–100) and `risk_level` (`SAFE`, `WARNING`, `CRITICAL`). |
| 3 | **Bulbul** (`bulbul:v4-flash`) | Spoken native-language intervention | Call `/text-to-speech` with explicit `language_code` matching the user's selected language. Return base64 WAV audio to play directly in the browser. |
| 4 | **Mayura / Sarvam Translate** | Language detection & translation | Translate transcripts and alerts into the user's or family member's preferred language across all 10 supported Indian languages. |
| 5 | **Sarvam 105B** | Reasoning & 1930 incident summary | Triggered **only when `risk_score >= 75`** to generate a concise, structured 1930/NCRP complaint brief and format the family alert payload. |
| 6 | **Document AI** | Fake notice scanner (`Verify Notice`) | Parse uploaded WhatsApp scam screenshots/PDFs in `/api/verify-notice`, then pass extracted text to Prism for fraud scoring. |

## 4. Mandatory Technical, Teamwork & Security Guardrails

Antigravity MUST enforce these five non-negotiable rules at all times:

1. **Unified Vercel Architecture (Server-Side API Calls ONLY):**
   * Host both the frontend and backend in **one single Vercel project** (static HTML/CSS/JS in `public/` + Vercel Serverless Functions in `api/`).
   * **NEVER** call Sarvam APIs directly from browser/frontend JavaScript. All Sarvam and Telegram calls MUST live inside `/api/` serverless functions to prevent CORS errors and API key exposure.
   * Load `SARVAM_API_KEY`, `TELEGRAM_BOT_TOKEN`, and `TELEGRAM_CHAT_ID` strictly from `process.env` (`.env` locally, Environment Variables on Vercel).
   * Keep `.env` in `.gitignore` from Commit #1. Never hardcode or commit any real key.
2. **Strict File Ownership (Person A vs. Person B):**
   * **Person A (Frontend & Demo Owner):** Exclusively edits `public/index.html`, `public/styles.css`, `public/main.js`, `public/assets/`, `public/fonts/`, and `public/demo-samples/`.
   * **Person B (Backend, Sarvam APIs & Config Owner):** Exclusively edits `api/analyze-chunk.js`, `api/verify-notice.js`, `api/_lib/sarvam.js`, `api/_lib/telegram.js`, `package.json`, `vercel.json`, and `README.md`.
   * **Shared File Lock:** Only **Person B** installs npm packages or edits `package.json` / `vercel.json`. Only **Person A** edits `public/index.html`, `public/styles.css`, and `public/main.js`.
   * **Agent Rule:** When prompted to edit a specific file, **ONLY modify that file**. Do not refactor, reformat, or auto-edit files owned by the other teammate.
3. **"Full Shape on Day 1" Rule (Zero Frontend/Backend Breakage):**
   * On Day 1, **Person B** must return the **complete final JSON object** from `/api/analyze-chunk` right away—with real **Saaras** transcription live and safe default placeholders (`0`, `"SAFE"`, `[]`, `null`, `false`) for the remaining fields.
   * Across Days 2–4, Person B replaces one placeholder at a time with real Sarvam APIs while Person A lights up the matching UI elements. Because the JSON keys never change, the live Vercel app stays functional every single day.
4. **Vercel Preview Testing & Branch Safety:**
   * Both teammates must run `git pull` before starting any new Antigravity session.
   * **Person A** pushes daily work to branch `person-a`; **Person B** pushes daily work to branch `person-b`.
   * Verify every change on Vercel's automatic **Preview URL** first—only merge into `main` once the live check passes so the public hackathon link never breaks.
5. **Keep It Lean (No Scope Creep):**
   * Do **NOT** add databases, user login/signup screens, WebSocket servers, native Android/iOS wrappers, or external banking APIs. Keep audio chunks at 4–5 seconds (well under Vercel's 4.5 MB payload limit).

## 5. Repository Structure

```text
live-scam-call-shield/
├── AGENTS.md                   # This master blueprint (shared across both laptops)
├── README.md                   # Setup steps, architecture, live link, demo video (Person B)
├── .env.example                # SARVAM_API_KEY=, TELEGRAM_BOT_TOKEN=, TELEGRAM_CHAT_ID=
├── .gitignore                  # Ignores .env, node_modules/, .vercel/
├── package.json                # Minimal dependencies (managed by Person B only)
├── vercel.json                 # Vercel routing config (managed by Person B only)
├── public/                     # Frontend (owned by Person A ONLY)
│   ├── index.html              # Single-viewport 4-view app (Shield, Verify Notice, How, Help)
│   ├── styles.css              # Dark video landing + glassmorphic session & interior styles
│   ├── main.js                 # View routing, 10-lang sync, MediaRecorder, Risk UI, 15s cooldown
│   ├── assets/                 # Optional logo.webp (inline SVG fallback required if absent)
│   ├── fonts/                  # Optional GeistPixel-Circle.woff2 fallback
│   └── demo-samples/           # KYC scam, Digital Arrest, and Safe Call sample clips
└── api/                        # Vercel Serverless Functions (owned by Person B ONLY)
    ├── analyze-chunk.js        # POST /api/analyze-chunk (Saaras -> Prism -> Bulbul -> Mayura/105B)
    ├── verify-notice.js        # POST /api/verify-notice (Document AI -> Prism)
    └── _lib/
        ├── sarvam.js           # Clean helper wrappers for all 6 Sarvam APIs
        └── telegram.js         # Telegram Bot webhook alert dispatcher
```

## 6. Locked JSON API Contracts

Both Person A and Person B must strictly adhere to these contracts so both can build in parallel without blocking each other.

### Endpoint 1: `POST /api/analyze-chunk`

* **Request (JSON with base64 audio or `multipart/form-data`):**
  * `audio_base64`: 4–5 second WebM/WAV audio chunk (or `demo_script_text` for Demo Mode testing)
  * `language_code`: One of the 10 supported Indian language codes (e.g., `"hi-IN"`, `"mr-IN"`, `"ta-IN"`)
  * `family_language_code`: Preferred language for family alert (default `"en-IN"`)
  * `cooldown_active`: `boolean` (if `true`, skip generating Bulbul audio and Telegram ping)
* **Response (`200 OK`, JSON):**

```json
{
  "transcript": "Sir, aapka Bank KYC block ho gaya hai. 5 minute mein UPI PIN daaliye.",
  "english_translation": "Sir, your Bank KYC is blocked. Enter your UPI PIN in 5 minutes.",
  "risk_score": 94,
  "risk_level": "CRITICAL",
  "cues": ["Authority Impersonation", "Artificial Urgency", "UPI PIN / OTP Ask"],
  "warning_text": "Savdhan! Yeh ek KYC scam hai. Kripya apna UPI PIN ya OTP bilkul mat daalein.",
  "warning_audio_base64": "<base64-wav-string-or-null>",
  "incident_report_1930": "Structured 1930 summary generated by Sarvam 105B (only when CRITICAL)",
  "family_alert_sent": true
}
```

### Endpoint 2: `POST /api/verify-notice`

* **Request (JSON with `file_base64` + `mime_type` or `multipart/form-data`):**
  * `file_base64` / `file`: Uploaded PDF or image (PNG/JPG) of a suspicious WhatsApp notice/warrant
  * `language_code`: Selected Indian language code
* **Response (`200 OK`, JSON):**

```json
{
  "extracted_text": "Extracted text from Document AI...",
  "risk_score": 96,
  "risk_level": "CRITICAL",
  "cues": ["Fake Authority", "Coercive Threat", "Immediate Payment Demand"],
  "verdict_text": "Plain-language explanation in the user's selected language.",
  "warning_audio_base64": "<base64-wav-string>"
}
```

## 7. Full 5-Day Working Plan (Person A & Person B — Dec 26–30, 2026)

> **This is the official end-to-end execution plan that Person A and Person B will follow every day.** Every day ends with a **Live Vercel Verification Check** so both teammates confirm their frontend and backend work together in real time before merging to `main`.
>
> **Daily Hackathon Checklist:** Commit to the public GitHub repo **every day before 12:00 AM IST** (5-day streak = +40 pts). Post daily build updates on LinkedIn/X tagging `@SarvamAI` and `@SarvamForDevs`. Submit the *Send an update* form at Started, Building, and Shipped.

| Day | Person A (Frontend & Demo — `public/`) | Person B (Backend & Sarvam APIs — `api/`) | Live Vercel Check (End of Day) |
| --- | --- | --- | --- |
| **Day 1 (Dec 26 — Started)** | Build the dark video-background 4-view UI (`index.html`, `styles.css`, `main.js`), synced 10-language selectors, and the active Shield session with 5s `MediaRecorder` chunking + live transcript panel. | Set up repo (`AGENTS.md`, `.gitignore`, `.env.example`), connect to Vercel, add `SARVAM_API_KEY`, and build `/api/analyze-chunk` with real **Saaras** transcription + safe default placeholders for all other JSON fields. | Open live Vercel URL on phone → tap Activate Call Shield → speak Hindi/English → **real transcript appears live on screen**. Merge to `main` & submit **Started** update. |
| **Day 2 (Dec 27)** | Wire the Critical Red Alert state (red orb, red-tinted risk panel, Risk Meter, Cue Chips, 5-stage pipeline strip), language persistence, and browser auto-play for `warning_audio_base64` + Replay button. | Replace placeholder risk logic with real **Sarvam Prism** scoring (`Impersonation`, `Urgency`, `UPI PIN Ask`) + **Bulbul** spoken warning audio across all 10 Indian languages. | Speak a fake KYC line on Vercel → session flips Red, Risk Meter spikes, and **phone speaks a calm warning in the selected Indian language**. |
| **Day 3 (Dec 28 — Building)** | Add the **Trusted Family Contact** config modal, **Telegram Alert Sent** card, **1930 Incident Summary** box with Copy button, and the **15-second spoken-alert cooldown** chip. | Wire **Mayura** family translation + **Sarvam 105B** 1930 report generator + live **Telegram Bot** alert webhook when `risk_score >= 75`. | Trigger a high-risk call on Vercel → **teammate's phone buzzes with a real Telegram alert** + 1930 brief renders on screen. Merge to `main` & submit **Building** update. |
| **Day 4 (Dec 29)** | Wire the **Verify Notice** view (drag-and-drop upload, 1-click sample notices, shimmer scan, verdict panel) + **1-Click Demo Scenarios** modal (Fake Bank KYC, Digital Arrest, Harmless Family Call). | Build `/api/verify-notice` using **Sarvam Document AI** + **Sarvam Prism** for uploaded fake WhatsApp notices/PDFs. | Click all 3 Demo scenarios on Vercel (scams = Red, safe call = Green) + upload a fake notice image → **flagged live with spoken verdict**. |
| **Day 5 (Dec 30 — Shipped)** | Mobile polish (`≤720px`, `≤420px`, `≤700px` height), clean mic-error toasts, and record the 90-second **Demo Video** directly from the live Vercel URL. | Verify all 10 Indian languages end-to-end on Vercel, confirm zero API key leaks, and finalize step-by-step setup instructions in `README.md`. | Open live Vercel URL in Incognito on both phones → full flow passes smoothly. Submit **Shipped** update, Demo Video & **Product Feedback** form. |

## 8. Frontend UI & Visual Contract (Person A Only — Do Not Deviate)

> **NOTE FOR PERSON B:** Ignore Section 8 completely. This section governs `public/index.html`, `public/styles.css`, and `public/main.js` exclusively.

Build a **single-viewport, full-bleed dark video-background 4-view web app** using plain **HTML + CSS + vanilla JS** (no React/build step). Document title: `Live Scam-Call Shield — A Calm Voice Against Scam Calls`. Body: black `#000`, `overflow: hidden`, height `100vh` / `100dvh`, antialiased text.

### 8.1 Background Video Stack & Performance Guardrail

* Full-bleed `.bg` container (`position: absolute; inset: 0; z-index: 0; overflow: hidden; background: #000`) containing:
  1. `<video id="bgVideo" class="bg-video" autoplay muted loop playsinline tabindex="-1">` at `opacity: 0.62`, `object-fit: cover`, using this **exact CloudFront URL**:
     `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260809_012548_ef22562c-c0ae-4816-ad9d-f8922af4e6a7.mp4`
  2. `.bg-scrim` radial + vertical dark gradient overlay for legibility.
  3. `.bg-grain` subtle SVG noise texture (`opacity: 0.12`).
* **Performance & Audio Guardrail:** Automatically call `bgVideo.pause()` when an active listening/demo session starts (preventing mobile lag or audio-focus conflicts during mic capture / Bulbul playback), and `bgVideo.play()` when returning to the home hero. Hide video cleanly on error or `prefers-reduced-motion: reduce`.

### 8.2 Exact Fonts, Icons & CSS Variables

* **Inter (UI):** `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
* **BubbledotICG-FinePos (Primary Display — OnlineWebFonts CDN only):** `https://db.onlinewebfonts.com/c/8cb707a9b8a73f8a7403336b861c3074?family=BubbledotICG-FinePos`
* **Geist Pixel Circle (Optional local fallback):** `fonts/GeistPixel-Circle.woff2` (`font-display: swap`), degrading gracefully to `monospace`.
* **Font Awesome 6.5.2 (cdnjs):** `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css` (use Free icon classes only).
* **Core CSS Variables:**
  * `--bg: #000000`, `--text: #ffffff`, `--muted: #8e8e8e`, `--nav-text: #2e2e2e`, `--pill-dark: #28282a`, `--sign-in-text: #c8c8c8`, `--nav-shadow: 0 4px 14px rgba(0,0,0,0.16)`
  * `--surface: rgba(17, 17, 18, 0.86)`, `--surface-border: rgba(255, 255, 255, 0.13)`
  * `--alert-red: #ff3b46`, `--success: #8bd6ad`, `--amber: #e9bb73`
  * `--font-sans: "Inter", "Segoe UI", system-ui, sans-serif`, `--font-display: "BubbledotICG-FinePos", "Geist Pixel Circle", monospace`

### 8.3 Header, Navigation & 10-Language Sync

* **Desktop Header (`max-width: 1120px`, `slideDown` entrance):**
  * **Brand Mark:** Circular `#fff` button (`clamp(40px, 4.4vw, 46px)`), `--nav-shadow`, hover `scale(1.04)`, containing a crisp **inline black SVG shield + waveform mark** scaled to **72%**.
  * **White Nav Pill (`#fff`, `radius: 999px`):** 4 view buttons: **Shield** (active), **Verify Notice**, **How It Works**, **Help**. Active state shows three `3×3px` black dots via `::after` + `box-shadow`.
  * **Dark Language Pill (`#28282a`, `radius: 999px`):** Globe icon + `<select>` with all **10 Indian languages** (`hi-IN`, `mr-IN`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `bn-IN`, `gu-IN`, `pa-IN`, `od-IN`). Synced with the hero `<select>` and mobile `<select>` and persisted in `localStorage`.
* **Mobile (`≤720px`):** Hide desktop nav & language pill; show `48×48` logo left and `48×48` dark circular burger right (flips to white circle + black X when open). Opens blurred dark overlay + **white rounded mobile menu (`border-radius: 25px`)** with the 4 nav links, language selector, and privacy note. Close on overlay click, `Escape`, nav click, or resize `>720px`.

### 8.4 The 4 Single-Viewport Views

1. **View 1 — Shield (`#view-shield`):**
   * **Home Hero (`#homeHero`):** Zero cards. Includes the dark privacy/trust pill (`On-demand protection · Powered by 6 Sarvam AI models`), solid-white 2-line retro dot-matrix headline (`A Calm Voice` / `Against Scam Calls`, NO gradient/shimmer), plain-language subhead, inline Warning Language `<select>` + glowing white `Activate Call Shield` CTA pill, speakerphone/privacy footnote, interactive **Trusted family Telegram alert** status pill with `Configure` button (opens `<dialog>` for contact name, Mayura translation language, and enable toggle), and `Explore 1-click demo scenarios ↗` link (opens `<dialog>` with Fake Bank KYC, Digital Arrest, and Harmless Family Call).
   * **Active Session (`#sessionView`, replaces `#homeHero` inline):** Dark glassmorphic 2-column workspace (`rgba(13, 13, 14, 0.88)`, `backdrop-filter: blur(16px)`):
     * Top bar (`SHIELD SESSION` + `Back to home`), pulsing Listening Orb, meta chips (selected language, live timer, 5s audio window counter, **15s Cooldown** chip), and a **5-stage Sarvam AI pipeline strip** (`Saaras ASR`, `Prism Risk`, `Bulbul TTS`, `Mayura`, `Sarvam 105B`).
     * **Left Panel:** Saaras Live Transcript + inline `Simulate Incoming Scam Line` preview button.
     * **Right Panel:** Sarvam Prism Risk Meter (`0–100%`), Manipulation Cue chips, Bulbul TTS Spoken Warning box with `Replay Warning` button, Mayura + Telegram Family Alert Sent card, and Sarvam 105B **1930 / NCRP Summary** box with 1-click `Copy` button.
     * Semantic state classes: `.is-critical` (red orb, red-tinted gradient risk panel, red meter), `.is-warn` (amber), `.is-safe` (green `#8bd6ad`).
2. **View 2 — Verify Notice (`#view-verify`):**
   * 2-column dark glassmorphic layout. Left: dashed drag-and-drop / file-picker upload zone (PDF, PNG, JPG up to 10 MB), **2 instant sample notice buttons** (`Try Fake RBI KYC Notice`, `Try Fake Digital Arrest Warrant`), file preview card, and `Check this notice` CTA. Right: default scam checklist → scanning shimmer → **Document AI + Prism Verdict** (risk meter, cue chips, extracted text snippet, `Speak Warning Aloud`, and `Copy 1930 Evidence`).
3. **View 3 — How It Works (`#view-how`):**
   * 4-row numbered step list (`01`–`04`) explaining the 1-tap speakerphone trigger, Saaras + Prism scoring, Bulbul spoken intervention + 15s cooldown, and Mayura + Sarvam 105B + Document AI.
4. **View 4 — Help (`#view-help`):**
   * 2-column layout: 3-step emergency checklist (`Do not share secrets`, `End the call immediately`, `Verify independently`) + warm-tinted **1930 National Cyber Crime Helpline** panel (`tel:1930`, `cybercrime.gov.in`, and `Copy Last 1930 Incident Report` button when a report exists).

### 8.5 Stats Footer & Accessibility

* **Stats Footer (`4 columns` desktop, `2×2` on `≤720px`):**
  1. `+` | `10` | `Indian Languages`
  2. `#` | `6` | `Sarvam AI Products`
  3. `!` | `1-Tap` | `On-Demand Shield`
  4. `↻` | `15s` | `Alert Cooldown`
* Include floating dark `.toast` notifications (`aria-live="polite"`), full keyboard focus outlines, `Escape` key dismissal for dialogs/menus, and `prefers-reduced-motion: reduce` support.
