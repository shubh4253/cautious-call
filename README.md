# Live Scam-Call Shield

An active, vernacular voice-protection web app built for the **Sarvam Year-End Hackathon — Open Initiative Track** by **Team Error 404** (**Shubham Ingole** & **Spandhan Kothalkar**).

**End-to-End Safety Loop:** **Detect live scam calls → Warn aloud in mother tongue → Alert family on Telegram → Draft 1930/NCRP complaint → Scan fake Digital Arrest / RBI notices.**

- **Live Deployment:** https://cautious-call.vercel.app/
- **Architecture:** Unified Vercel deployment (`public/` static frontend + `api/` serverless functions)

---

## Complete Sarvam AI Stack (6 Integrations)

| # | Sarvam AI Product | Model / Endpoint | Exact Role |
| --- | --- | --- | --- |
| 1 | **Sarvam Saaras** | `saaras:v4` · `POST /speech-to-text` (`mode: translate`) | Real-time transcription and translation of vernacular speakerphone calls into clean English for scoring. |
| 2 | **Sarvam Prism** | `sarvam-prism` · `POST /v2/systemone` | Real-time scam risk scoring (`0–100`), risk levels (`SAFE` / `WARNING` / `HIGH`), and manipulation cue detection (`Authority Impersonation`, `Urgency / Threat`, `OTP / UPI PIN Demand`). |
| 3 | **Sarvam Bulbul** | `bulbul:v3` · `POST /text-to-speech` (MP3) | Calm, senior-friendly spoken warnings across **10 Indian languages** (`hi-IN`, `mr-IN`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `bn-IN`, `gu-IN`, `pa-IN`, `od-IN`) + `en-IN` fallback, paced by a 15-second cooldown (`cooldown_active`). |
| 4 | **Sarvam Mayura** | `mayura:v1` · `POST /translate` (`modern-colloquial`) | Regional translation for bilingual Telegram family alerts, citizen-friendly 1930 report summaries, and notice-scanner verdicts. |
| 5 | **Sarvam 105B** | `sarvam-105b` · `POST /v2/chat/completions` (`reasoning_effort: "none"`) | Drafts structured, ready-to-file **India Cybercrime Helpline 1930 / NCRP (`cybercrime.gov.in`)** reports and analyzes extracted notice text for scam red flags. |
| 6 | **Sarvam Document AI** | `POST /doc-ai/v1/job/parse` | Parses uploaded suspicious PDFs and screenshots (fake RBI / CBI / Police / Digital Arrest notices, up to 3 MB) into structured text blocks. |

---

## Key Features Shipped (Days 1–4)

### Day 1 — Live 4-View UI & Speech-to-Text
- Single-viewport, mobile-first dark glassmorphic 4-view web app (`Shield`, `Verify Notice`, `How It Works`, `Help`) with zero login walls.
- Synced **10 Indian language selectors** across header, hero, and mobile menu (`hi-IN`, `mr-IN`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `bn-IN`, `gu-IN`, `pa-IN`, `od-IN`), persisted in `localStorage`.
- Speakerphone **5-second WebM/WAV audio chunking** streamed to `POST /api/analyze-chunk` and transcribed live via **Sarvam Saaras (`saaras:v4`)**.

### Day 2 — Real-Time Risk Scoring & Spoken Mother-Tongue Warnings
- **Sarvam Prism (`sarvam-prism`)** scores manipulation cues (`Authority Impersonation`, `Urgency / Threat`, `OTP / UPI PIN Demand`) from `0–100` (`SAFE` / `WARNING` / `HIGH`).
- High-contrast **Red Alert** UI on `HIGH` / `CRITICAL` risk (pulsing red orb, red-tinted risk panel, alert banner, risk meter, cue badges, and dynamic 5-stage pipeline strip).
- Unlocked mobile **Bulbul (`bulbul:v3`)** MP3 playback (`audio/mp3` default with `UklGR` → `audio/wav` auto-detect), **Replay Warning** button, and client-side **15-second alert cooldown** (`cooldown_active`) to prevent overlapping warnings.

### Day 3 — Bilingual Family Alerts & 1930 / NCRP Reporting
- Instant bilingual **Telegram Family Alerts** (`ScamLens` bot) dispatched via `api/_alerts.js` in parallel with Bulbul TTS whenever `risk_level === "HIGH"` and cooldown is inactive, translated with **Sarvam Mayura (`mayura:v1`)**.
- Trusted family contact configuration modal (contact name, Mayura alert language, enable/pause toggle saved safely in `localStorage`), optional `familyChatId` support in `api/_alerts.js`, and a live **Alert Sent** badge on the session card.
- **1-Tap 1930 / NCRP Report Generator** (`POST /api/generate-report`) powered by **Sarvam 105B** + **Mayura**, rendering a citizen-friendly local-language summary, structured English complaint brief, one-tap **Copy**, direct **`tel:1930`** dial link, and **`https://cybercrime.gov.in`** portal link.

