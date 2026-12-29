# Live Scam-Call Shield (`cautious-call`)

Real-time vernacular scam-call detection, calm mother-tongue voice warnings, instant family Telegram alerts, 1930/NCRP complaint drafting, and fake WhatsApp notice scanning — powered by 6 Sarvam AI products.

- **Team:** **Team Error 404** — **Shubham Ingole** & **Spandhan Kothalkar**
- **Hackathon / Track:** **Sarvam Year-End Hackathon — Open Initiative**
- **Live App:** https://cautious-call.vercel.app/
- **GitHub Repo:** https://github.com/shubh4253/cautious-call

---

## The Problem & How Live Scam-Call Shield Helps

Across India, digital payment scams increasingly rely on high-pressure voice calls in regional languages — **Digital Arrest** threats, fake **RBI / KYC freeze** warnings, urgent **OTP / UPI PIN coercion**, and forged WhatsApp notices sent mid-call. Caller-ID apps alone cannot stop panic once someone answers a fresh number. **Live Scam-Call Shield** adds a real-time safety loop on speakerphone so elderly and regional-language users hear a calm warning in their own language, alert a trusted family member, and gather structured 1930 evidence *before* transferring money.

---

## Complete 6-Product Sarvam AI Architecture

| # | Sarvam Product | Model / Endpoint | Exact Role & File Path |
| --- | --- | --- | --- |
| 1 | **Saaras** | `saaras:v4` · `POST /speech-to-text` (`mode: translate`) | Live vernacular speech-to-text translation from 5-second WebM/WAV audio chunks (`api/analyze-chunk.js`). |
| 2 | **Sarvam Prism** | `sarvam-prism` · `POST /v2/systemone` | Real-time scam risk scoring (`0–100`), risk levels (`SAFE` / `WARNING` / `HIGH`), and manipulation cues (`Authority Impersonation`, `Urgency / Threat`, `OTP / UPI PIN Demand`) (`api/analyze-chunk.js`). |
| 3 | **Sarvam Bulbul** | `bulbul:v3` · `POST /text-to-speech` (MP3) | Calm spoken warnings across 10 Indian languages + `en-IN` fallback with a 15-second cooldown (`api/_warnings.js`, called via `api/analyze-chunk.js`). |
| 4 | **Sarvam Mayura** | `mayura:v1` · `POST /translate` (`modern-colloquial`) | Bilingual regional Telegram alerts and local-language report/notice summaries (`api/_alerts.js`, called from `api/analyze-chunk.js`, `api/generate-report.js`, and `api/scan-notice.js`). |
| 5 | **Sarvam 105B** | `sarvam-105b` · `POST /v2/chat/completions` | Structured **1930 / NCRP (`cybercrime.gov.in`)** incident report drafting (`api/generate-report.js`) and extracted notice red-flag analysis (`api/scan-notice.js`). |
| 6 | **Sarvam Document AI** | `POST /doc-ai/v1/job/parse` | Parses uploaded suspicious RBI / CBI / Digital Arrest PDFs and screenshots into structured text blocks (`api/scan-notice.js`). |

---

## Key Features & Day 5 Polish

