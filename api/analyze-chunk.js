const SARVAM_STT_URL = 'https://api.sarvam.ai/speech-to-text';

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

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'SARVAM_API_KEY is not configured.' });
  }

  const {
    audio_base64,
    mime_type = 'audio/webm',
    language_code = 'hi-IN',
  } = req.body || {};

  if (!audio_base64 || typeof audio_base64 !== 'string' || !audio_base64.trim()) {
    return res.status(400).json({ error: 'audio_base64 is required and must be a non-empty string.' });
  }

  try {
    const cleanBase64 = audio_base64.replace(/^data:[^;]+;base64,/, '');
    const audioBuffer = Buffer.from(cleanBase64, 'base64');

    if (audioBuffer.length === 0) {
      return res.status(400).json({ error: 'Decoded audio buffer is empty.' });
    }

    const ext = getExtensionFromMime(mime_type);
    const formData = new FormData();
    const audioBlob = new Blob([audioBuffer], { type: mime_type });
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
      english_transcript: transcript,
      risk_score: 0,
      risk_level: 'SAFE',
      cues: [],
      warning_audio_base64: null,
      family_alert_sent: false,
      report_1930: null,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Internal server error while analyzing audio chunk.',
      details: err.message,
    });
  }
}