### Day 4 — Suspicious Notice Scanner & 1-Click Demo Mode
- **Verify Notice** view (`POST /api/scan-notice`) accepting `.pdf`, `.png`, `.jpg`, `.jpeg` (**max 3 MB** client-side limit to stay safely within Vercel's 4.5 MB request payload limit after base64 overhead).
- Drag-and-drop upload zone with image/PDF thumbnail preview, shimmer scan step progression, inline error & retry state, semantic risk meter (`SAFE` / `WARNING` / `HIGH`), red-flag pills, local + English verdicts, recommended next step, collapsible `extracted_text` (`<details>`), **Speak Warning Aloud**, and **Copy 1930 Evidence**.
- **1-Tap "Draft 1930 Report from Notice"** handoff sending `extracted_text`, `red_flags`, `risk_score`, and `language_code` directly into `POST /api/generate-report`.
- **1-Click Demo Scenarios** modal (**Fake Bank KYC**, **Digital Arrest Threat**, **Harmless Family Call**) and 2 instant sample notice previews (**Fake RBI KYC Notice**, **Fake Digital Arrest Warrant**) for reliable stage testing.

---

## Repository Structure

```text
cautious-call/
├── README.md              # Complete hackathon documentation, setup, and API reference
├── .env.example           # Environment variable template
├── .gitignore             # Ignores .env, node_modules/, .vercel/
├── package.json           # Node 22.x engine config (ESM)
├── vercel.json            # Unified Vercel config (outputDirectory: public)
├── public/                # Static frontend (HTML/CSS/vanilla JS)
│   ├── index.html         # Single-viewport 4-view UI, 10-language selectors, modals
│   ├── styles.css         # Dark glassmorphic UI, alert states, shimmer & responsive rules
│   └── main.js            # View routing, MediaRecorder, risk UI, Bulbul audio, scanner, 1930 draft
└── api/                   # Vercel Serverless Functions (_*.js helpers ignored as routes)
    ├── analyze-chunk.js   # POST /api/analyze-chunk (Saaras -> Prism -> Bulbul + Telegram)
    ├── generate-report.js # POST /api/generate-report (Sarvam 105B + Mayura 1930 brief)
    ├── scan-notice.js     # POST /api/scan-notice (Document AI -> Sarvam 105B -> Mayura)
    ├── _warnings.js       # 10-language (+ en-IN fallback) warning scripts & speaker map
    ├── _alerts.js         # Mayura translation helper & Telegram Bot webhook dispatcher
    ├── _test_saaras.js    # Local Day 1 Saaras verification script
    ├── _test_day2.js      # Local Day 2 Prism + Bulbul verification script
    ├── _test_day3.js      # Local Day 3 Mayura + Telegram + 105B verification script
    └── _test_day4.js      # Local Day 4 Document AI notice scanner verification script
```

---

## API Reference (Serverless Endpoints)

### 1. `POST /api/analyze-chunk`

**Request (JSON):**
```json
{
  "audio_base64": "<base64-encoded 5s webm/wav audio>",
  "mime_type": "audio/webm",
  "language_code": "hi-IN",
  "cooldown_active": false,
  "text_override": "<optional: bypass Saaras for testing>"
}
```

**Response (`200 OK`, JSON — locked 8-field contract):**
```json
{
  "transcript": "Sir, your bank KYC is blocked. Share your OTP now.",
  "english_transcript": "Sir, your bank KYC is blocked. Share your OTP now.",
  "risk_score": 100,
  "risk_level": "HIGH",
  "cues": [
    "Authority Impersonation",
    "Urgency / Threat",
    "OTP / UPI PIN Demand"
  ],
  "warning_audio_base64": "<base64-mp3-or-null>",
  "family_alert_sent": true,
  "report_1930": {
    "helpline": "1930",
    "portal": "https://cybercrime.gov.in",
    "scam_type": "Authority Impersonation",
    "detected_cues": ["Authority Impersonation", "Urgency / Threat", "OTP / UPI PIN Demand"],
    "risk_score": 100,
    "timestamp_ist": "28 Dec 2026, 10:30 pm",
    "summary_en": "High-risk scam call (100/100) detected with cues: ..."
  }
}
```

### 2. `POST /api/generate-report`

**Request (JSON):**
```json
{
  "transcript": "<call transcript or extracted notice text>",
  "english_transcript": "<english transcript or extracted notice text>",
  "cues": ["Authority Impersonation", "Urgency / Threat"],
  "risk_score": 96,
  "language_code": "hi-IN",
  "caller_number": "Unknown",
  "caller_claim": "Authority Impersonation"
}
```

**Response (`200 OK`, JSON):**
```json
{
  "helpline": "1930",
  "portal": "https://cybercrime.gov.in",
  "incident_category": "Authority Impersonation",
  "report_text_en": "Incident Category: ...",
  "summary_local": "<Mayura-translated citizen summary>",
  "language_code": "hi-IN",
  "generated_at_ist": "28 Dec 2026, 10:31 pm"
}
```

### 3. `POST /api/scan-notice`

**Request (JSON — max 3 MB client-side, 4 MB decoded server limit):**
```json
{
  "file_base64": "<raw base64 or data URI>",
  "filename": "notice.pdf",
  "mime_type": "application/pdf",
  "language_code": "hi-IN"
}
```

**Response (`200 OK`, JSON):**
```json
{
  "job_id": "<document-ai-job-id>",
  "extracted_text": "<extracted notice text>",
  "risk_score": 96,
  "risk_level": "HIGH",
  "document_type": "Fake Digital Arrest Warrant",
  "red_flags": ["Fake CBI / Police Warrant", "Digital Arrest Coercion"],
  "verdict_en": "2-sentence plain English verdict.",
  "verdict_local": "<Mayura-translated local verdict>",
  "recommended_action": "1-sentence recommended next step.",
  "language_code": "hi-IN"
}
```

---

## Environment Variables, Local Setup & Verification

1. **Copy the environment template:**
   ```bash
   cp .env.example .env
   ```
2. **Add all 3 required environment variables** (in `.env` locally and in **Vercel → Settings → Environment Variables** for both **Production** and **Preview**, with no surrounding quotes or trailing spaces):
   - `SARVAM_API_KEY` — Sarvam AI subscription key (powers Saaras, Prism, Bulbul, Mayura, Sarvam 105B, and Document AI)
   - `TELEGRAM_BOT_TOKEN` — Telegram bot token for the `ScamLens` alert bot
   - `TELEGRAM_CHAT_ID` — Default trusted family member Telegram chat ID
3. **Run local verification scripts:**
   ```bash
   node --env-file=.env api/_test_day2.js
   node --env-file=.env api/_test_day3.js
   node --env-file=.env api/_test_day4.js
   ```
   *(Day 1 Saaras-only smoke test: `node api/_test_saaras.js`)*
4. **Deploy on Vercel:** Connect the repo to Vercel (no custom build step needed; `vercel.json` serves `public/` at `/` and `api/*.js` at `/api/*`) and redeploy after adding environment variables.

---

## Completed Milestone Checklist

- [x] **Day 1 — Live UI & Saaras Transcription:** Single-viewport 4-view UI, 10-language selector sync, unified Vercel setup, and live Sarvam Saaras (`saaras:v4`) speech-to-text & translation
- [x] **Day 2 — Prism Risk Scoring & Bulbul Voice Alerts:** Sarvam Prism (`sarvam-prism`) `0–100` risk scoring & manipulation cues, Sarvam Bulbul (`bulbul:v3`) 10-language MP3 warnings (`api/_warnings.js`), Red Alert UI, mobile audio unlock/playback, and 15-second alert cooldown (`cooldown_active`)
- [x] **Day 3 — Mayura, Telegram Family Alerts & Sarvam 105B 1930 Reporting:** Bilingual Telegram family alerts (`ScamLens` bot + `api/_alerts.js`), Mayura (`mayura:v1`) regional translations, Sarvam 105B (`sarvam-105b`) 1930/NCRP report generator (`POST /api/generate-report`), family alert badge, Copy button, `tel:1930`, and `cybercrime.gov.in` links
- [x] **Day 4 — Document AI Suspicious Notice Scanner & Demo Flows:** `POST /api/scan-notice` (Document AI + Sarvam 105B + Mayura), 3 MB upload validation with thumbnail preview, shimmer scan & retry state, red-flag pills, collapsible extracted text, 1-tap "Draft 1930 Report from Notice" handoff, instant sample notices, and 1-click Demo Scenarios modal
- [ ] **Day 5 (Upcoming):** Final mobile QA across all 10 Indian languages, security sweep, and 90-second hackathon demo video
