// Emails Deva when someone sends a message from the site,
// including "Talk to Deva about this home" from the home search.
//
// Uses Resend (resend.com). Set in Vercel > Settings > Environment Variables:
//   RESEND_API_KEY   your Resend API key (required)
//   INQUIRY_TO       where leads go, defaults to Deva's Coldwell Banker email
//   INQUIRY_FROM     a sender on a domain you verified in Resend,
//                    for example "Deva Kane Website <leads@buyandsellsantacruz.com>"
// Without RESEND_API_KEY this returns 501 and the site falls back to the visitor's email app.

const TO = process.env.INQUIRY_TO || 'deva.kane@cbrealty.com';
const FROM = process.env.INQUIRY_FROM || 'Deva Kane Website <onboarding@resend.dev>';

const clean = (v, max = 2000) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString() || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'POST only' });
  }
  let b;
  try { b = await readBody(req); } catch { return res.status(400).json({ error: 'Bad request' }); }

  // Bots fill every field, people never see this one.
  if (clean(b.company)) return res.status(200).json({ ok: true });

  const f = {
    name: clean(b.name, 120),
    email: clean(b.email, 200),
    phone: clean(b.phone, 40),
    interest: clean(b.interest, 40),
    timeframe: clean(b.timeframe, 60),
    property: clean(b.property, 400),
    search: clean(b.search, 200),
    message: clean(b.message, 4000),
    source: clean(b.source, 200),
  };
  if (f.name.length < 2 || !/^\S+@\S+\.\S{2,}$/.test(f.email)) {
    return res.status(400).json({ error: 'Name and a valid email are required' });
  }
  if (!process.env.RESEND_API_KEY) return res.status(501).json({ error: 'Email is not set up yet' });

  const subject = f.property
    ? `Home inquiry: ${f.property.slice(0, 80)} (${f.name})`
    : `Website inquiry from ${f.name}`;
  const rows = [
    ['Property', f.property],
    ['Their search', f.search],
    ['Name', f.name],
    ['Email', f.email],
    ['Phone', f.phone],
    ['Interested in', f.interest],
    ['Timeframe', f.timeframe],
    ['Sent from', f.source],
  ].filter(([, v]) => v);

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${f.message}`;
  const html = `
    <div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;color:#0d1517;max-width:560px">
      <h2 style="font-weight:600;margin:0 0 16px">${esc(f.property ? 'Someone wants to talk about a home' : 'New message from your website')}</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#5b6463;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;font-weight:600">${k === 'Property' && /^https?:\/\//.test(v) ? `<a href="${esc(v)}">${esc(v)}</a>` : esc(v)}</td></tr>`).join('')}
      </table>
      ${f.message ? `<p style="white-space:pre-wrap;border-left:3px solid #9a4421;padding:4px 0 4px 12px;margin:18px 0 0">${esc(f.message)}</p>` : ''}
      <p style="color:#5b6463;font-size:13px;margin-top:24px">Reply to this email to answer ${esc(f.name)} directly.</p>
    </div>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: TO.split(',').map((s) => s.trim()), reply_to: f.email, subject, text, html }),
    });
    if (!r.ok) return res.status(502).json({ error: 'Email service error' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Email service unreachable' });
  }
}