- **Live Vernacular Call Shield (English + 10 Indian Languages):** Defaults to **English (`en-IN`)** with synced selectors across header, hero, and mobile menus for `hi-IN`, `mr-IN`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `bn-IN`, `gu-IN`, `pa-IN`, and `od-IN` — translating both AI warnings/summaries and core UI labels (`data-i18n`).
- **Spoken Mother-Tongue Alerts + 15s Cooldown:** Unlocks mobile audio on the initial **Activate Call Shield** tap, auto-plays **Bulbul** MP3 warnings on `HIGH` risk with a **Replay Warning** button, and enforces a client-side **15-second cooldown** (`cooldown_active`) to prevent overlapping speech.
- **Bilingual Family Telegram Alerts (`@camlens_ai_bot`):** Dispatches instant alerts in parallel with Bulbul TTS on `HIGH` risk, with a **Trusted Family Contact** modal featuring one-tap bot verification, manual Chat ID support, a **Verified ✓** status badge, and Mayura regional translation.
- **1-Tap `1930` / `cybercrime.gov.in` Report Drafting:** Generates a local-language summary and structured English complaint brief with one-tap **Copy**, direct **`tel:1930`** dial link, and **`https://cybercrime.gov.in`** link — plus a **Draft 1930 Report from Notice** handoff from the scanner.
- **Suspicious Notice Scanner (Aligned 3 MB Cap):** Accepts `.pdf`, `.png`, `.jpg`, and `.jpeg` with thumbnail preview, shimmer scan steps, inline error & retry state, semantic risk meter, red-flag pills, collapsible `extracted_text`, and **Speak Warning Aloud**. Both frontend (`NOTICE_MAX_BYTES`) and backend (`MAX_FILE_BYTES`) enforce a **3 MB** cap so base64-encoded JSON payloads stay safely under Vercel's 4.5 MB limit.
- **1-Click Demo Mode:** Built-in **Fake Bank KYC**, **Digital Arrest Threat**, and **Harmless Family Call** scenarios plus 2 instant sample notices (**Fake RBI KYC Notice**, **Fake Digital Arrest Warrant**) for reliable stage testing.
- **Day 5 Mobile Polish:** `viewport-fit=cover` and `theme-color` metadata, iOS safe-area padding (`env(safe-area-inset-*)`), 44px+ mobile tap targets across `≤720px` / `≤420px` / `≤700px` height breakpoints, `touch-action: manipulation`, `overflow-wrap: anywhere`, subtle scrollbars, plain-language mic-permission/browser-support/offline error toasts, and `pagehide` cleanup for mic, audio, thumbnails, and timers.
- **Lightweight Runtime:** Node `22.x` Vercel serverless functions with **zero external npm dependencies**.

---

## How Multi-User Family Telegram Alerts Work (Demo Setup & Production Roadmap)

### Current Shipped Setup (Hackathon Build)
Inside the **Trusted Family Contact** modal (`#familyModal`), users can optionally link their own family member's Telegram account **without needing GitHub or Vercel**:

1. Tap **Open Telegram Bot & Verify** — the app calls `GET /api/verify-telegram` to resolve the live bot link (`@camlens_ai_bot`, fetched dynamically via Telegram `getMe`) with a one-time `?start=cc_...` code.
2. Tap **Start** inside Telegram — the page polls `POST /api/verify-telegram` (`action: "check"`), sends a confirmation message in Telegram, auto-fills the numeric **`#familyChatIdInput`** field, marks it **Verified ✓**, and stores it locally in `localStorage`.
3. Alternatively, paste a numeric Telegram Chat ID directly and click **Send Test Ping** (`action: "test"`).
4. During live or demo calls, `public/main.js` sends optional `family_chat_id`, `family_language_code`, and `family_alerts_enabled` to `POST /api/analyze-chunk`. Leaving `family_chat_id` blank routes alerts cleanly to the pre-configured demo family chat on Vercel (`TELEGRAM_CHAT_ID`) so judges can test instant alerts with zero setup.

> **Note:** Telegram bots cannot message raw phone numbers — a recipient must tap **Start** in the bot once so Telegram provides a numeric `chat_id`. If a webhook is active on the bot, `getUpdates` polling may be blocked, in which case pasting the numeric Chat ID and clicking **Send Test Ping** still works directly.

### Production Roadmap
For a public multi-user release:
- Remove the developer fallback `TELEGRAM_CHAT_ID` env var completely.
- Back one-tap `?start=` Telegram deep-link pairing with a dedicated webhook endpoint and persistent database (associating verified family chat IDs per user/device with explicit revoke/delete controls).
- Optionally add SMS / WhatsApp Business API delivery for families who prefer alerts on a verified mobile number instead of Telegram.

---

## Project Structure

```text
cautious-call/
├── README.md              # Final submission documentation
├── .env.example           # Environment variable template (no real secrets)
├── .gitignore             # Ignores .env, node_modules/, .vercel/
├── package.json           # Node 22.x engine config (zero external dependencies)
├── vercel.json            # Unified Vercel config (outputDirectory: public)
├── public/                # Static frontend (HTML / CSS / vanilla JS)
│   ├── index.html         # 4-view UI, 11-language selectors, Family & Demo modals
│   ├── styles.css         # Dark glassmorphic UI, alert states, mobile polish
│   └── main.js            # Routing, MediaRecorder, i18n, risk UI, audio, verifier, scanner
└── api/                   # Vercel Serverless Functions (_*.js ignored as routes)
    ├── analyze-chunk.js   # POST /api/analyze-chunk (Saaras -> Prism -> Bulbul + Telegram)
    ├── generate-report.js # POST /api/generate-report (Sarvam 105B + Mayura 1930 brief)
    ├── scan-notice.js     # POST /api/scan-notice (Document AI -> 105B -> Mayura, 3 MB cap)
    ├── verify-telegram.js # GET/POST /api/verify-telegram (deep-link & test-ping verifier)
    ├── _warnings.js       # 10 Indian languages (+ en-IN fallback) scripts & speaker map
    ├── _alerts.js         # Mayura translation helper & Telegram Bot message sender
    ├── _test_saaras.js    # Local Saaras smoke test
    ├── _test_day2.js      # Local Prism + Bulbul smoke test
    ├── _test_day3.js      # Local Mayura + Telegram + 105B smoke test
    └── _test_day4.js      # Local Document AI notice scanner smoke test
```

