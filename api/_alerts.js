const SARVAM_TRANSLATE_URL = 'https://api.sarvam.ai/translate';

export async function translateWithMayura(text, targetLanguageCode) {
  if (!text || !targetLanguageCode || targetLanguageCode === 'en-IN') {
    return text;
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return text;
  }

  try {
    const res = await fetch(SARVAM_TRANSLATE_URL, {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        input: String(text).slice(0, 950),
        source_language_code: 'en-IN',
        target_language_code: targetLanguageCode,
        model: 'mayura:v1',
        mode: 'modern-colloquial',
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error('Mayura translate failed:', res.status, data);
      return text;
    }

    return data.translated_text || text;
  } catch (err) {
    console.error('Mayura translate error:', err);
    return text;
  }
}

export async function sendFamilyTelegramAlert({
  riskScore,
  cues = [],
  englishTranscript = '',
  languageCode = 'en-IN',
  familyChatId,
}) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = familyChatId || process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return false;
  }

  const cuesText = cues.length > 0 ? cues.join(', ') : 'Suspicious social engineering';
  const snippet = String(englishTranscript || '').trim().slice(0, 220);

  const baseMessage =
    `🚨 Scam-Call Shield Alert (Risk: ${riskScore}/100)\n` +
    `Detected Cues: ${cuesText}\n` +
    `Caller said: "${snippet}"\n` +
    `Please call your family member immediately and ask them to hang up without sharing any OTP or UPI PIN.`;

  let finalMessage = baseMessage;
  if (languageCode && languageCode !== 'en-IN') {
    const regional = await translateWithMayura(
      `Scam call alert! Risk ${riskScore}/100. Please call your family member immediately and tell them not to share any OTP or UPI PIN.`,
      languageCode
    );
    if (regional && regional !== baseMessage) {
      finalMessage += `\n\n(${languageCode}): ${regional}`;
    }
  }

  try {
    const telegramRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: finalMessage,
      }),
      signal: AbortSignal.timeout(4000),
    });

    if (!telegramRes.ok) {
      const errData = await telegramRes.json().catch(() => ({}));
      console.error('Telegram sendMessage failed:', telegramRes.status, errData);
      return false;
    }

    return true;
  } catch (err) {
    console.error('Telegram sendMessage error:', err);
    return false;
  }
}
