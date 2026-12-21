// Sends a message to Deva through /api/inquiry (emails him).
// Resolves 'sent', or 'unavailable' when email is not set up yet, so callers can fall back.
const API = import.meta.env.VITE_API_BASE || '';

export async function sendInquiry(data) {
  try {
    const r = await fetch(`${API}/api/inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, source: data.source || window.location.href }),
    });
    if (r.ok) return 'sent';
    if (r.status === 400) throw new Error('invalid');
    return 'unavailable';
  } catch (e) {
    if (e.message === 'invalid') throw e;
    return 'unavailable';
  }
}
