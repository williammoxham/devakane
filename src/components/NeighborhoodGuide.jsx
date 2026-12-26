import { directions } from '../data/santaCruzLife.js';
import { guides, SECTION_ORDER, GUIDE_CHECKED, schoolLookup } from '../data/neighborhoodGuides.js';

const TOWN = {
  westside: 'Santa Cruz', 'downtown-midtown': 'Santa Cruz', seabright: 'Santa Cruz', 'live-oak': 'Santa Cruz',
  'pleasure-point': 'Santa Cruz', capitola: 'Capitola', soquel: 'Soquel', aptos: 'Aptos',
  'scotts-valley': 'Scotts Valley', 'san-lorenzo-valley': 'Felton', watsonville: 'Watsonville',
};
const HAS_TOWN = /Santa Cruz|Capitola|Soquel|Aptos|Felton|Ben Lomond|Boulder Creek|Brookdale|Corralitos|Watsonville|Scotts Valley/;

export default function NeighborhoodGuide({ hood }) {
  const g = guides[hood.slug];
  if (!g) return null;
  const where = (p) => directions(`${p.n}, ${p.a}, ${HAS_TOWN.test(p.a) ? '' : TOWN[hood.slug] + ', '}CA`);
  const sections = SECTION_ORDER.filter(([k]) => g[k]?.length);

  return (
    <section id="guide" className="ng container" aria-labelledby="ng-title" key={hood.slug}>
      <header className="ng__head">
        <h2 id="ng-title">{hood.slug === 'westside' ? 'Living on the Westside' : `Living in ${hood.name}`}</h2>
        <ul className="ng__glance">
          {g.glance.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </header>

      <div className="ng__grid">
        {sections.map(([k, title]) => (
          <div className="ng__col" key={k}>
            <h3>{title}</h3>
            <ul>
              {g[k].map((p) => (
                <li key={p.n}>
                  <a href={where(p)} target="_blank" rel="noreferrer">{p.n}</a>
                  <span>{p.d}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="ng__col ng__schools">
          <h3>Schools</h3>
          <p className="ng__district">{g.schools.district}</p>
          <ul>
            {g.schools.list.map(([name, kind]) => (
              <li key={name}><strong>{name}</strong><span>{kind}</span></li>
            ))}
          </ul>
          {g.schools.extra && <p className="ng__extra">{g.schools.extra}</p>}
          <a className="textlink" href={schoolLookup(g.schools.district)} target="_blank" rel="noreferrer">Check which school serves an address</a>
        </div>
      </div>

      <p className="ng__note">Checked {GUIDE_CHECKED}. Businesses open, close and change hours, so confirm before you go. Tap any name for directions. School assignment depends on the exact address.</p>
    </section>
  );
}
