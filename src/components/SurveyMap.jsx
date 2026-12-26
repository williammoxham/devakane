import { VIEW, KM_PX, land, coastLine, contoursMinor, contoursMajor, bathymetry, river, highways, pins, labels } from '../data/countyDrawing.js';

// The coast towns sit within a few miles of each other, so they get an enlarged inset in the bay,
// the way a printed county map handles a dense city. INSET is the area of the main drawing it shows,
// BOX is where the inset sits on the sheet.
const INSET = { x: 366, y: 490, w: 222, h: 74 };
const BOX = { x: 30, y: 592, w: 564 };
BOX.k = BOX.w / INSET.w;
BOX.h = INSET.h * BOX.k;
const toBox = ([x, y]) => [BOX.x + (x - INSET.x) * BOX.k, BOX.y + (y - INSET.y) * BOX.k];
const IN_INSET = new Set(['westside', 'downtown-midtown', 'seabright', 'live-oak', 'pleasure-point', 'capitola', 'soquel', 'aptos']);

// Label placement relative to the pin, in sheet units: [dx, dy, text-anchor].
const LAB = {
  westside: [-4, 26, 'middle'],
  'downtown-midtown': [-6, -14, 'middle'],
  seabright: [6, 30, 'middle'],
  'live-oak': [0, 27, 'middle'],
  'pleasure-point': [0, 28, 'middle'],
  capitola: [14, 22, 'start'],
  soquel: [10, -12, 'start'],
  aptos: [0, -14, 'middle'],
  'scotts-valley': [13, 5, 'start'],
  'san-lorenzo-valley': [13, 5, 'start'],
  watsonville: [13, 5, 'start'],
};

// Long names break onto two lines so the inset stays readable on phones.
const LINES = { 'downtown-midtown': ['Downtown and', 'Midtown'] };

const [W, H] = VIEW;
const SCALE_KM = 10;
const SCALE_AT = [W - 44 - SCALE_KM * KM_PX, 118];

function Layers() {
  return (
    <>
      <g className="sm__bathy">{bathymetry.map((d, i) => <path key={i} d={d} style={{ opacity: 0.55 - i * 0.07 }} />)}</g>
      <path d={land} className="sm__land" />
      <g clipPath="url(#sm-land)">
        <path d={contoursMinor} className="sm__contour" />
        <path d={contoursMajor} className="sm__contour sm__contour--index" />
      </g>
      <path d={land} className="sm__border" />
      <path d={coastLine} className="sm__coast" />
      <path d={river} className="sm__river" />
      {highways.map((d, i) => <path key={i} d={d} className="sm__road" />)}
    </>
  );
}

