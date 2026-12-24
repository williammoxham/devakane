// Deva's listings, from three places merged into one list:
//   1. the Listings tab on his writing desk (Supabase),
//   2. a Squarespace "Listings" page, if one is connected through /api/listings,
//   3. anything added by hand in src/data/listings.js.
import { useEffect, useState } from 'react';
import { listListingsPublic } from './desk.js';
import { listings as local } from '../data/listings.js';
import { areas } from '../data/areas.js';
import { neighborhoods } from '../data/neighborhoods.js';

const API = import.meta.env.VITE_API_BASE || '';
let cache = null;

// Match a listing to one of the site's neighborhoods: by map location if Deva set one, else by town name.
function hoodFor(l) {
  if (l.neighborhood) return l.neighborhood;
  if (l.latlon) {
    let best = null, bd = Infinity;
    Object.entries(areas).forEach(([slug, a]) => {
      const d = Math.hypot(a.latlon[0] - l.latlon[0], (a.latlon[1] - l.latlon[1]) * 0.8);
      if (d < bd) { bd = d; best = slug; }
    });
    return best;
  }
  const c = (l.city || '').toLowerCase();
  const byName = neighborhoods.find((n) => c && n.name.toLowerCase().includes(c));
  if (byName) return byName.slug;
  if (/felton|ben lomond|boulder creek|brookdale/.test(c)) return 'san-lorenzo-valley';
  if (/rio del mar|la selva|seacliff/.test(c)) return 'aptos';
  return null;
}

async function fetchSquarespaceListings() {
  try {
    const r = await fetch(`${API}/api/listings`);
    const j = r.ok ? await r.json() : { listings: [] };
    return j.listings || [];
  } catch {
    return [];
  }
}

const RANK = { 'Coming soon': 0, Active: 1, Pending: 2, Sold: 3 };

export async function fetchListings() {
  if (cache) return cache;
  const [desk, sq] = await Promise.all([listListingsPublic(), fetchSquarespaceListings()]);
  // Homes for sale first, then pending, then sold, newest first within each.
  cache = [...desk, ...sq].sort((a, b) => (RANK[a.status] ?? 1) - (RANK[b.status] ?? 1) || String(b.date || '').localeCompare(String(a.date || '')));
  return cache;
}

// Forget the cached list, after Deva saves a listing.
export function refreshListings() { cache = null; }

export function useListings() {
  const [state, setState] = useState({ loading: !cache, listings: withHoods([...(cache || []), ...local]) });
  useEffect(() => {
    let live = true;
    fetchListings().then((remote) => live && setState({ loading: false, listings: withHoods([...remote, ...local]) }));
    return () => { live = false; };
  }, []);
  return state;
}

const withHoods = (list) => list.map((l) => ({ ...l, slug: l.slug || l.id, neighborhood: hoodFor(l) }));
