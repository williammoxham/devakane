import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useListings } from '../lib/listings.js';
import { factsLine } from '../components/listings/ListingCard.jsx';
import { fmtMoney } from '../lib/hooks.js';
import { bySlug } from '../data/neighborhoods.js';
import { openContact } from '../components/ContactModal.jsx';
import { site } from '../config/site.js';
import NotFound from './NotFound.jsx';

const fmtDay = (d) => {
  if (!d) return '';
  const t = new Date(`${d}T12:00:00`);
  return Number.isNaN(t.getTime()) ? '' : t.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

// One of Deva's own listings, entered on his writing desk.
export default function Listing() {
  const { slug } = useParams();
  const { listings, loading } = useListings();
  const l = useMemo(() => listings.find((x) => x.slug === slug), [listings, slug]);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (l) document.title = `${l.address}${l.city ? `, ${l.city}` : ''} | Deva Kane`;
    setI(0);
  }, [l]);

  if (!l) return loading ? <div className="page container"><p className="meta">Loading the home</p></div> : <NotFound />;

  const photos = l.photos?.length ? l.photos : l.photo ? [l.photo] : [];
  const hood = bySlug[l.neighborhood];
  const where = `${l.address}${l.city ? `, ${l.city}` : ''}`;
  const sold = l.status === 'Sold';
  const step = (d) => setI((x) => (x + d + photos.length) % photos.length);

  return (
    <article className="page lst">
      <div className="container">
        <Link className="lst__back" to="/homes#featured">All of Deva’s listings</Link>
      </div>

      <div className="container lst__grid">
        <div className="lst__gallery">
          <div className="lst__main">
            {photos.length ? <img src={photos[i]} alt={`${where}, photo ${i + 1} of ${photos.length}`} /> : <div className="lst__nophoto">Photos coming soon</div>}
            <span className={`listing__status listing__status--${l.status.toLowerCase().replace(/\s+/g, '-')}`}>{l.status}</span>
            {photos.length > 1 && (
              <>
                <button type="button" className="lst__nav lst__nav--prev" onClick={() => step(-1)} aria-label="Previous photo">‹</button>
                <button type="button" className="lst__nav lst__nav--next" onClick={() => step(1)} aria-label="Next photo">›</button>
                <span className="lst__count">{i + 1} / {photos.length}</span>
              </>
            )}
          </div>
          {photos.length > 1 && (
            <div className="lst__thumbs">
              {photos.map((p, k) => (
                <button type="button" key={p} className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`}>
                  <img src={p} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lst__info">
          <p className="lst__price">
            {sold ? 'Sold' : l.price ? fmtMoney(l.price) : 'Price on request'}
            {sold && l.price ? <span>{fmtMoney(l.price)}</span> : null}
          </p>
          <h1>{l.address}</h1>
          {l.city && <p className="lst__city">{l.city}{hood ? <>, <Link to={`/neighborhoods#${hood.slug}`}>{hood.name}</Link></> : null}</p>}
          {factsLine(l) && <p className="lst__facts">{factsLine(l)}</p>}
          {sold && l.date && <p className="meta">Sold {fmtDay(l.date)}, represented by {site.agent.name}.</p>}

          <div className="lst__ctas">
            {sold ? (
              <button type="button" className="btn lst__go" onClick={() => openContact(`a home like ${where}`)}>Find me a home like this</button>
            ) : (
              <>
                <button type="button" className="btn lst__go" onClick={() => openContact(where)}>Ask Deva about this home</button>
                <button type="button" className="btn btn--ghost" onClick={() => openContact(`a tour of ${where}`)}>Book a tour</button>
              </>
            )}
          </div>

          {l.description && <div className="lst__desc">{l.description.split(/\n{2,}/).map((p) => <p key={p}>{p}</p>)}</div>}

          {l.url && <a className="lst__out" href={l.url} target="_blank" rel="noreferrer">See the full listing on Coldwell Banker</a>}

          <div className="lst__agent">
            <img src={site.agent.portrait} alt="" />
            <div>
              <strong>{site.agent.name}</strong>
              <span>{site.agent.title}, {site.agent.brokerage}</span>
              <a href={site.agent.phoneHref}>{site.agent.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
