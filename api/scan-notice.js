import { translateWithMayura } from './_alerts.js';

const DOC_AI_PARSE_URL = 'https://api.sarvam.ai/doc-ai/v1/job/parse';
const DOC_AI_JOB_BASE = 'https://api.sarvam.ai/doc-ai/v1/job';
const SARVAM_CHAT_URL = 'https://api.sarvam.ai/v2/chat/completions';

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/jpg',
]);

const MAX_FILE_BYTES = 4 * 1024 * 1024;
const POLL_INTERVAL_MS = 1200;
const POLL_TIMEOUT_MS = 25000;

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractTextFromResults(resultsData) {
  const docs = Array.isArray(resultsData?.documents) ? resultsData.documents : [];
  const chunks = [];

  for (const doc of docs) {
    const pages = Array.isArray(doc?.pages) ? doc.pages : [];
    for (const page of pages) {
      const blocks = Array.isArray(page?.blocks)
        ? [...page.blocks]
        : Array.isArray(page?.content)
          ? [...page.content]
          : [];

      blocks.sort((a, b) => (a?.reading_order ?? 0) - (b?.reading_order ?? 0));

      for (const block of blocks) {
        const text = typeof block?.text === 'string' ? block.text.trim() : '';
        if (text) chunks.push(text);
      }

      if (blocks.length === 0 && typeof page?.text === 'string' && page.text.trim()) {
        chunks.push(page.text.trim());
      }
    }
  }

  return chunks.join('\n').trim();
}

async function runDocumentAi({ fileBuffer, filename, mimeType, languageCode, apiKey }) {
  const formData = new FormData();
  const fileBlob = new Blob([fileBuffer], { type: mimeType });
  formData.append('file', fileBlob, filename || 'notice.pdf');
  formData.append('language', languageCode || 'en-IN');
  formData.append('output_format', 'md');
  formData.append('content_type', 'mixed');

  const parseRes = await fetch(DOC_AI_PARSE_URL, {
    method: 'POST',
    headers: {
      'api-subscription-key': apiKey,
    },
    body: formData,
  });

  const parseData = await parseRes.json().catch(() => ({}));
  if (!parseRes.ok || !parseData.job_id) {
    const err = new Error(parseData.message || parseData.error || 'Document AI job submission failed.');
    err.status = parseRes.status >= 400 ? parseRes.status : 502;
    err.details = parseData;
    throw err;
  }

  const jobId = parseData.job_id;
  const deadline = Date.now() + POLL_TIMEOUT_MS;
  let finalStatus = parseData.status || 'pending';

  while (Date.now() < deadline) {
    await sleep(POLL_INTERVAL_MS);

    const statusRes = await fetch(`${DOC_AI_JOB_BASE}/${jobId}/status`, {
      method: 'GET',
      headers: {
        'api-subscription-key': apiKey,
      },
    });

    const statusData = await statusRes.json().catch(() => ({}));
    if (!statusRes.ok) {
      const err = new Error(statusData.message || 'Failed to poll Document AI job status.');
      err.status = 502;
      err.details = statusData;
      throw err;
    }

    finalStatus = statusData.status;
    if (finalStatus === 'completed' || finalStatus === 'partially_completed') {
      break;
    }
    if (finalStatus === 'failed' || finalStatus === 'rejected') {
      const err = new Error(`Document AI job ${finalStatus}.`);
      err.status = 422;
      err.details = statusData;
      throw err;
    }
  }

  if (finalStatus !== 'completed' && finalStatus !== 'partially_completed') {
    const err = new Error('Document AI job timed out before completion.');
    err.status = 502;
    throw err;
  }

  const resultsRes = await fetch(`${DOC_AI_JOB_BASE}/${jobId}/results`, {
    method: 'GET',
    headers: {
      'api-subscription-key': apiKey,
    },
  });

  const resultsData = await resultsRes.json().catch(() => ({}));
  if (!resultsRes.ok) {
    const err = new Error(resultsData.message || 'Failed to fetch Document AI results.');
    err.status = 502;
    err.details = resultsData;
    throw err;
  }

  const extractedText = extractTextFromResults(resultsData);
  if (!extractedText) {
    const err = new Error('No readable text could be extracted from the uploaded notice.');
    err.status = 422;
    throw err;
  }

  return { job_id: jobId, extracted_text: extractedText };
}

