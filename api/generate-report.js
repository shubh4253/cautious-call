import { translateWithMayura } from './_alerts.js';

const SARVAM_CHAT_URL = 'https://api.sarvam.ai/v2/chat/completions';

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'SARVAM_API_KEY is not configured.' });
  }

  const {
    transcript = '',
    english_transcript = '',
    cues = [],
    risk_score = 0,
    language_code = 'hi-IN',
    caller_number = 'Unknown',
    caller_claim = 'Unknown',
  } = req.body || {};

  const sourceText = (english_transcript || transcript || '').trim();
  if (!sourceText) {
    return res.status(400).json({ error: 'english_transcript or transcript is required.' });
  }

  try {
    const systemPrompt =
      'You are an assistant helping Indian citizens draft concise, ready-to-file incident reports for the India Cybercrime Helpline 1930 and NCRP (cybercrime.gov.in). Output plain, structured text with these exact sections: Incident Category, Suspected Modus Operandi, Key Evidence Quotes, Financial/Data Requested, and Immediate Action Checklist (call 1930, block bank/UPI, preserve call log).';

    const userPrompt =
      `Draft a 1930/NCRP incident report from this call:\n` +
      `- Risk Score: ${risk_score}/100\n` +
      `- Detected Cues: ${Array.isArray(cues) && cues.length ? cues.join(', ') : 'None'}\n` +
      `- Caller Number: ${caller_number}\n` +
      `- Caller Claim: ${caller_claim}\n` +
      `- Transcript: "${sourceText}"`;

    const llmRes = await fetch(SARVAM_CHAT_URL, {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'sarvam-105b',
        reasoning_effort: 'none',
        temperature: 0.4,
        max_tokens: 700,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    const data = await llmRes.json().catch(() => ({}));
    if (!llmRes.ok) {
      return res.status(llmRes.status).json({
        error: data.message || data.error || 'Sarvam 105B report generation failed.',
        details: data,
      });
    }

    const report_text_en = data.choices?.[0]?.message?.content?.trim() || '';
    const incident_category =
      (Array.isArray(cues) && cues[0]) || 'Suspected Financial / Impersonation Fraud';

    const shortEnglishSummary = `This call shows signs of ${incident_category}. Do not share your OTP, UPI PIN, or bank details. Hang up immediately and report to 1930 or cybercrime.gov.in.`;
    const summary_local = await translateWithMayura(shortEnglishSummary, language_code);

    const generated_at_ist = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    return res.status(200).json({
      helpline: '1930',
      portal: 'https://cybercrime.gov.in',
      incident_category,
      report_text_en,
      summary_local,
      language_code,
      generated_at_ist,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error while generating 1930 report.',
      details: err.message,
    });
  }
}