export default function SurveyMap({ items, sel, matches, onSelect }) {
  const order = [...items].sort((a, b) => (a.slug === sel) - (b.slug === sel));
  return (
    <div className="map map--survey">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Survey drawing of Santa Cruz County with neighborhood pins">
        <defs>
          <clipPath id="sm-land"><path d={land} /></clipPath>
        </defs>
        <rect width={W} height={H} className="sm__sheet" />
        <Layers />

        <text x="170" y="486" className="sm__water" textAnchor="middle">Pacific Ocean</text>
        <text x="790" y="742" className="sm__water" textAnchor="middle">Monterey Bay</text>
        {labels.land.map(([t, [x, y]]) => <text key={t} x={x} y={y} className="sm__geo" textAnchor="middle">{t}</text>)}
        {labels.shields.map(([t, [x, y]], i) => (
          <g key={i} className="sm__shield" transform={`translate(${x} ${y})`}>
            <path d={t.length > 1 ? 'M-13 -9H13V3Q13 9 0 11Q-13 9 -13 3Z' : 'M-9 -9H9V3Q9 9 0 11Q-9 9 -9 3Z'} />
            <text y="4" textAnchor="middle">{t}</text>
          </g>
        ))}

        <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} className="sm__inframe" />
        <path d={`M${INSET.x} ${INSET.y + INSET.h}L${BOX.x} ${BOX.y}M${INSET.x + INSET.w} ${INSET.y + INSET.h}L${BOX.x + BOX.w} ${BOX.y}`} className="sm__inlead" />
        <g className="sm__inset">
          <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} className="sm__inbg" />
          <svg x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} viewBox={`${INSET.x} ${INSET.y} ${INSET.w} ${INSET.h}`} className="sm__inmap">
            <Layers />
          </svg>
          <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} className="sm__inborder" />
          <text x={BOX.x + BOX.w - 12} y={BOX.y + BOX.h - 12} textAnchor="end" className="sm__intitle">Santa Cruz to Aptos, enlarged</text>
        </g>

        {order.map((h) => {
          const raw = pins[h.slug];
          if (!raw) return null;
          const inset = IN_INSET.has(h.slug);
          const p = inset ? toBox(raw) : raw;
          const [dx, dy, anchor] = LAB[h.slug] || [13, 5, 'start'];
          const isSel = h.slug === sel;
          const cls = `spin ${matches.has(h.slug) ? '' : 'is-dim'} ${isSel ? 'is-sel' : ''}`;
          const act = {
            tabIndex: 0, role: 'button', 'aria-pressed': isSel, 'aria-label': h.name,
            onClick: () => onSelect(h.slug),
            onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(h.slug)),
          };
          return (
            <g key={h.slug}>
              {inset && (
                <g className={`${cls} spin--mini`} {...act} tabIndex={-1} aria-hidden="true">
                  <circle cx={raw[0]} cy={raw[1]} r="7" className="spin__hit" />
                  <circle cx={raw[0]} cy={raw[1]} r="2.6" className="spin__dot" />
                </g>
              )}
              <g className={cls} {...act}>
                {isSel && <circle cx={p[0]} cy={p[1]} r="16" className="spin__pulse" />}
                <circle cx={p[0]} cy={p[1]} r="16" className="spin__hit" />
                <circle cx={p[0]} cy={p[1]} r="6.5" className="spin__ring" />
                <circle cx={p[0]} cy={p[1]} r="2.2" className="spin__dot" />
                <text x={p[0] + dx} y={p[1] + dy} textAnchor={anchor} className="spin__lab">
                  {LINES[h.slug]
                    ? LINES[h.slug].map((t, i) => <tspan key={t} x={p[0] + dx} dy={i ? '1.05em' : `${-1.05 * (LINES[h.slug].length - 1)}em`}>{t}</tspan>)
                    : h.name}
                </text>
              </g>
            </g>
          );
        })}

        <g className="sm__north" transform={`translate(${W - 58} 62)`} aria-hidden="true">
          <circle r="19" />
          <path d="M0 -23 L6 2 L0 -2 L-6 2 Z" className="is-fill" />
          <path d="M0 23 L6 -2 L0 2 L-6 -2 Z" />
          <text y="-28" textAnchor="middle">N</text>
        </g>
        <g className="sm__scale" transform={`translate(${SCALE_AT[0]} ${SCALE_AT[1]})`} aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={(i * SCALE_KM * KM_PX) / 4} y="0" width={(SCALE_KM * KM_PX) / 4} height="7" className={i % 2 ? '' : 'is-fill'} />
          ))}
          <text x="0" y="24" textAnchor="middle">0</text>
          <text x={SCALE_KM * KM_PX} y="24" textAnchor="middle">{SCALE_KM} km</text>
        </g>
      </svg>
      <div className="sm__legend" aria-hidden="true">
        <span><i className="lg lg--contour" />Contours every 50 m</span>
        <span><i className="lg lg--border" />County line</span>
        <span><i className="lg lg--road" />Highways 1 and 17</span>
        <span><i className="lg lg--river" />San Lorenzo River</span>
      </div>
    </div>
  );
}
