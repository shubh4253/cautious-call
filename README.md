# Live Scam-Call Shield

An active, vernacular voice-protection web app built for the **Sarvam Year-End Hackathon — Open Initiative Track** by **Team Error 404** (Shubham Ingole & Spandhan Kothalkar).

It listens during suspicious phone calls on speakerphone, detects social-engineering manipulation in real time, and speaks up calmly in the user's mother tongue before they share an OTP or enter their UPI PIN.

- **Live Deployment:** https://cautious-call.vercel.app/
- **Architecture:** Unified Vercel deployment (`public/` static frontend + `api/` serverless functions)

## Completed Features (Day 1 & Day 2)

### Day 1 — Live UI & Speech-to-Text
- **Mobile-first 4-view UI (`public/`):** Single-viewport dark video-background interface (`Shield`, `Verify Notice`, `How It Works`, `Help`) with synced **10 Indian language selectors** (`hi-IN`, `mr-IN`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `bn-IN`, `gu-IN`, `pa-IN`, `od-IN`) persisted in `localStorage`.
- **Unified Vercel Deployment:** `vercel.json` serves `public/` at `/` and `api/*.js` at `/api/*` (ignoring `_*.js` helper/test modules automatically).
- **Stage 1 — Sarvam Saaras (`saaras:v4`):** `POST /api/analyze-chunk` sends 5-second WebM/WAV audio chunks to `https://api.sarvam.ai/speech-to-text` with `mode: "translate"` for live regional/Hinglish transcription and English translation.

### Day 2 — Real-Time Risk Scoring & Spoken Warnings
- **Stage 2 — Sarvam Prism (`sarvam-prism`):** Calls `https://api.sarvam.ai/v2/systemone` to score each transcript from `0–100` (`SAFE` / `WARNING` / `HIGH`) and detect manipulation cues:
  - `Authority Impersonation`
  - `Urgency / Threat`
  - `OTP / UPI PIN Demand`
- **Stage 3 — Sarvam Bulbul (`bulbul:v3`):** Calls `https://api.sarvam.ai/text-to-speech` (`output_audio_codec: "mp3"`, `pace: 0.95`) using `api/_warnings.js` to speak calm mother-tongue warnings across all **10 Indian languages** with `en-IN` fallback and per-language speaker mapping.
- **Frontend Red Alert UI & Audio UX (`public/`):**
  - High-contrast Red Alert state on `HIGH` / `CRITICAL` risk (pulsing red orb, red-tinted risk panel, `#alertBanner`, Risk Meter with `75%` threshold marker, and dynamic 5-stage Sarvam pipeline strip).
  - Cue pills/badges with severity icons for every detected manipulation cue.
  - Mobile-safe MP3/WAV playback (`audio/mp3` default, `UklGR` → `audio/wav` auto-detect), audio unlock on the initial **Activate Call Shield** tap, non-overlapping playback, and **Replay Warning** button.
  - Client-side **15-second alert cooldown** that passes `cooldown_active: true/false` to `/api/analyze-chunk` so repeated spoken alerts do not overlap.
  - 1-minute `AbortController` timeout with a local keyword fallback scorer (randomized sample scores) if the backend times out.

## Repository Structure

```text
cautious-call/
├── README.md              # Project documentation, setup, and progress
├── .env.example           # Environment variable template
├── .gitignore             # Ignores .env, node_modules/, .vercel/
├── package.json           # Node 22.x engine config (ESM)
├── vercel.json            # Unified Vercel config (outputDirectory: public)
├── public/                # Frontend (HTML/CSS/vanilla JS)
│   ├── index.html         # 4-view UI, 10-language selectors, modals
│   ├── styles.css         # Glassmorphic dark UI, alert states, responsive rules
│   └── main.js            # Routing, MediaRecorder, risk UI, Bulbul playback, cooldown
└── api/                   # Vercel Serverless Functions
    ├── analyze-chunk.js   # POST /api/analyze-chunk (Saaras -> Prism -> Bulbul)
    ├── _warnings.js       # 10-language (+ en-IN fallback) warning text & speaker map
    ├── _test_saaras.js    # Local Day 1 Saaras verification script
    └── _test_day2.js      # Local Day 2 end-to-end verification script
```

## API Contract — `POST /api/analyze-chunk`

### Request Body (JSON)
```json
{
  "audio_base64": "<base64-encoded 5s webm/wav audio>",
  "mime_type": "audio/webm",
  "language_code": "hi-IN",
  "cooldown_active": false,
  "text_override": "<optional: bypass Saaras for local testing>"
}
```

### Response (`200 OK`, JSON)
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
  "family_alert_sent": false,
  "report_1930": null
}
```

## Local Setup & Verification

1. Clone the repository and copy the environment template:
   ```bash
   cp .env.example .env
   ```
   Add a valid `SARVAM_API_KEY` (and later `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` for Day 3 family alerts).
2. Run the Day 2 backend verification script locally (tests Safe, Scam, and Cooldown cases):
   ```bash
   node --env-file=.env api/_test_day2.js
   ```
   *(Day 1 Saaras-only test: `node api/_test_saaras.js`)*
3. **Vercel Setup:**
   - Connect the repository to Vercel (zero extra build command required; `vercel.json` serves `public/` and `api/`).
   - In Vercel **Settings → Environment Variables**, add `SARVAM_API_KEY` for **Production** and **Preview** (without surrounding quotes or trailing spaces) and redeploy.

## Progress Checklist

- [x] **Day 1:** Mobile-first 4-view UI, 10-language sync, unified Vercel setup, and live Sarvam Saaras (`saaras:v4`) transcription
- [x] **Day 2:** Sarvam Prism (`sarvam-prism`) 0–100 risk scoring & cues, Sarvam Bulbul (`bulbul:v3`) 10-language MP3 warnings (`api/_warnings.js`), Red Alert UI, mobile audio unlock/playback, and 15s alert cooldown (`cooldown_active`)
- [ ] **Day 3 (Upcoming):** Mayura family translation, Sarvam 105B 1930/NCRP incident brief, and live Telegram Bot family alert webhook
- [ ] **Day 4 (Upcoming):** `/api/verify-notice` with Sarvam Document AI + Prism for uploaded fake notices/PDFs and full live demo flows
- [ ] **Day 5 (Upcoming):** Final mobile polish, 10-language end-to-end QA, security audit, and 90-second hackathon demo video
