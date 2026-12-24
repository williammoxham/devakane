// Deva's writing desk: posts he writes on the site itself, stored in Supabase.
//
// Public pages read published posts with plain REST calls (tiny, no SDK).
// The private /journal/write page loads the Supabase SDK on demand for sign-in, saving and photos.
//
// Without VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY the desk runs in demo mode:
// posts and photos are kept in this browser only, so the panel can be tried before setup.

import DOMPurify from 'dompurify';
import { safeGet, safeSet } from './supabase.js';

const SB_URL = import.meta.env.VITE_SUPABASE_URL;
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const deskLive = Boolean(SB_URL && SB_KEY);
const BUCKET = 'journal';
const TABLE = 'journal_posts';
const DEMO_KEY = 'desk:posts';

export const TOPICS = ['Market update', 'Buying', 'Selling', 'Neighborhoods', 'Santa Cruz life', 'Surf'];

// ---------- shared helpers ----------
export const slugify = (s) =>
  String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'post';

const words = (html) => (html || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
export const readMinutes = (html) => Math.max(2, Math.round(words(html) / 220));

// Turn a stored row into the shape every page of the site already uses for a post.
export function toPost(r) {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    dek: r.dek || '',
    topic: r.topic || 'Santa Cruz life',
    image: r.cover_url || null,
    date: String(r.published_at || r.updated_at || r.created_at || new Date().toISOString()).slice(0, 10),
    minutes: r.minutes || readMinutes(r.body),
    author: r.author || null,
    body: r.body,
    status: r.status,
    source: 'desk',
  };
}

// Only the tags and attributes the post page knows how to show.
export function cleanEditorHtml(html) {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'h2', 'h3', 'strong', 'b', 'em', 'i', 'u', 'a', 'ul', 'ol', 'li', 'blockquote', 'figure', 'img', 'figcaption', 'div', 'hr'],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'data-video'],
  })
    .replace(/<figcaption>(\s|&nbsp;|<br>)*<\/figcaption>/g, '')
    .replace(/<p>(\s|&nbsp;|<br>)*<\/p>/g, '')
    .replace(/<div>(\s|&nbsp;|<br>)*<\/div>/g, '');
}

// ---------- public reads ----------
const rest = (path) => fetch(`${SB_URL}/rest/v1/${path}`, { headers: { apikey: SB_KEY } });

export async function listPublished() {
  if (!deskLive) return demoAll().filter((p) => p.status === 'published').map(toPost);
  try {
    const r = await rest(`${TABLE}?select=id,slug,title,dek,topic,cover_url,published_at,minutes,author,status&status=eq.published&order=published_at.desc`);
    if (!r.ok) return [];
    return (await r.json()).map(toPost);
  } catch {
    return [];
  }
}

export async function getPublished(slug) {
  if (!deskLive) {
    const p = demoAll().find((x) => x.slug === slug && x.status === 'published');
    return p ? toPost(p) : null;
  }
  try {
    const r = await rest(`${TABLE}?select=*&status=eq.published&slug=eq.${encodeURIComponent(slug)}&limit=1`);
    if (!r.ok) return null;
    const [row] = await r.json();
    return row ? toPost(row) : null;
  } catch {
    return null;
  }
}

// ---------- the private desk ----------
let client = null;
async function sb() {
  if (!client) {
    const { createClient } = await import('@supabase/supabase-js');
    client = createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' } });
  }
  return client;
}

export async function getSession() {
  if (!deskLive) return { user: { email: 'demo' }, demo: true };
  const { data } = await (await sb()).auth.getSession();
  return data.session;
}

export async function onAuthChange(cb) {
  if (!deskLive) return () => {};
  const { data } = (await sb()).auth.onAuthStateChange((_e, session) => cb(session));
  return () => data.subscription.unsubscribe();
}