async function analyzeNoticeWith105B({ extractedText, apiKey }) {
  const systemPrompt =
    'You are an Indian cybercrime document analyst. Analyze extracted text from suspicious WhatsApp notices, warrants, or KYC letters for scam patterns: fake RBI/CBI/ED/Police/TRAI/Court "Digital Arrest" warrants, fake KYC freeze notices, personal UPI/bank transfer demands, urgent arrest threats, and spoofed seals/helplines. Respond ONLY with a valid JSON object matching: { "risk_score": 0-100, "risk_level": "SAFE" | "WARNING" | "HIGH", "document_type": "...", "red_flags": ["..."], "verdict_en": "2-sentence plain verdict", "recommended_action": "1-sentence next step" }.';

  const llmRes = await fetch(SARVAM_CHAT_URL, {
    method: 'POST',
    headers: {
      'api-subscription-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'sarvam-105b',
      reasoning_effort: 'none',
      temperature: 0.2,
      max_tokens: 550,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Analyze this notice text:\n\n${extractedText.slice(0, 4000)}` },
      ],
    }),
  });

  const data = await llmRes.json().catch(() => ({}));
  if (!llmRes.ok) {
    const err = new Error(data.message || data.error || 'Sarvam 105B notice analysis failed.');
    err.status = llmRes.status >= 400 ? llmRes.status : 502;
    err.details = data;
    throw err;
  }

  const rawContent = data.choices?.[0]?.message?.content || '';
  const cleaned = rawContent
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    const risk_score = Math.max(0, Math.min(100, Number(parsed.risk_score ?? 50)));
    const risk_level = ['SAFE', 'WARNING', 'HIGH'].includes(parsed.risk_level)
      ? parsed.risk_level
      : risk_score >= 70
        ? 'HIGH'
        : risk_score >= 40
          ? 'WARNING'
          : 'SAFE';

    return {
      risk_score,
      risk_level,
      document_type: parsed.document_type || 'Suspicious Notice',
      red_flags: Array.isArray(parsed.red_flags) ? parsed.red_flags : [],
      verdict_en: parsed.verdict_en || 'This notice contains suspicious indicators. Verify independently before taking action.',
      recommended_action: parsed.recommended_action || 'Do not transfer money or share OTPs; report to 1930 if threatened.',
    };
  } catch {
    return {
      risk_score: 50,
      risk_level: 'WARNING',
      document_type: 'Unverified Notice',
      red_flags: ['Unable to parse structured analysis'],
      verdict_en: 'This document could not be fully verified automatically. Treat any urgent payment or arrest threat as suspicious.',
      recommended_action: 'Do not pay or share credentials; verify with your bank or call 1930.',
    };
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

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'SARVAM_API_KEY is not configured.' });
  }

  const {
    file_base64,
    filename = 'notice.pdf',
    mime_type = 'application/pdf',
    language_code = 'en-IN',
  } = req.body || {};

  if (!file_base64 || typeof file_base64 !== 'string' || !file_base64.trim()) {
    return res.status(400).json({ error: 'file_base64 is required.' });
  }

  const normalizedMime = String(mime_type).toLowerCase().trim();
  if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
    return res.status(400).json({
      error: 'Unsupported mime_type. Allowed: application/pdf, image/png, image/jpeg, image/jpg.',
    });
  }

  const cleanBase64 = file_base64.replace(/^data:[^;]+;base64,/, '');
  const fileBuffer = Buffer.from(cleanBase64, 'base64');

  if (fileBuffer.length === 0) {
    return res.status(400).json({ error: 'Decoded file buffer is empty.' });
  }

  if (fileBuffer.length > MAX_FILE_BYTES) {
    return res.status(413).json({ error: 'File exceeds 4 MB decoded size limit.' });
  }

  try {
    const { job_id, extracted_text } = await runDocumentAi({
      fileBuffer,
      filename,
      mimeType: normalizedMime,
      languageCode: language_code,
      apiKey,
    });

    const analysis = await analyzeNoticeWith105B({
      extractedText: extracted_text,
      apiKey,
    });

    const combinedEnglish = `${analysis.verdict_en} ${analysis.recommended_action}`.trim();
    const verdict_local = await translateWithMayura(combinedEnglish, language_code || 'en-IN');

    return res.status(200).json({
      job_id,
      extracted_text,
      risk_score: analysis.risk_score,
      risk_level: analysis.risk_level,
      document_type: analysis.document_type,
      red_flags: analysis.red_flags,
      verdict_en: analysis.verdict_en,
      verdict_local,
      recommended_action: analysis.recommended_action,
      language_code: language_code || 'en-IN',
    });
  } catch (err) {
    return res.status(err.status || 500).json({
      error: err.message || 'Internal server error while scanning notice.',
      details: err.details,
    });
  }
}
