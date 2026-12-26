const SARVAM_STT_URL = 'https://api.sarvam.ai/speech-to-text';
const MAX_REQUESTS_PER_HOUR = 15;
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
      error: 'Rate limit exceeded. Maximum 15 requests per hour allowed.',
    });
  }

  const rawKey = process.env.SARVAM_API_KEY;
  const apiKey = typeof rawKey === 'string' ? rawKey.trim().replace(/^['"]|['"]$/g, '') : '';
  if (!apiKey) {
    return res.status(500).json({ error: 'SARVAM_API_KEY is not configured.' });
  }

  const {
    audio_base64,
    demo_script_text,
    mime_type = 'audio/webm',
    language_code = 'hi-IN',
  } = req.body || {};

  if (typeof demo_script_text === 'string' && demo_script_text.trim()) {
    const transcript = demo_script_text.trim();
    return res.status(200).json({
      transcript,
      english_translation: transcript,
      risk_score: 0,
      risk_level: 'SAFE',
      cues: [],
      warning_text: null,
      warning_audio_base64: null,
      incident_report_1930: null,
      family_alert_sent: false,
    });
  }

  if (!audio_base64 || typeof audio_base64 !== 'string' || !audio_base64.trim()) {
    return res.status(400).json({ error: 'audio_base64 is required and must be a non-empty string.' });
  }

  try {
    const cleanBase64 = audio_base64.replace(/^data:[^;]+;base64,/, '');
    const audioBuffer = Buffer.from(cleanBase64, 'base64');

    if (audioBuffer.length === 0) {
      return res.status(400).json({ error: 'Decoded audio buffer is empty.' });
    }

    const cleanMimeType = (typeof mime_type === 'string' ? mime_type : 'audio/webm')
      .split(';')[0]
      .trim()
      .toLowerCase() || 'audio/webm';
    const ext = getExtensionFromMime(cleanMimeType);
    const formData = new FormData();
    const audioBlob = new Blob([audioBuffer], { type: cleanMimeType });
    formData.append('file', audioBlob, `chunk.${ext}`);
    formData.append('model', 'saaras:v4');
    formData.append('mode', 'translate');
    if (language_code) {
      formData.append('language_code', language_code);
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
      return res.status(sarvamRes.status).json({
        error: data.message || data.error || 'Sarvam Saaras API request failed.',
        details: data,
      });
    }

    const transcript = data.transcript || '';

    return res.status(200).json({
      transcript,
      english_translation: transcript,
      risk_score: 0,
      risk_level: 'SAFE',
      cues: [],
      warning_text: null,
      warning_audio_base64: null,
      incident_report_1930: null,
      family_alert_sent: false,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error while analyzing audio chunk.',
      details: err.message,
    });
  }
}
