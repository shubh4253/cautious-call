import { getWarningConfig } from './_warnings.js';

const SARVAM_STT_URL = 'https://api.sarvam.ai/speech-to-text';
const SARVAM_PRISM_URL = 'https://api.sarvam.ai/v2/systemone';
const SARVAM_TTS_URL = 'https://api.sarvam.ai/text-to-speech';
const MAX_REQUESTS_PER_HOUR = 256;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const rateLimitStore = new Map();

function getClientIp(req) {
  const fwd = req.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(req, res) {
  const ip = getClientIp(req);
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateLimitStore.get(ip) || []).filter((ts) => ts > cutoff);

  if (recent.length >= MAX_REQUESTS_PER_HOUR) {
    const retryAfterSec = Math.max(1, Math.ceil((recent[0] + RATE_LIMIT_WINDOW_MS - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSec));
    res.setHeader('X-RateLimit-Limit', String(MAX_REQUESTS_PER_HOUR));
    res.setHeader('X-RateLimit-Remaining', '0');
    return false;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  res.setHeader('X-RateLimit-Limit', String(MAX_REQUESTS_PER_HOUR));
  res.setHeader('X-RateLimit-Remaining', String(MAX_REQUESTS_PER_HOUR - recent.length));
  return true;
}

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function getExtensionFromMime(mimeType) {
  if (!mimeType) return 'webm';
  if (mimeType.includes('wav')) return 'wav';
  if (mimeType.includes('mp3') || mimeType.includes('mpeg')) return 'mp3';
  if (mimeType.includes('ogg')) return 'ogg';
  if (mimeType.includes('mp4') || mimeType.includes('m4a')) return 'm4a';
  return 'webm';
}

function buildSafeResponse(transcript = '', englishTranscript = '') {
  return {
    transcript,
    english_transcript: englishTranscript,
    risk_score: 0,
    risk_level: 'SAFE',
    cues: [],
    warning_audio_base64: null,
    family_alert_sent: false,
    report_1930: null,
  };
}

async function transcribeWithSaaras({ audioBase64, mimeType, languageCode, apiKey }) {
  const cleanBase64 = audioBase64.replace(/^data:[^;]+;base64,/, '');
  const audioBuffer = Buffer.from(cleanBase64, 'base64');

  if (audioBuffer.length === 0) {
    const err = new Error('Decoded audio buffer is empty.');
    err.status = 400;
    throw err;
  }

  const ext = getExtensionFromMime(mimeType);
  const formData = new FormData();
  const audioBlob = new Blob([audioBuffer], { type: mimeType });
  formData.append('file', audioBlob, `chunk.${ext}`);
  formData.append('model', 'saaras:v4');
  formData.append('mode', 'translate');
  if (languageCode) {
    formData.append('language_code', languageCode);
  }

  const sarvamRes = await fetch(SARVAM_STT_URL, {
    method: 'POST',
    headers: {
      'api-subscription-key': apiKey,
    },
    body: formData,
  });

  const data = await sarvamRes.json().catch(() => ({}));
  if (!sarvamRes.ok) {
    const err = new Error(data.message || data.error || 'Sarvam Saaras API request failed.');
    err.status = sarvamRes.status;
    err.details = data;
    throw err;
  }

  return data.transcript || '';
}

async function scoreWithPrism({ text, apiKey }) {
  const prismRes = await fetch(SARVAM_PRISM_URL, {
    method: 'POST',
    headers: {
      'api-subscription-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'sarvam-prism',
      state: text,
      questions: {
        impersonation: {
          type: 'noul',
          instructions:
            'Is the speaker impersonating a bank, RBI, police, CBI, customs, TRAI, or government official?',
        },
        urgency_fear: {
          type: 'noul',
          instructions:
            'Is the speaker using fear, arrest threats, account-blocking threats, or extreme urgency?',
        },
        payment_coercion: {
          type: 'noul',
          instructions:
            'Is the speaker asking for an OTP, UPI PIN, bank details, screen sharing, or an urgent money transfer?',
        },
        overall_risk: {
          type: 'score',
          instructions: 'Rate how likely this phone call snippet is a financial or impersonation scam.',
          criteria: [
            'safe_normal_call',
            'mildly_suspicious',
            'likely_scam',
            'high_risk_active_scam',
          ],
        },
      },
    }),
  });

  const data = await prismRes.json().catch(() => ({}));
  if (!prismRes.ok) {
    const err = new Error(data.message || data.error || 'Sarvam Prism API request failed.');
    err.status = prismRes.status;
    err.details = data;
    throw err;
  }

  const answers = data.answers || {};
  const impersonation = Number(answers.impersonation?.noul ?? 0);
  const urgencyFear = Number(answers.urgency_fear?.noul ?? 0);
  const paymentCoercion = Number(answers.payment_coercion?.noul ?? 0);
  const overallScore = Number(answers.overall_risk?.score ?? 0);

  const cues = [];
  if (impersonation >= 0.55) cues.push('Authority Impersonation');
  if (urgencyFear >= 0.55) cues.push('Urgency / Threat');
  if (paymentCoercion >= 0.55) cues.push('OTP / UPI PIN Demand');

  const rawScore = Math.round((overallScore / 3) * 100);
  const risk_score = Math.max(0, Math.min(100, rawScore));

  let risk_level = 'SAFE';
  if (risk_score >= 70) {
    risk_level = 'HIGH';
  } else if (risk_score >= 40) {
    risk_level = 'WARNING';
  }

  return { risk_score, risk_level, cues };
}

async function generateWarningAudio({ languageCode, apiKey }) {
  const { text, speaker, language_code } = getWarningConfig(languageCode);

  try {
    const ttsRes = await fetch(SARVAM_TTS_URL, {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        language_code,
        model: 'bulbul:v3',
        speaker,
        pace: 0.95,
        output_audio_codec: 'mp3',
      }),
    });

    const data = await ttsRes.json().catch(() => ({}));
    if (!ttsRes.ok) {
      console.error('Sarvam Bulbul TTS failed:', ttsRes.status, data);
      return null;
    }

    return Array.isArray(data.audios) && data.audios[0] ? data.audios[0] : null;
  } catch (err) {
    console.error('Sarvam Bulbul TTS error:', err);
    return null;
  }
}

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  if (!checkRateLimit(req, res)) {
    return res.status(429).json({
      error: 'Too many requests. Please try again later.',
    });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'SARVAM_API_KEY is not configured.' });
  }

  const {
    audio_base64,
    mime_type = 'audio/webm',
    language_code = 'hi-IN',
    cooldown_active = false,
    text_override,
  } = req.body || {};

  const hasTextOverride = typeof text_override === 'string' && text_override.trim().length > 0;

  if (!hasTextOverride && (!audio_base64 || typeof audio_base64 !== 'string' || !audio_base64.trim())) {
    return res.status(400).json({ error: 'audio_base64 is required and must be a non-empty string.' });
  }

  try {
    const transcript = hasTextOverride
      ? text_override.trim()
      : await transcribeWithSaaras({
          audioBase64: audio_base64,
          mimeType: mime_type,
          languageCode: language_code,
          apiKey,
        });

    const english_transcript = transcript;

    if (!transcript || transcript.trim().length < 4) {
      return res.status(200).json(buildSafeResponse(transcript, english_transcript));
    }

    const { risk_score, risk_level, cues } = await scoreWithPrism({
      text: english_transcript,
      apiKey,
    });

    let warning_audio_base64 = null;
    if (risk_level === 'HIGH' && cooldown_active !== true) {
      warning_audio_base64 = await generateWarningAudio({
        languageCode: language_code,
        apiKey,
      });
    }

    return res.status(200).json({
      transcript,
      english_transcript,
      risk_score,
      risk_level,
      cues,
      warning_audio_base64,
      family_alert_sent: false,
      report_1930: null,
    });
  } catch (err) {
    return res.status(err.status || 500).json({
      error: err.message || 'Internal server error while analyzing audio chunk.',
      details: err.details,
    });
  }
}
