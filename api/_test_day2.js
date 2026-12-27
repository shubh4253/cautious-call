import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import handler from './analyze-chunk.js';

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

async function runCase(label, body) {
  let statusCode = 200;
  let responsePayload = null;

  const mockReq = { method: 'POST', body };
  const mockRes = {
    setHeader() {},
    status(code) {
      statusCode = code;
      return this;
    },
    json(payload) {
      responsePayload = payload;
      return this;
    },
    end() {
      return this;
    },
  };

  await handler(mockReq, mockRes);

  const sanitized = { ...responsePayload };
  if (typeof sanitized.warning_audio_base64 === 'string') {
    sanitized.warning_audio_base64 = `<base64 length=${sanitized.warning_audio_base64.length}>`;
  }

  console.log(`\n=== ${label} (Status: ${statusCode}) ===`);
  console.log(JSON.stringify(sanitized, null, 2));
}

await runCase('Test A (Safe)', {
  text_override: 'Hello beta, did you have lunch today? Call me when you reach home.',
  language_code: 'hi-IN',
  cooldown_active: false,
});

const scamText =
  'I am calling from RBI cyber cell. Your bank KYC is blocked and an arrest warrant is issued. Share your OTP and UPI PIN right now to stop arrest.';

await runCase('Test B (Scam)', {
  text_override: scamText,
  language_code: 'hi-IN',
  cooldown_active: false,
});

await runCase('Test C (Cooldown)', {
  text_override: scamText,
  language_code: 'hi-IN',
  cooldown_active: true,
});
