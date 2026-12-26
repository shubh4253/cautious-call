# Live Scam-Call Shield

An active, vernacular voice-protection web app powered by **Sarvam AI** that listens during suspicious phone calls, detects social-engineering manipulation in real time, and speaks up calmly in the user's mother tongue before they share an OTP or enter their UPI PIN.

## Architecture

- **Frontend (`public/`):** Single-viewport 4-view web app (`Shield`, `Verify Notice`, `How It Works`, `Help`) built with plain HTML, CSS, and vanilla JavaScript.
- **Backend (`api/`):** Unified Vercel Serverless Functions calling Sarvam AI APIs (`Saaras`, `Sarvam Prism`, `Bulbul`, `Mayura`, `Sarvam 105B`, `Document AI`) and Telegram Bot webhooks.

## Local Setup

1. Clone the repository and switch to your working branch.
2. Copy `.env.example` to `.env` and add your API keys:
   ```bash
   cp .env.example .env
   ```
   Set `SARVAM_API_KEY` (and `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` for family alerts).
3. Test the Saaras Speech-to-Text endpoint locally:
   ```bash
   node api/_test_saaras.js
   ```
4. Deploy or preview on Vercel:
   ```bash
   vercel
   ```