---

## API Endpoints Reference

- **`POST /api/analyze-chunk`** (`api/analyze-chunk.js`)
  - **Key Request Fields:** `audio_base64`, `mime_type`, `language_code`, `cooldown_active`, optional `text_override`, `family_chat_id`, `family_language_code`, `family_alerts_enabled`.
  - **Response Fields:** `transcript`, `english_transcript`, `risk_score`, `risk_level` (`SAFE` / `WARNING` / `HIGH`), `cues`, `warning_audio_base64`, `family_alert_sent`, `report_1930`.
- **`POST /api/generate-report`** (`api/generate-report.js`)
  - **Key Request Fields:** `transcript`, `english_transcript`, `cues`, `risk_score`, `language_code`, `caller_number`, `caller_claim`.
  - **Response Fields:** `helpline` (`"1930"`), `portal`, `incident_category`, `report_text_en`, `summary_local`, `language_code`, `generated_at_ist`.
- **`POST /api/scan-notice`** (`api/scan-notice.js`)
  - **Key Request Fields:** `file_base64`, `filename`, `mime_type` (`application/pdf`, `image/png`, `image/jpeg`, `image/jpg`), `language_code` (3 MB max decoded limit).
  - **Response Fields:** `job_id`, `extracted_text`, `risk_score`, `risk_level`, `document_type`, `red_flags`, `verdict_en`, `verdict_local`, `recommended_action`, `language_code`.
- **`GET / POST /api/verify-telegram`** (`api/verify-telegram.js`)
  - **`GET`:** Returns `{ ok, bot_username, bot_name, bot_url }` from Telegram `getMe`.
  - **`POST`:** Accepts `{ action: "check", code, contact_name }` to verify `/start <code>` pairing via `getUpdates`, or `{ action: "test", chat_id, contact_name }` to send a test confirmation ping.

---

## Local Setup & Environment Variables

1. **Runtime:** **Node `22.x`**. Because `package.json` has **zero external npm dependencies**, no `npm install` step is required.
2. **Configure environment variables:** Copy `.env.example` to `.env` locally (and add the same keys in **Vercel → Settings → Environment Variables** for Production and Preview):
   - `SARVAM_API_KEY` — Sarvam AI subscription key (powers Saaras, Prism, Bulbul, Mayura, Sarvam 105B, and Document AI)
   - `TELEGRAM_BOT_TOKEN` — Bot token for `@camlens_ai_bot` (kept strictly server-side)
   - `TELEGRAM_CHAT_ID` — Default fallback demo family Telegram chat ID
3. **Run local smoke tests:**
   ```bash
   node api/_test_saaras.js
   node --env-file=.env api/_test_day2.js
   node --env-file=.env api/_test_day3.js
   node --env-file=.env api/_test_day4.js
   ```
4. **Deploy:** Connect to Vercel (`vercel.json` serves `public/` and routes `api/*.js` to `/api/*`, ignoring `_*.js` helpers/tests automatically), set the 3 env vars above, and redeploy.

---

## Privacy & Safety Disclaimer

Live Scam-Call Shield is an **AI-assisted warning and drafting prototype** — it is **not** legal advice, financial advice, or an official law-enforcement tool. The app never asks for or stores bank logins, Aadhaar numbers, OTPs, or UPI PINs, and only listens on demand after tapping **Activate Call Shield**. Always verify urgent legal, police, or banking claims directly through official channels — call **`1930`** or report at **https://cybercrime.gov.in**.

---

## Team

- **Team Error 404**
  - **Shubham Ingole** — Backend, Sarvam AI pipeline & Telegram integration
  - **Spandhan Kothalkar** — Frontend UI, 10-language UX & mobile polish
