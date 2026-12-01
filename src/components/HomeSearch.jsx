import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ContactForm from './ContactForm.jsx';
import { site } from '../config/site.js';
import { headshotCloseUp } from '../data/photos.js';

// Open from anywhere: openHomeSearch('Capitola')
export const openHomeSearch = (q = '') => window.dispatchEvent(new CustomEvent('open-home-search', { detail: String(q || '').trim() }));

// The search address. If site.idx.queryUrl is set, the typed words go straight into it.
export function searchUrl(q) {
  const { url, queryUrl } = site.idx;
  return q && queryUrl ? queryUrl.replace('{q}', encodeURIComponent(q)) : url;
}

// Coldwell Banker's home search, kept inside Deva's site.
// Links inside the frame open in the frame (it is not allowed to take over the page),
// and "Talk to Deva" is always one tap away, emailing him which home they mean.
export default function HomeSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [n, setN] = useState(0); // fresh frame and form each time
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const [asking, setAsking] = useState(false);
  const [tip, setTip] = useState(true);
  const closeBtn = useRef(null);
  const a = site.agent;

  useEffect(() => {
    const on = (e) => {
      setQ(e.detail || '');
      setN((x) => x + 1);
      setLoaded(false); setSlow(false); setAsking(false); setTip(true);
      setOpen(true);
    };
    window.addEventListener('open-home-search', on);
    return () => window.removeEventListener('open-home-search', on);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('lock');
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (asking) setAsking(false); else setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => setSlow(true), 8000);
    return () => { window.removeEventListener('keydown', onKey); clearTimeout(t); document.documentElement.classList.remove('lock'); };
  }, [open, asking, n]);

  if (!open) return null;
  const url = searchUrl(q);
  const typedIn = q && !site.idx.queryUrl;

  return createPortal(
    <div className={`hsx ${asking ? 'is-asking' : ''}`} role="dialog" aria-modal="true" aria-label="Homes for sale">
      <div className="hsx__bar">
        <button type="button" className="reader__close" onClick={() => setOpen(false)} aria-label="Close home search" ref={closeBtn}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <div className="hsx__title">
          <strong>Homes for sale</strong>
          <span>{q ? <>Your search: <b>{q}</b></> : 'Every listing in Santa Cruz County, from Coldwell Banker'}</span>
        </div>
        <div className="hsx__actions">
          <a className="hsx__out" href={url} target="_blank" rel="noreferrer">Open in a new tab</a>
          <button type="button" className="hsx__ask" onClick={() => setAsking(true)}>
            <img src={headshotCloseUp} alt="" />
            Talk to Deva about a home
          </button>
        </div>
      </div>

      <div className="hsx__body">
        <div className="hsx__frame">
          {!loaded && <p className="reader__loading">Loading homes for sale</p>}
          <iframe
            key={n}
            src={url}
            title="Homes for sale in Santa Cruz County"
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals"
            allow="geolocation; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          {slow && !loaded && (
            <p className="hsx__slow">Taking a while? <a href={url} target="_blank" rel="noreferrer">Open the search in a new tab</a>, or <button type="button" onClick={() => setAsking(true)}>ask Deva to send you homes</button>.</p>
          )}
          {tip && !asking && (
            <div className="hsx__tip" role="note">
              <p>
                {typedIn && <>Type <b>{q}</b> into the search box to narrow it down. </>}
                Found a home you like? Copy its address or MLS number and tap <b>Talk to Deva</b>.
              </p>
              <button type="button" onClick={() => setTip(false)} aria-label="Hide tip">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
          )}
        </div>

        <aside className="hsx__drawer" aria-label="Talk to Deva about a home" aria-hidden={!asking}>
          {asking && (
            <>
              <header className="hsx__dhead">
                <img src={headshotCloseUp} alt="" />
                <div>
                  <h2>Ask Deva about a home</h2>
                  <p>He gets your message by email and replies to you directly. Tours, pricing, what it would really take to win it.</p>
                </div>
                <button type="button" className="hsx__dclose" onClick={() => setAsking(false)} aria-label="Back to the search">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                </button>
              </header>
              <ContactForm
                key={n}
                askProperty
                search={q}
                about="this home"
                submitLabel="Send to Deva"
                onDone={() => setAsking(false)}
              />
              <p className="hsx__direct">Rather call? <a href={a.phoneHref}>{a.phone}</a></p>
            </>
          )}
        </aside>
      </div>
    </div>,
    document.body
  );
}
