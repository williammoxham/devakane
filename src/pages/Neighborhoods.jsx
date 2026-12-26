import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Plate from '../components/Plate.jsx';
import HoverList from '../components/home/HoverList.jsx';
import NeighborhoodGuide from '../components/NeighborhoodGuide.jsx';
import SurveyMap from '../components/SurveyMap.jsx';
import { neighborhoods, neighborhoodTags, bySlug } from '../data/neighborhoods.js';

export default function Neighborhoods() {
  const { hash } = useLocation();
  const [sel, setSel] = useState(neighborhoods[0].slug);
  const [tags, setTags] = useState([]);

  useEffect(() => {
    document.title = 'Neighborhoods | Deva Kane';
  }, []);

  useEffect(() => {
    const s = hash.replace('#', '');
    if (bySlug[s]) {
      setSel(s);
      document.getElementById('map')?.scrollIntoView({ block: 'start' });
    }
  }, [hash]);

  const matches = useMemo(
    () => new Set(neighborhoods.filter((n) => tags.every((t) => n.tags.includes(t))).map((n) => n.slug)),
    [tags]
  );
  const n = bySlug[sel];
  const toggle = (t) => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t]);

  return (
    <div className="page hoods">
      <header className="page__head container">
        <h1>Neighborhoods</h1>
        <p className="lede">From the cliffs of the Westside to the farm fields of the Pajaro Valley. Filter by what matters to you, then pick a spot on the map.</p>
      </header>

      <div className="container">
        <div className="chips" aria-label="Filter neighborhoods">
          {neighborhoodTags.map((t) => (
            <button key={t} className={`chip ${tags.includes(t) ? 'is-on' : ''}`} aria-pressed={tags.includes(t)} onClick={() => toggle(t)}>{t}</button>
          ))}
          {tags.length > 0 && <button className="textbtn" onClick={() => setTags([])}>Clear</button>}
        </div>
        <p className="hoods__count" aria-live="polite">{matches.size} of {neighborhoods.length} match</p>
      </div>

      <section id="map" className="container hoods__stage">
        <SurveyMap items={neighborhoods} sel={sel} matches={matches} onSelect={setSel} />

        <aside className="hood" key={n.slug} aria-live="polite">
          <Plate scene={n.scene} tone={n.tone} photo={n.photo} alt={n.name} />
          <div className="hood__body">
            <p className="hood__area">{n.area}</p>
            <h2>{n.name}</h2>
            <p className="hood__line">{n.line}</p>
            <p>{n.body}</p>
            <ul className="tags">{n.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="hood__acts">
              <Link className="btn btn--dark" to={`/contact?about=${encodeURIComponent(n.name)}`}>Ask Deva about {n.name}</Link>
              <button className="textlink" onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>See coffee, food, schools and more</button>
            </div>
          </div>
        </aside>
      </section>

      <NeighborhoodGuide hood={n} />

      <HoverList />
    </div>
  );
}