// Signs in with email and password. The account is created by hand in
// Supabase > Authentication > Users, so nobody can sign themselves up.
export async function signInWithPassword(email, password) {
  const { error } = await (await sb()).auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut() {
  if (deskLive) await (await sb()).auth.signOut();
}

export async function listAll() {
  if (!deskLive) return demoAll().sort((a, b) => (b.updated_at || '').localeCompare(a.updated_at || ''));
  const { data, error } = await (await sb()).from(TABLE).select('*').order('updated_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getOne(id) {
  if (!deskLive) return demoAll().find((p) => p.id === id) || null;
  const { data, error } = await (await sb()).from(TABLE).select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

// Finds a free web address for the post: my-title, my-title-2, ...
async function freeSlug(base, id) {
  const taken = new Set(
    deskLive
      ? ((await (await sb()).from(TABLE).select('id,slug').like('slug', `${base}%`)).data || []).filter((r) => r.id !== id).map((r) => r.slug)
      : demoAll().filter((r) => r.id !== id).map((r) => r.slug)
  );
  let s = base; let n = 2;
  while (taken.has(s)) s = `${base}-${n++}`;
  return s;
}

// Saves a post. `publish`: true publishes, false unpublishes, undefined keeps the current status.
export async function savePost(post, { publish } = {}) {
  const now = new Date().toISOString();
  const body = cleanEditorHtml(post.body || '');
  const status = publish === true ? 'published' : publish === false ? 'draft' : post.status || 'draft';
  const row = {
    title: (post.title || '').trim() || 'Untitled',
    dek: (post.dek || '').trim(),
    topic: post.topic || TOPICS[0],
    cover_url: post.cover_url || null,
    body,
    minutes: readMinutes(body),
    author: post.author || null,
    status,
    published_at: status === 'published' ? post.published_at || now : post.published_at || null,
    updated_at: now,
  };
  // The address is set from the title until the post is first published, then it stays put.
  row.slug = post.slug && post.status === 'published' ? post.slug : await freeSlug(slugify(row.title), post.id);

  if (!deskLive) {
    const all = demoAll();
    const id = post.id || `demo-${Date.now()}`;
    const saved = { ...all.find((p) => p.id === id), ...row, id, created_at: post.created_at || now };
    safeSet(DEMO_KEY, [saved, ...all.filter((p) => p.id !== id)]);
    return saved;
  }
  const c = await sb();
  const q = post.id ? c.from(TABLE).update(row).eq('id', post.id) : c.from(TABLE).insert(row);
  const { data, error } = await q.select().single();
  if (error) throw error;
  return data;
}

export async function deletePost(id) {
  if (!deskLive) { safeSet(DEMO_KEY, demoAll().filter((p) => p.id !== id)); return; }
  const { error } = await (await sb()).from(TABLE).delete().eq('id', id);
  if (error) throw error;
}

// Shrinks a photo in the browser before upload: phones take 4000px, 5 MB pictures.
export async function shrinkImage(file, max = 2200, quality = 0.84) {
  const bitmap = await createImageBitmap(file).catch(() => null);
  let w; let h; let draw;
  if (bitmap) {
    w = bitmap.width; h = bitmap.height; draw = (ctx, W, H) => ctx.drawImage(bitmap, 0, 0, W, H);
  } else {
    const url = URL.createObjectURL(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    w = img.naturalWidth; h = img.naturalHeight; draw = (ctx, W, H) => ctx.drawImage(img, 0, 0, W, H);
  }
  const s = Math.min(1, max / Math.max(w, h));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * s); canvas.height = Math.round(h * s);
  draw(canvas.getContext('2d'), canvas.width, canvas.height);
  return new Promise((res) => canvas.toBlob(res, 'image/jpeg', quality));
}

export async function uploadImage(file) {
  if (!deskLive) {
    // Demo mode keeps a small copy in this browser.
    const blob = await shrinkImage(file, 1200, 0.78);
    return new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(blob); });
  }
  const blob = await shrinkImage(file);
  const d = new Date();
  const path = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const c = await sb();
  const { error } = await c.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000', upsert: false });
  if (error) throw error;
  return c.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

function demoAll() {
  return safeGet(DEMO_KEY, []);
}

// =========================================================
// Deva's listings: homes he has for sale or has sold.
// Same sign-in and same rules as posts; shown in Featured properties.
// =========================================================
const LTABLE = 'desk_listings';
const LDEMO_KEY = 'desk:listings';
export const LISTING_STATUSES = ['Coming soon', 'Active', 'Pending', 'Sold'];

export function toListing(r) {
  const photos = Array.isArray(r.photos) ? r.photos.filter(Boolean) : [];
  return {
    id: r.id,
    slug: r.slug,
    address: r.address,
    city: r.city || '',
    price: r.price ? Number(r.price) : null,
    beds: r.beds != null && r.beds !== '' ? Number(r.beds) : null,
    baths: r.baths != null && r.baths !== '' ? Number(r.baths) : null,
    sqft: r.sqft ? Number(r.sqft) : null,
    acres: r.acres ? Number(r.acres) : null,
    status: r.status || 'Active',
    description: r.description || '',
    photo: photos[0] || null,
    photos,
    neighborhood: r.neighborhood || null,
    url: r.listing_url || null,
    date: String(r.status_date || r.updated_at || r.created_at || '').slice(0, 10),
    source: 'desk',
  };
}

const statusRank = (s) => ['Coming soon', 'Active', 'Pending', 'Sold'].indexOf(s);
const sortListings = (a, b) => statusRank(a.status) - statusRank(b.status) || String(b.date).localeCompare(String(a.date));

export async function listListingsPublic() {
  if (!deskLive) return demoListings().filter((l) => l.visible !== false).map(toListing).sort(sortListings);
  try {
    const r = await rest(`${LTABLE}?select=*&visible=eq.true&order=updated_at.desc`);
    if (!r.ok) return [];
    return (await r.json()).map(toListing).sort(sortListings);
  } catch {
    return [];
  }
}

export async function listListingsAll() {
  if (!deskLive) return demoListings().sort((a, b) => (b.updated_at || '').localeCompare(a.updated_at || ''));
  const { data, error } = await (await sb()).from(LTABLE).select('*').order('updated_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getListingRow(id) {
  if (!deskLive) return demoListings().find((l) => l.id === id) || null;
  const { data, error } = await (await sb()).from(LTABLE).select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

async function freeListingSlug(base, id) {
  const taken = new Set(
    deskLive
      ? ((await (await sb()).from(LTABLE).select('id,slug').like('slug', `${base}%`)).data || []).filter((r) => r.id !== id).map((r) => r.slug)
      : demoListings().filter((r) => r.id !== id).map((r) => r.slug)
  );
  let s = base; let n = 2;
  while (taken.has(s)) s = `${base}-${n++}`;
  return s;
}

const numOrNull = (v) => {
  const n = Number(String(v ?? '').replace(/[^\d.]/g, ''));
  return String(v ?? '').trim() === '' || Number.isNaN(n) ? null : n;
};

export async function saveListing(l) {
  const now = new Date().toISOString();
  const address = (l.address || '').trim() || 'New listing';
  const row = {
    address,
    city: (l.city || '').trim(),
    price: numOrNull(l.price),
    beds: numOrNull(l.beds),
    baths: numOrNull(l.baths),
    sqft: numOrNull(l.sqft),
    acres: numOrNull(l.acres),
    status: LISTING_STATUSES.includes(l.status) ? l.status : 'Active',
    description: (l.description || '').trim(),
    photos: (l.photos || []).filter(Boolean),
    neighborhood: l.neighborhood || null,
    listing_url: (l.listing_url || '').trim() || null,
    visible: l.visible !== false,
    // When the status changes (say, to Sold), remember the date.
    status_date: l.status !== l._savedStatus || !l.status_date ? now : l.status_date,
    updated_at: now,
  };
  row.slug = l.slug || (await freeListingSlug(slugify(`${address} ${row.city}`), l.id));

  if (!deskLive) {
    const all = demoListings();
    const id = l.id || `demo-l-${Date.now()}`;
    const saved = { ...row, id, created_at: l.created_at || now };
    safeSet(LDEMO_KEY, [saved, ...all.filter((x) => x.id !== id)]);
    return saved;
  }
  const c = await sb();
  const q = l.id ? c.from(LTABLE).update(row).eq('id', l.id) : c.from(LTABLE).insert(row);
  const { data, error } = await q.select().single();
  if (error) throw error;
  return data;
}

export async function deleteListing(id) {
  if (!deskLive) { safeSet(LDEMO_KEY, demoListings().filter((l) => l.id !== id)); return; }
  const { error } = await (await sb()).from(LTABLE).delete().eq('id', id);
  if (error) throw error;
}

function demoListings() {
  return safeGet(LDEMO_KEY, []);
}
