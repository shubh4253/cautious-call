import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { translateWithMayura } from './_alerts.js';
import analyzeHandler from './analyze-chunk.js';
import reportHandler from './generate-report.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, '..', '.env');

if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

async function callHandler(handler, body) {
  let statusCode = 200;
  let payload = null;
  const req = { method: 'POST', body };
  const res = {
    setHeader() {},
    status(code) {
      statusCode = code;
      return this;
    },
    json(data) {
      payload = data;
      return this;
    },
    end() {
      return this;
    },
  };
  await handler(req, res);
  return { statusCode, payload };
}

console.log('=== Test 1: Mayura Translation ===');
const alertText = 'Scam call alert! Do not share your OTP or UPI PIN.';
const hiText = await translateWithMayura(alertText, 'hi-IN');
const mrText = await translateWithMayura(alertText, 'mr-IN');
console.log('hi-IN:', hiText);
console.log('mr-IN:', mrText);

console.log('\n=== Test 2: Analyze Chunk High Risk ===');
const scamTranscript =
  'I am calling from RBI cyber cell. Your bank KYC is blocked and an arrest warrant is issued. Share your OTP and UPI PIN right now.';
const chunkRes = await callHandler(analyzeHandler, {
  text_override: scamTranscript,
  language_code: 'hi-IN',
  cooldown_active: false,
});
console.log('Status:', chunkRes.statusCode);
console.log('risk_level:', chunkRes.payload?.risk_level);
console.log('family_alert_sent:', chunkRes.payload?.family_alert_sent);
console.log('report_1930:', JSON.stringify(chunkRes.payload?.report_1930, null, 2));

console.log('\n=== Test 3: 1930 Report via Sarvam 105B ===');
const reportRes = await callHandler(reportHandler, {
  transcript: scamTranscript,
  english_transcript: scamTranscript,
  cues: ['Authority Impersonation', 'Urgency / Threat', 'OTP / UPI PIN Demand'],
  risk_score: 95,
  language_code: 'mr-IN',
  caller_number: '+91-9876543210',
  caller_claim: 'RBI Cyber Cell Officer',
});
console.log('Status:', reportRes.statusCode);
console.log('report_text_en:\n', reportRes.payload?.report_text_en);
console.log('\nsummary_local (mr-IN):\n', reportRes.payload?.summary_local);
