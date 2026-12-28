import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import handler from './scan-notice.js';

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

function buildMinimalPdfBuffer(text) {
  const safeText = text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const streamContent = `BT\n/F1 12 Tf\n50 750 Td\n(${safeText}) Tj\nET`;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}

const scamNoticeText =
  'RESERVE BANK OF INDIA & CBI CYBER CELL - DIGITAL ARREST WARRANT. Your Aadhaar and bank account are frozen for money laundering. Transfer Rs 50,000 verification deposit via UPI within 2 hours or face immediate arrest. Share OTP immediately.';

const pdfBuffer = buildMinimalPdfBuffer(scamNoticeText);

let statusCode = 200;
let responsePayload = null;

const mockReq = {
  method: 'POST',
  body: {
    file_base64: pdfBuffer.toString('base64'),
    filename: 'fake-digital-arrest.pdf',
    mime_type: 'application/pdf',
    language_code: 'mr-IN',
  },
};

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

console.log(`Status: ${statusCode}`);
if (statusCode === 200 && responsePayload) {
  console.log('job_id:', responsePayload.job_id);
  console.log('extracted_text snippet:', String(responsePayload.extracted_text || '').slice(0, 180));
  console.log('risk_score:', responsePayload.risk_score);
  console.log('risk_level:', responsePayload.risk_level);
  console.log('red_flags:', responsePayload.red_flags);
  console.log('verdict_en:', responsePayload.verdict_en);
  console.log('verdict_local (mr-IN):', responsePayload.verdict_local);
} else {
  console.log('Response:', JSON.stringify(responsePayload, null, 2));
}
