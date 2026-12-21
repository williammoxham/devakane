// One list of articles: posts Deva writes on the site's own desk (Supabase), any Squarespace
// posts (read live through /api/journal), and the built-in guides with calculators inside them.
import { useEffect, useState } from 'react';
import { posts as guides } from '../data/posts/index.js';
import { listPublished, getPublished } from './desk.js';

const API = import.meta.env.VITE_API_BASE || '';
let cache = null;

async function fetchSquarespace() {
  try {
    const r = await fetch(`${API}/api/journal`);
    if (!r.ok) throw new Error(String(r.status));
    const j = await r.json();
    return { configured: j.configured !== false, posts: j.posts || [], error: j.error || null };
  } catch {
    return { configured: false, posts: [], error: null, offline: true };
  }
}

export async function fetchJournal() {
  if (cache) return cache;
  const [desk, sq] = await Promise.all([listPublished(), fetchSquarespace()]);
  const seen = new Set(desk.map((p) => p.slug));
  cache = { ...sq, configured: sq.configured || desk.length > 0, posts: [...desk, ...sq.posts.filter((p) => !seen.has(p.slug))] };
  return cache;
}

// Forget the cached list, after Deva publishes something.
export function refreshJournal() { cache = null; }

export async function fetchJournalPost(slug) {
  const own = await getPublished(slug);
  if (own) return own;
  try {
    const r = await fetch(`${API}/api/journal?slug=${encodeURIComponent(slug)}`);
    if (!r.ok) return null;
    const j = await r.json();
    return j.post || null;
  } catch {
    return null;
  }
}

const merge = (remote) =>
  [...remote, ...guides.map((g) => ({ ...g, source: 'guide' }))].sort((a, b) => (a.date < b.date ? 1 : -1));

export function useJournal() {
  const [state, setState] = useState({ loading: !cache, posts: merge(cache ? cache.posts : []), configured: cache?.configured });
  useEffect(() => {
    let live = true;
    fetchJournal().then((c) => live && setState({ loading: false, posts: merge(c.posts), configured: c.configured, error: c.error }));
    return () => { live = false; };
  }, []);
  return state;
}
