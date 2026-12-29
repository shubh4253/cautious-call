const TELEGRAM_API_BASE = 'https://api.telegram.org';

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function isValidChatId(value) {
  const str = String(value || '').trim();
  return /^-?\d{5,20}$/.test(str);
}

async function callTelegram(token, method, payload = null) {
  const url = `${TELEGRAM_API_BASE}/bot${token}/${method}`;
  const options = payload
    ? {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(6000),
      }
    : {
        method: 'GET',
        signal: AbortSignal.timeout(6000),
      };

  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok && data.ok === true, status: res.status, data };
}

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return res.status(500).json({
      ok: false,
      error: 'TELEGRAM_BOT_TOKEN is not configured on the server.',
    });
  }

  if (req.method === 'GET') {
    try {
      const me = await callTelegram(token, 'getMe');
      if (!me.ok || !me.data?.result?.username) {
        return res.status(502).json({
          ok: false,
          error: me.data?.description || 'Could not fetch Telegram bot info.',
        });
      }
      const username = me.data.result.username;
      return res.status(200).json({
        ok: true,
        bot_username: username,
        bot_name: me.data.result.first_name || 'ScamLens',
        bot_url: `https://t.me/${username}`,
      });
    } catch (err) {
      return res.status(502).json({
        ok: false,
        error: err.message || 'Unable to reach Telegram API.',
      });
    }
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed. Use GET or POST.' });
  }

  const { action = 'check', code = '', chat_id = '', contact_name = '' } = req.body || {};
  const label = String(contact_name || '').trim().slice(0, 40);

  if (action === 'test' || (chat_id && !code)) {
    const targetId = String(chat_id || process.env.TELEGRAM_CHAT_ID || '').trim();
    if (!isValidChatId(targetId)) {
      return res.status(400).json({
        ok: false,
        verified: false,
        error: 'Please enter a valid numeric Telegram Chat ID (or use Open Telegram Bot to link automatically).',
      });
    }

    try {
      const testText =
        `✅ Live Scam-Call Shield Connected${label ? ` (${label})` : ''}!\n` +
        `High-risk scam call alerts will be delivered here automatically.`;
      const sent = await callTelegram(token, 'sendMessage', {
        chat_id: targetId,
        text: testText,
      });
      if (!sent.ok) {
        return res.status(400).json({
          ok: false,
          verified: false,
          error:
            sent.data?.description ||
            'Could not send message. Make sure this user opened the bot in Telegram and tapped Start first.',
        });
      }
      return res.status(200).json({
        ok: true,
        verified: true,
        chat_id: targetId,
        message: 'Test alert sent to Telegram!',
      });
    } catch (err) {
      return res.status(502).json({
        ok: false,
        verified: false,
        error: err.message || 'Failed to send Telegram test alert.',
      });
    }
  }

  const cleanCode = String(code || '').trim();
  if (!cleanCode || cleanCode.length < 4 || cleanCode.length > 48) {
    return res.status(400).json({
      ok: false,
      verified: false,
      error: 'A valid verification code is required.',
    });
  }

  try {
    const updates = await callTelegram(token, 'getUpdates', {
      limit: 50,
      allowed_updates: ['message'],
    });
    if (!updates.ok) {
      return res.status(502).json({
        ok: false,
        verified: false,
        error: updates.data?.description || 'Failed to check Telegram bot updates.',
      });
    }

    const list = Array.isArray(updates.data?.result) ? updates.data.result : [];
    const matched = [...list].reverse().find((item) => {
      const text = String(item?.message?.text || '').trim();
      return text.includes(cleanCode);
    });

    if (!matched || !matched.message?.chat?.id) {
      return res.status(200).json({
        ok: true,
        verified: false,
        pending: true,
      });
    }

    const matchedChatId = String(matched.message.chat.id);
    const firstName = String(matched.message.from?.first_name || '').trim();
    const username = String(matched.message.from?.username || '').trim();

    await callTelegram(token, 'sendMessage', {
      chat_id: matchedChatId,
      text:
        `✅ Verified${firstName ? `, ${firstName}` : ''}! Live Scam-Call Shield is now linked to this chat${label ? ` for ${label}` : ''}.\n` +
        `If a HIGH-risk scam call is detected, an alert will arrive here immediately.`,
    }).catch(() => {});

    return res.status(200).json({
      ok: true,
      verified: true,
      chat_id: matchedChatId,
      first_name: firstName,
      username,
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      verified: false,
      error: err.message || 'Unable to verify with Telegram right now.',
    });
  }
}
