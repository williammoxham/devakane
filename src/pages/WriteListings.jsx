import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LISTING_STATUSES, listListingsAll, getListingRow, saveListing, deleteListing, uploadImage,
} from '../lib/desk.js';
import { refreshListings } from '../lib/listings.js';
import { neighborhoods } from '../data/neighborhoods.js';
import { fmtMoney } from '../lib/hooks.js';

// The Listings tab of Deva's writing desk: his own homes for sale and homes he has sold.

export function ListingList({ onOpen, header }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { listListingsAll().then(setRows).catch(() => { setRows([]); setErr('Could not load your listings. Refresh to try again.'); }); }, []);
  return (
    <section className="desk__list container">
      {header(<button className="desk__btn desk__btn--go" onClick={() => onOpen('new')}>New listing</button>)}
      {err && <p className="desk__err">{err}</p>}
      {rows === null ? <p className="desk__wait">Loading your listings</p> : rows.length === 0 ? (
        <div className="desk__empty">
          <h2>No listings yet</h2>
          <p>Add a home you are selling, or one you have sold. Sold homes show too, so visitors see your track record.</p>
          <button className="desk__btn desk__btn--go" onClick={() => onOpen('new')}>Add your first listing</button>
        </div>
      ) : (
        <ul className="desk__rows">
          {rows.map((r) => (
            <li key={r.id}>
              <button className="desk__row" onClick={() => onOpen(r.id)}>
                <span className="desk__thumb">{r.photos?.[0] ? <img src={r.photos[0]} alt="" /> : null}</span>
                <span className="desk__rowtext">
                  <strong>{r.address || 'New listing'}</strong>
                  <span>{[r.city, r.price ? fmtMoney(Number(r.price)) : null, r.visible === false ? 'Hidden from the site' : null].filter(Boolean).join(' · ')}</span>
                </span>
                <span className={`desk__pill desk__pill--${String(r.status).toLowerCase().replace(/\s+/g, '-')}`}>{r.status}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const BLANK = { address: '', city: 'Santa Cruz', price: '', beds: '', baths: '', sqft: '', acres: '', status: 'Active', description: '', photos: [], neighborhood: '', listing_url: '', visible: true };
const TOWNS = ['Santa Cruz', 'Capitola', 'Soquel', 'Aptos', 'Scotts Valley', 'Felton', 'Ben Lomond', 'Boulder Creek', 'Watsonville', 'La Selva Beach', 'Davenport', 'Live Oak'];

export function ListingEditor({ id, onClose, onSaved }) {
  const [l, setL] = useState(id ? null : { ...BLANK });
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState('');
  const [uploading, setUploading] = useState(0);
  const [confirmDel, setConfirmDel] = useState(false);
  const photoInput = useRef(null);

  useEffect(() => {
    if (!id) return;
    getListingRow(id)
      .then((r) => setL(r ? { ...BLANK, ...r, photos: r.photos || [], _savedStatus: r.status } : { ...BLANK }))
      .catch(() => setStatus('Could not open this listing.'));
  }, [id]);

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!l) return <p className="container desk__wait">{status || 'Opening the listing'}</p>;

  const set = (k) => (e) => { setL((x) => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })); setDirty(true); };

  const addPhotos = async (files) => {
    const list = [...files].filter((f) => f.type.startsWith('image/'));
    if (!list.length) return;
    setUploading((n) => n + list.length);
    for (const f of list) {
      try {
        const url = await uploadImage(f);
        setL((x) => ({ ...x, photos: [...x.photos, url] })); setDirty(true);
      } catch {
        setStatus('A photo did not upload. Try again, or try a smaller photo.');
      } finally {
        setUploading((n) => n - 1);
      }
    }
  };
  const move = (k, d) => setL((x) => {
    const p = [...x.photos]; const j = k + d;
    if (j < 0 || j >= p.length) return x;
    [p[k], p[j]] = [p[j], p[k]];
    setDirty(true);
    return { ...x, photos: p };
  });
  const removePhoto = (k) => { setL((x) => ({ ...x, photos: x.photos.filter((_, i) => i !== k) })); setDirty(true); };

  const save = async () => {
    if (!l.address.trim()) { setStatus('Add the street address first.'); return; }
    if (uploading) { setStatus('Wait for the photos to finish uploading.'); return; }
    setBusy(true); setStatus('Saving');
    try {
      const saved = await saveListing(l);
      refreshListings();
      setL({ ...BLANK, ...saved, photos: saved.photos || [], _savedStatus: saved.status });
      setDirty(false);
      setStatus(saved.visible === false ? 'Saved. It is hidden from the site.' : 'Saved. It is live in Featured properties.');
      if (!id) onSaved(saved.id);
    } catch (x) {
      setStatus(/row-level|permission|jwt|401|403/i.test(x.message || '') ? 'You are not allowed to save from this account. Sign out and back in.' : `Could not save. (${x.message || 'unknown error'})`);
    }
    setBusy(false);
  };
  const remove = async () => {
    setBusy(true);
    try { await deleteListing(l.id); refreshListings(); onClose(); } catch { setStatus('Could not delete. Try again.'); setBusy(false); }
  };

  return (
    <section className="desk__edit">
      <div className="desk__top container">
        <button className="desk__link" onClick={() => { if (!dirty || window.confirm('Leave without saving your changes?')) onClose(); }}>All listings</button>
        <span className={`desk__pill desk__pill--${l.status.toLowerCase().replace(/\s+/g, '-')}`}>{l.status}</span>
      </div>

      <div className="desk__form container">
        <div className="lde__photos">
          {l.photos.map((p, k) => (
            <figure key={p} className={k === 0 ? 'is-cover' : ''}>
              <img src={p} alt="" />
              {k === 0 && <span className="lde__cover">Cover</span>}
              <div className="lde__photoact">
                <button type="button" onClick={() => move(k, -1)} disabled={k === 0} aria-label="Move earlier">‹</button>
                <button type="button" onClick={() => move(k, 1)} disabled={k === l.photos.length - 1} aria-label="Move later">›</button>
                <button type="button" onClick={() => removePhoto(k)} aria-label="Remove photo">✕</button>
              </div>
            </figure>
          ))}
          <button type="button" className="lde__add" onClick={() => photoInput.current?.click()}
            onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addPhotos(e.dataTransfer.files); }}>
            <strong>{l.photos.length ? 'Add more photos' : 'Add photos'}</strong>
            <span>{uploading ? `Uploading ${uploading}` : 'The first photo is the cover. Use the arrows to reorder.'}</span>
          </button>
          <input ref={photoInput} type="file" accept="image/*" multiple hidden onChange={(e) => { addPhotos(e.target.files); e.target.value = ''; }} />
        </div>

        <div className="lde__status" role="radiogroup" aria-label="Status">
          {LISTING_STATUSES.map((s) => (
            <button type="button" key={s} role="radio" aria-checked={l.status === s} className={l.status === s ? 'is-on' : ''} onClick={() => { setL((x) => ({ ...x, status: s })); setDirty(true); }}>{s}</button>
          ))}
        </div>

        <div className="lde__grid">
          <label className="lde__wide"><span>Street address</span><input value={l.address} onChange={set('address')} placeholder="412 Seabright Ave" /></label>
          <label><span>Town</span>
            <input list="lde-towns" value={l.city} onChange={set('city')} />
            <datalist id="lde-towns">{TOWNS.map((t) => <option key={t} value={t} />)}</datalist>
          </label>
          <label><span>Neighborhood</span>
            <select value={l.neighborhood || ''} onChange={set('neighborhood')}>
              <option value="">Pick from the town automatically</option>
              {neighborhoods.map((n) => <option key={n.slug} value={n.slug}>{n.name}</option>)}
            </select>
          </label>
          <label><span>{l.status === 'Sold' ? 'Sold price' : 'Price'}</span><input inputMode="numeric" value={l.price ?? ''} onChange={set('price')} placeholder="1495000" /></label>
          <label><span>Beds</span><input inputMode="decimal" value={l.beds ?? ''} onChange={set('beds')} placeholder="3" /></label>
          <label><span>Baths</span><input inputMode="decimal" value={l.baths ?? ''} onChange={set('baths')} placeholder="2" /></label>
          <label><span>Square feet</span><input inputMode="numeric" value={l.sqft ?? ''} onChange={set('sqft')} placeholder="1640" /></label>
          <label><span>Lot, acres <em>optional</em></span><input inputMode="decimal" value={l.acres ?? ''} onChange={set('acres')} placeholder="0.2" /></label>
          <label className="lde__wide"><span>Description</span><textarea rows={6} value={l.description} onChange={set('description')} placeholder="What makes this home special: the light, the block, the walk to the beach. Leave a blank line between paragraphs." /></label>
          <label className="lde__wide"><span>Link to the full Coldwell Banker listing <em>optional</em></span><input value={l.listing_url || ''} onChange={set('listing_url')} placeholder="https://www.coldwellbankerhomes.com/..." /></label>
          <label className="lde__check"><input type="checkbox" checked={l.visible !== false} onChange={set('visible')} /> <span>Show on the website</span></label>
        </div>
      </div>

      <div className="desk__bar">
        <div className="container desk__barin">
          <p className="desk__status" role="status">{status || (dirty ? 'Unsaved changes' : l.id ? 'Saved' : 'New listing')}</p>
          <div className="desk__actions">
            {l.id && !confirmDel && <button className="desk__link desk__link--danger" onClick={() => setConfirmDel(true)} disabled={busy}>Delete</button>}
            {confirmDel && <span className="desk__confirm">Delete for good? <button className="desk__btn desk__btn--danger" onClick={remove} disabled={busy}>Delete</button> <button className="desk__link" onClick={() => setConfirmDel(false)}>Keep</button></span>}
            {l.id && l.visible !== false && <Link className="desk__link" to={`/homes/${l.slug}`} target="_blank">View</Link>}
            <button className="desk__btn desk__btn--go" onClick={save} disabled={busy}>{l.id ? 'Save changes' : 'Save listing'}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
