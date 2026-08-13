import React, { useState, useMemo, useRef } from 'react';
import { profile } from './content/profile.js';
import { research } from './content/research.js';
import { projects } from './content/projects.js';

const colors = {
  bg: '#F4F5F7',
  bgCard: '#FFFFFF',
  black: '#0E0F12',
  blackSoft: '#1C1E24',
  ink: '#14161A',
  inkSecondary: '#5B5F6B',
  inkMuted: '#9498A3',
  blue: '#2E5CE6',
  blueDark: '#1E3FA8',
  blueTint: '#EAEEFC',
  border: '#E2E4E9',
  borderStrong: '#CDD1DA',
  green: '#3D7A5C',
  amber: '#B5651D',
  red: '#B33F3F',
};

const sans = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const mono = "'JetBrains Mono', 'Courier New', monospace";

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const detailRef = useRef(null);

  const openProject = (key) => {
    setActiveProject(key);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <div style={{ fontFamily: sans, background: colors.bg, color: colors.ink, minHeight: '100vh' }}>
      <GlobalStyle />
      <Nav />
      <CoverAndGrid active={activeProject} onSelect={openProject} />
      {activeProject && <ProjectDetail projectKey={activeProject} onClose={() => setActiveProject(null)} detailRef={detailRef} />}
      <Bridge />
      <Research />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

function GlobalStyle() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      ::selection { background: ${colors.blue}; color: #fff; }
      a { text-decoration: none; color: inherit; }
      .container { max-width: 720px; margin: 0 auto; padding: 0 32px; }
      .container-wide { max-width: 1040px; margin: 0 auto; padding: 0 32px; }
      @media (max-width: 640px) { .container, .container-wide { padding: 0 20px; } }
      input[type="range"] { accent-color: ${colors.blue}; }
      .lock-overlay { backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); }
      .nav-links { display: flex; gap: 28px; }
      .menu-btn { display: none; }
      @media (max-width: 720px) {
        .nav-links { display: none; }
        .menu-btn { display: flex !important; }
      }
      .rc-btn { transition: border-color 0.15s ease, background 0.15s ease; }
      .tile { transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease; cursor: pointer; }
      .tile:hover { transform: translateY(-3px); border-color: ${colors.blue}; box-shadow: 0 10px 24px rgba(14,15,18,0.08); }
      .tile.is-active { border-color: ${colors.blue}; box-shadow: 0 10px 24px rgba(14,15,18,0.1); }
      @media (max-width: 760px) {
        .cover-panel { width: 100% !important; min-height: 360px !important; }
      }
      @media (max-width: 480px) {
        .tile-grid { grid-template-columns: 1fr !important; }
      }
      @media (max-width: 640px) {
        .section-title { font-size: 25px !important; }
      }
    `}</style>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: '#research', label: 'Research' },
    { href: '#projects', label: 'Projects' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ];
  return (
    <header style={{ borderBottom: `1px solid ${colors.border}`, position: 'sticky', top: 0, background: 'rgba(247,243,234,0.94)', backdropFilter: 'blur(6px)', zIndex: 30 }}>
      <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
        <a href="#top" style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }}>{profile.name}</a>
        <nav className="nav-links">
          {links.map(l => <a key={l.href} href={l.href} style={{ fontSize: 14, fontWeight: 500, color: colors.inkSecondary }}>{l.label}</a>)}
        </nav>
        <button className="menu-btn" onClick={() => setOpen(o => !o)} style={{ flexDirection: 'column', gap: 4, background: 'transparent', border: 'none', padding: 8, cursor: 'pointer' }}>
          <span style={{ width: 18, height: 1.5, background: colors.ink }} />
          <span style={{ width: 18, height: 1.5, background: colors.ink }} />
          <span style={{ width: 18, height: 1.5, background: colors.ink }} />
        </button>
      </div>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', padding: '8px 20px 16px', borderTop: `1px solid ${colors.border}` }}>
          {links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ padding: '10px 0', fontSize: 15, fontWeight: 500 }}>{l.label}</a>)}
        </div>
      )}
    </header>
  );
}

function Section({ id, bg, children, style, wide, innerRef }) {
  return (
    <section id={id} ref={innerRef} style={{ background: bg || colors.bg, scrollMarginTop: 60, position: 'relative', overflow: 'hidden', ...style }}>
      <div className={wide ? 'container-wide' : 'container'} style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </section>
  );
}

function Eyebrow({ children, light }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      fontFamily: mono, fontSize: 11.5, letterSpacing: '0.1em', fontWeight: 700,
      color: light ? '#AEC0F5' : colors.blueDark, textTransform: 'uppercase',
    }}>
      <span style={{ width: 16, height: 1.5, background: light ? '#AEC0F5' : colors.blueDark, display: 'inline-block' }} />
      {children}
    </div>
  );
}

/* ---------------- COVER ---------------- */
/* ---------------- COVER + PROJECT GRID (side by side) ---------------- */
function CoverAndGrid({ active, onSelect }) {
  const order = ['drainage', 'water', 'nbs', 'culvert', 'esia'];
  return (
    <Section id="top" wide style={{ paddingTop: 48, paddingBottom: 12 }}>
      <div id="projects" style={{ display: 'flex', gap: 20, alignItems: 'stretch', flexWrap: 'wrap', scrollMarginTop: 60 }}>

        {/* COVER PANEL */}
        <div className="cover-panel" style={{
          width: 320, flexShrink: 0, background: colors.black, borderRadius: 14,
          padding: '40px 32px', position: 'relative', overflow: 'hidden',
          display: 'flex', flexDirection: 'column', minHeight: 480,
        }}>
          <svg width="100%" height="100%" viewBox="0 0 320 480" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, opacity: 0.55 }} aria-hidden="true">
            <line x1="30" y1="440" x2="290" y2="60" stroke="#2E3340" strokeWidth="1" />
            <rect x="24" y="24" width="272" height="432" fill="none" stroke="#22252D" strokeWidth="1" />
            <circle cx="52" cy="66" r="2.5" fill="#3A4050" />
            <circle cx="66" cy="66" r="2.5" fill="#3A4050" />
            <circle cx="52" cy="80" r="2.5" fill="#3A4050" />
            <circle cx="66" cy="80" r="2.5" fill="none" stroke="#3A4050" />
          </svg>

          <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Eyebrow light>{profile.eyebrow}</Eyebrow>

            <div style={{ flex: 1, display: 'flex', alignItems: 'center', marginTop: 24 }}>
              <h1 style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.16, color: '#F4F5F7' }}>
                {profile.heroLines.map((line, i) => <React.Fragment key={i}>{line}<br /></React.Fragment>)}
                <span style={{ color: colors.blue }}>{profile.heroAccentLine}</span>
              </h1>
            </div>

            <p style={{ fontSize: 13, color: '#B7BCC9', lineHeight: 1.6, marginBottom: 24 }}>
              {profile.heroIntro}
            </p>

            <div style={{ display: 'inline-block', background: '#F4F5F7', color: colors.black, fontSize: 11, fontWeight: 600, padding: '7px 14px', borderRadius: 3, alignSelf: 'flex-start' }}>
              Presented by {profile.name}
            </div>
          </div>
        </div>

        {/* TILE GRID */}
        <div className="tile-grid" style={{ flex: 1, minWidth: 300, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, alignContent: 'start' }}>
          {order.map(key => {
            const p = projects[key];
            const isActive = active === key;
            return (
              <div
                key={key}
                className={`tile${isActive ? ' is-active' : ''}`}
                onClick={() => onSelect(key)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') onSelect(key); }}
                style={{
                  background: colors.bgCard, border: `1px solid ${colors.border}`, borderRadius: 12,
                  padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: colors.blueTint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {TILE_ICONS[key](colors.blueDark)}
                  </div>
                  <span style={{ fontFamily: mono, fontSize: 11, fontWeight: 700, color: colors.inkMuted }}>{p.num}</span>
                </div>
                <div>
                  <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 5, lineHeight: 1.3 }}>{p.title}</h3>
                  <p style={{ fontSize: 12, color: colors.inkSecondary, lineHeight: 1.5 }}>{p.desc.length > 78 ? p.desc.slice(0, 76) + '...' : p.desc}</p>
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: colors.blueDark, marginTop: 'auto' }}>
                  {isActive ? 'Viewing below' : 'Open preview'} <span aria-hidden="true">&rarr;</span>
                </div>
              </div>
            );
          })}
          {/* fifth tile fills the odd slot; sixth cell holds a quiet index label to match the reference's grid rhythm */}
          <div style={{
            border: `1px dashed ${colors.borderStrong}`, borderRadius: 12, padding: '20px 18px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 140,
          }}>
            <span style={{ fontSize: 11.5, color: colors.inkMuted, textAlign: 'center', lineHeight: 1.6 }}>
              Five tools.<br />One research practice.
            </span>
          </div>
        </div>

      </div>
    </Section>
  );
}

/* ---------------- BRIDGE ---------------- */
function Bridge() {
  return (
    <Section style={{ padding: '48px 0 44px' }}>
      <p style={{ fontSize: 18, lineHeight: 1.6, color: colors.ink, fontWeight: 400, maxWidth: 640 }}>
        {profile.bridgeText}
      </p>
    </Section>
  );
}

/* ---------------- RESEARCH (timeline) ---------------- */
function Research() {
  return (
    <Section id="research" wide style={{ paddingTop: 40, paddingBottom: 76 }}>
      <div style={{ maxWidth: 580, marginBottom: 48 }}>
        <Eyebrow>Research</Eyebrow>
        <h2 className="section-title" style={{ fontSize: 34, fontWeight: 800, marginTop: 16, marginBottom: 0, letterSpacing: '-0.025em', lineHeight: 1.15 }}>
          Studying how water moves through Bangladesh
        </h2>
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 19, top: 8, bottom: 8, width: 1.5, background: `linear-gradient(${colors.blue}, ${colors.border})` }} />
        {research.map((it, i) => <TimelineItem key={it.title} {...it} index={i + 1} isLast={i === research.length - 1} />)}
      </div>
    </Section>
  );
}

function TimelineItem({ title, status, desc, tags, index, isLast }) {
  return (
    <div style={{ display: 'flex', gap: 24, marginBottom: isLast ? 0 : 36, position: 'relative' }}>
      <div style={{ flexShrink: 0, width: 39, paddingTop: 2 }}>
        <div style={{
          width: 39, height: 39, borderRadius: '50%', background: colors.bg,
          border: `1.5px solid ${colors.blue}`, position: 'relative', zIndex: 1,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: colors.blueDark }}>{String(index).padStart(2, '0')}</span>
        </div>
      </div>
      <div style={{
        flex: 1, minWidth: 0, background: colors.bgCard, border: `1px solid ${colors.border}`,
        borderRadius: 10, padding: '22px 26px',
      }}>
        <div style={{ fontFamily: mono, fontSize: 11.5, color: colors.blueDark, marginBottom: 9, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>{status}</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, letterSpacing: '-0.01em', lineHeight: 1.3 }}>{title}</h3>
        <p style={{ fontSize: 14.5, color: colors.inkSecondary, lineHeight: 1.7, marginBottom: 14, maxWidth: 620 }}>{desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {tags.map(t => <span key={t} style={{ fontSize: 11, color: colors.blueDark, background: colors.blueTint, borderRadius: 3, padding: '3px 9px' }}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ---------------- PROJECT TILE ICONS ---------------- */
const TILE_ICONS = {
  drainage: (c) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="11" stroke={c} strokeWidth="1.6" /><path d="M15 8 L15 22 M9 15 L21 15" stroke={c} strokeWidth="1.6" strokeLinecap="round" /></svg>
  ),
  water: (c) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="6" y="13" width="18" height="9" rx="1.5" stroke={c} strokeWidth="1.6" /><circle cx="15" cy="9" r="3.5" stroke={c} strokeWidth="1.6" /></svg>
  ),
  nbs: (c) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M15 24 C15 24 8 18 8 12.5 C8 8.5 11 6 15 8.5 C19 6 22 8.5 22 12.5 C22 18 15 24 15 24Z" stroke={c} strokeWidth="1.6" strokeLinejoin="round" /></svg>
  ),
  culvert: (c) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="5" y="12" width="20" height="8" rx="1" stroke={c} strokeWidth="1.6" /><line x1="5" y1="20" x2="25" y2="20" stroke={c} strokeWidth="1.6" /><line x1="8" y1="12" x2="8" y2="8" stroke={c} strokeWidth="1.6" /><line x1="22" y1="12" x2="22" y2="8" stroke={c} strokeWidth="1.6" /></svg>
  ),
  esia: (c) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><rect x="6" y="6" width="8" height="8" rx="1" stroke={c} strokeWidth="1.6" /><rect x="16" y="6" width="8" height="8" rx="1" stroke={c} strokeWidth="1.6" /><rect x="6" y="16" width="8" height="8" rx="1" stroke={c} strokeWidth="1.6" /><rect x="16" y="16" width="8" height="8" rx="1" stroke={c} strokeWidth="1.6" /></svg>
  ),
};

/* ---------------- PROJECT DETAIL (expands below grid) ---------------- */
function ProjectDetail({ projectKey, onClose, detailRef }) {
  const meta = projects[projectKey];
  return (
    <Section innerRef={detailRef} style={{ paddingTop: 28, paddingBottom: 72 }} wide>
      <div style={{ border: `1px solid ${colors.border}`, borderRadius: 12, overflow: 'hidden', background: colors.bgCard }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, padding: '20px 24px', borderBottom: `1px solid ${colors.border}`, background: colors.blueTint }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
              <span style={{ fontFamily: mono, fontSize: 12, fontWeight: 700, color: colors.blueDark }}>{meta.num}</span>
              <h3 style={{ fontSize: 20, fontWeight: 700 }}>{meta.title}</h3>
            </div>
            <p style={{ fontSize: 13.5, color: colors.inkSecondary, lineHeight: 1.6, maxWidth: 560 }}>{meta.desc}</p>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: colors.inkSecondary, fontSize: 13, fontWeight: 600, flexShrink: 0, padding: 6 }}>
            Close &times;
          </button>
        </div>
        <div>
          {projectKey === 'drainage' && <DrainagePreview />}
          {projectKey === 'water' && <WaterNetworkPreview />}
          {projectKey === 'nbs' && <NbSPreview />}
          {projectKey === 'culvert' && <CulvertPreview />}
          {projectKey === 'esia' && <ESIAPreview />}
        </div>
      </div>
    </Section>
  );
}

function LockIcon({ size = 22, color = colors.inkMuted }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="5" y="11" width="14" height="9" rx="2" stroke={color} strokeWidth="1.8" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="1.3" fill={color} />
    </svg>
  );
}

function LockedOverlay({ label = 'Full results available on request' }) {
  return (
    <div className="lock-overlay" style={{
      position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.6)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, zIndex: 5,
    }}>
      <div style={{ background: '#fff', border: `1px solid ${colors.border}`, borderRadius: 6, padding: '13px 18px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
        <LockIcon size={15} />
        <span style={{ fontSize: 12, fontWeight: 600, color: colors.ink }}>{label}</span>
      </div>
    </div>
  );
}

function MiniReadout({ label, value, locked }) {
  return (
    <div style={{ border: `1px solid ${colors.border}`, borderRadius: 5, padding: '10px 12px', background: colors.bg }}>
      <div style={{ fontSize: 10.5, color: colors.inkSecondary, marginBottom: 3 }}>{label}</div>
      <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: locked ? colors.inkMuted : colors.ink }}>{value}</div>
    </div>
  );
}

/* ---------------- Drainage preview ---------------- */
function DrainagePreview() {
  const [diameterMM, setDiameterMM] = useState(750);
  const capacity = useMemo(() => {
    const D = diameterMM / 1000;
    const slope = 0.0129, n = 0.013, fillRatio = 0.75;
    const theta = 2 * Math.acos(1 - 2 * fillRatio);
    const A = (D * D / 8) * (theta - Math.sin(theta));
    const P = (D / 2) * theta;
    const R = A / P;
    return (1 / n) * A * Math.pow(R, 2 / 3) * Math.pow(slope, 0.5);
  }, [diameterMM]);
  const demand = 1.263;
  const ratio = capacity / demand;
  const status = ratio >= 1.15 ? 'ok' : ratio >= 1 ? 'warn' : 'bad';
  const statusColor = status === 'ok' ? colors.green : status === 'warn' ? colors.amber : colors.red;

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
          <span style={{ fontWeight: 600 }}>Pipe diameter</span>
          <span style={{ fontFamily: mono, color: colors.blueDark, fontWeight: 700 }}>{diameterMM}mm</span>
        </div>
        <input type="range" min={450} max={1500} step={50} value={diameterMM} onChange={e => setDiameterMM(parseFloat(e.target.value))} style={{ width: '100%' }} />
      </div>

      <svg viewBox="0 0 700 120" style={{ width: '100%', height: 'auto', marginBottom: 16 }}>
        <line x1="90" y1="65" x2="610" y2="65" stroke={colors.border} strokeWidth="3" />
        <g transform="translate(20,35)">
          <rect width="100" height="60" rx="3" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
          <text x="50" y="20" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>catchment</text>
          <text x="50" y="40" textAnchor="middle" fontSize="12" fontWeight="800">8.0 ha</text>
        </g>
        <path d="M 130 65 L 145 60 L 145 70 Z" fill={colors.ink} />
        <g transform="translate(260,27)">
          <rect width="180" height="76" rx="3" fill="#fff" stroke={statusColor} strokeWidth="2" />
          <text x="90" y="18" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>drain</text>
          <text x="90" y="40" textAnchor="middle" fontSize="15" fontWeight="800" fill={statusColor}>{capacity.toFixed(2)} m3/s</text>
          <text x="90" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={statusColor}>{status === 'ok' ? 'adequate' : status === 'warn' ? 'near capacity' : 'insufficient'}</text>
        </g>
        <path d="M 470 65 L 485 60 L 485 70 Z" fill={colors.ink} />
        <g transform="translate(560,35)">
          <circle cx="30" cy="30" r="28" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
          <text x="30" y="27" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>outfall</text>
          <text x="30" y="40" textAnchor="middle" fontSize="10" fontWeight="700">2.0m</text>
        </g>
      </svg>

      <div style={{ position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <MiniReadout label="Weighted C" value="0.66" />
          <MiniReadout label="Capacity / demand" value={ratio.toFixed(2)} />
          <MiniReadout label="Velocity, freeboard, full breakdown" value="..." locked />
        </div>
        <LockedOverlay />
      </div>
    </div>
  );
}

/* ---------------- Water Supply Network preview ---------------- */
function WaterNetworkPreview() {
  const [households, setHouseholds] = useState(50);

  const result = useMemo(() => {
    const peoplePerHH = 4.5;
    const demandLpcd = 130;
    const peakFactor = 1.8;
    const population = households * peoplePerHH;
    const avgDemandM3d = (population * demandLpcd) / 1000;
    const peakLps = (avgDemandM3d * peakFactor * 1000) / 86400;

    const diameterMM = 100, lengthM = 300, C = 150;
    const D = diameterMM / 1000;
    const Q = peakLps / 1000;
    const A = Math.PI * D * D / 4;
    const V = Q / A;
    const hf = (10.67 * lengthM * Math.pow(Q, 1.852)) / (Math.pow(C, 1.852) * Math.pow(D, 4.87));
    return { population, peakLps, V, hf };
  }, [households]);

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
          <span style={{ fontWeight: 600 }}>Households served</span>
          <span style={{ fontFamily: mono, color: colors.blueDark, fontWeight: 700 }}>{households}</span>
        </div>
        <input type="range" min={10} max={150} step={5} value={households} onChange={e => setHouseholds(parseFloat(e.target.value))} style={{ width: '100%' }} />
      </div>

      <svg viewBox="0 0 700 110" style={{ width: '100%', height: 'auto', marginBottom: 16 }}>
        <line x1="80" y1="55" x2="620" y2="55" stroke={colors.border} strokeWidth="3" />
        <g transform="translate(20,25)">
          <rect width="90" height="60" rx="3" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
          <text x="45" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>reservoir</text>
          <text x="45" y="42" textAnchor="middle" fontSize="10" fontWeight="700">source</text>
        </g>
        <path d="M 120 55 L 135 50 L 135 60 Z" fill={colors.ink} />
        <g transform="translate(280,20)">
          <rect width="140" height="70" rx="3" fill="#fff" stroke={colors.blue} strokeWidth="2" />
          <text x="70" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>main + junction</text>
          <text x="70" y="38" textAnchor="middle" fontSize="13" fontWeight="800" fill={colors.blueDark}>{result.peakLps.toFixed(2)} L/s</text>
          <text x="70" y="56" textAnchor="middle" fontSize="9.5" fill={colors.inkSecondary}>V {result.V.toFixed(2)} m/s</text>
        </g>
        <path d="M 460 55 L 475 50 L 475 60 Z" fill={colors.ink} />
        <g transform="translate(560,25)">
          <rect width="90" height="60" rx="3" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
          <text x="45" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>households</text>
          <text x="45" y="42" textAnchor="middle" fontSize="12" fontWeight="800">{households}</text>
        </g>
      </svg>

      <div style={{ position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <MiniReadout label="Population served" value={Math.round(result.population)} />
          <MiniReadout label="Velocity" value={result.V.toFixed(2) + ' m/s'} />
          <MiniReadout label="Headloss, full network breakdown" value="..." locked />
        </div>
        <LockedOverlay />
      </div>
    </div>
  );
}

/* ---------------- NbS preview ---------------- */
function NbSPreview() {
  const facilities = [
    { key: 'conventional', label: 'Conventional', color: colors.inkMuted },
    { key: 'permeable', label: 'Permeable pavement', color: '#8A6A44' },
    { key: 'rain_garden', label: 'Rain garden', color: colors.green },
    { key: 'bioswale', label: 'Bioswale', color: '#5A8A5E' },
  ];
  const [selected, setSelected] = useState('permeable');

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {facilities.map(f => (
          <button key={f.key} onClick={() => setSelected(f.key)} className="rc-btn" style={{
            padding: '8px 14px', fontSize: 11.5, fontWeight: 700, borderRadius: 4, cursor: 'pointer',
            border: `1.5px solid ${selected === f.key ? f.color : colors.border}`,
            background: selected === f.key ? f.color : '#fff',
            color: selected === f.key ? '#fff' : colors.ink,
          }}>{f.label}</button>
        ))}
      </div>

      <div style={{ position: 'relative' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.ink}` }}>
              <th style={{ textAlign: 'left', padding: '8px 10px', fontSize: 11 }}>Scenario</th>
              <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>Peak reduction</th>
              <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>Storage</th>
              <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>Infiltration</th>
              <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>To conventional drain</th>
            </tr>
          </thead>
          <tbody>
            {facilities.map(f => (
              <tr key={f.key} style={{ borderBottom: `1px solid ${colors.border}`, background: f.key === selected ? colors.blueTint : 'transparent' }}>
                <td style={{ padding: '9px 10px', fontSize: 12, fontWeight: 700 }}>
                  <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: f.color, marginRight: 7 }} />
                  {f.label}
                </td>
                <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
                <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
                <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
                <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
              </tr>
            ))}
          </tbody>
        </table>
        <LockedOverlay label="Full comparison table available on request" />
      </div>
    </div>
  );
}

/* ---------------- Culvert preview ---------------- */
function CulvertPreview() {
  const sizes = [900, 1200, 1500];
  const [selected, setSelected] = useState(1200);
  const verdicts = {
    900: { label: 'Insufficient', color: colors.red },
    1200: { label: 'Optimal', color: colors.green },
    1500: { label: 'Adequate, oversized', color: colors.amber },
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        {sizes.map(s => (
          <button key={s} onClick={() => setSelected(s)} className="rc-btn" style={{
            flex: 1, padding: '14px 10px', borderRadius: 5, cursor: 'pointer', textAlign: 'center',
            border: `1.5px solid ${selected === s ? verdicts[s].color : colors.border}`,
            background: selected === s ? `${verdicts[s].color}14` : '#fff',
          }}>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700 }}>{s}mm</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: verdicts[s].color, marginTop: 6 }}>{verdicts[s].label}</div>
          </button>
        ))}
      </div>
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <MiniReadout label="Capacity" value="..." locked />
          <MiniReadout label="Headwater" value="..." locked />
          <MiniReadout label="Relative cost, scour, freeboard" value="..." locked />
        </div>
        <LockedOverlay label="Full hydraulic breakdown available on request" />
      </div>
    </div>
  );
}

/* ---------------- ESIA preview ---------------- */
function ESIAPreview() {
  const factors = [
    { id: 'protected', label: 'Protected area / mangrove proximity', lik: 3, sev: 4 },
    { id: 'resettlement', label: 'Involuntary resettlement', lik: 3, sev: 4 },
    { id: 'water', label: 'Alters natural water body', lik: 3, sev: 3 },
    { id: 'air', label: 'Construction air emissions', lik: 3, sev: 2 },
  ];
  const [checked, setChecked] = useState({ protected: true, resettlement: true });
  const toggle = (id) => setChecked(c => ({ ...c, [id]: !c[id] }));
  const active = factors.filter(f => checked[f.id]);
  const maxScore = active.length ? Math.max(...active.map(f => f.lik * f.sev)) : 0;
  const level = maxScore === 0 ? null : maxScore <= 2 ? { label: 'Low', color: colors.green } : maxScore <= 6 ? { label: 'Moderate', color: colors.amber } : maxScore <= 10 ? { label: 'Substantial', color: colors.amber } : { label: 'High', color: colors.red };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, marginBottom: 20 }}>
        {factors.map(f => (
          <label key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px', cursor: 'pointer', borderBottom: `1px solid ${colors.border}` }}>
            <input type="checkbox" checked={!!checked[f.id]} onChange={() => toggle(f.id)} />
            <span style={{ fontSize: 12.5, flex: 1 }}>{f.label}</span>
          </label>
        ))}
      </div>

      <div style={{ textAlign: 'center', padding: '18px 0', border: `1px solid ${colors.border}`, borderRadius: 6, marginBottom: 16, background: colors.bg }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: level ? level.color : colors.inkMuted }}>{level ? level.label : 'Select factors above'}</div>
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: colors.inkSecondary, marginBottom: 8 }}>Mitigation & monitoring register</div>
        <div style={{ height: 70, border: `1px solid ${colors.border}`, borderRadius: 5, background: '#fff' }} />
        <LockedOverlay label="Full risk matrix & mitigation register available on request" />
      </div>
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <Section id="about" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 36 }}>
        <Portrait size={104} />
        <div style={{ flex: 1, minWidth: 280, maxWidth: 560 }}>
          <Eyebrow>About</Eyebrow>
          <h2 className="section-title" style={{ fontSize: 32, fontWeight: 800, marginTop: 16, marginBottom: 18, letterSpacing: '-0.025em' }}>Background</h2>
          {profile.aboutParagraphs.map((p, i) => (
            <p key={i} style={{ fontSize: 15, color: colors.inkSecondary, lineHeight: 1.75, marginBottom: i < profile.aboutParagraphs.length - 1 ? 16 : 0 }}>{p}</p>
          ))}
        </div>
      </div>
      <div>
        <div style={{ marginBottom: 16, fontSize: 13, fontWeight: 700 }}>Applied skills</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 24 }}>
          {profile.skills.map(s => <SkillGroup key={s.label} {...s} />)}
        </div>
      </div>
    </Section>
  );
}

function Portrait({ size = 104 }) {
  const [failed, setFailed] = useState(false);
  return (
    <div style={{ flexShrink: 0, width: size, height: size, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${colors.blueTint}`, background: colors.bgCard }}>
      {!failed ? (
        <img
          src={profile.photo}
          alt={profile.name}
          onError={() => setFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.32, fontWeight: 700, color: colors.blueDark }}>
          {profile.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
        </div>
      )}
    </div>
  );
}

function SkillGroup({ label, items }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 10, color: colors.inkSecondary }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        {items.map(it => <span key={it} style={{ fontSize: 12, border: `1px solid ${colors.border}`, borderRadius: 4, padding: '5px 10px', background: colors.bgCard }}>{it}</span>)}
      </div>
    </div>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  return (
    <Section id="contact" style={{ paddingTop: 8, paddingBottom: 80 }} wide>
      <div style={{ background: colors.black, borderRadius: 16, padding: '48px 44px', position: 'relative', overflow: 'hidden' }}>
        <svg width="220" height="220" viewBox="0 0 220 220" style={{ position: 'absolute', bottom: -70, right: -70, opacity: 0.4 }} aria-hidden="true">
          <circle cx="110" cy="110" r="50" fill="none" stroke="#2E3340" strokeWidth="1" />
          <circle cx="110" cy="110" r="80" fill="none" stroke="#2E3340" strokeWidth="1" />
          <circle cx="110" cy="110" r="110" fill="none" stroke="#2E3340" strokeWidth="1" />
        </svg>
        <div style={{ position: 'relative', maxWidth: 520 }}>
          <Eyebrow light>Contact</Eyebrow>
          <h2 className="section-title" style={{ fontSize: 30, fontWeight: 800, marginTop: 16, marginBottom: 16, letterSpacing: '-0.025em', color: '#F4F5F7' }}>Get in touch</h2>
          <p style={{ fontSize: 14.5, color: '#B7BCC9', lineHeight: 1.7, marginBottom: 22 }}>
            For full access to the dashboards, research collaboration, or consulting inquiries,
            reach out directly.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <a href={`mailto:${profile.email}`} style={{ fontSize: 16, fontWeight: 600, color: colors.blue }}>{profile.email}</a>
            <span style={{ color: '#4A5062' }}>&middot;</span>
            <span style={{ fontSize: 16, fontWeight: 600, color: '#AEC0F5' }}>{profile.location}</span>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${colors.border}`, padding: '24px 0' }}>
      <div className="container-wide" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span style={{ fontSize: 12, color: colors.inkMuted }}>{profile.name}</span>
        <span style={{ fontSize: 12, color: colors.inkMuted }}>{profile.location}</span>
      </div>
    </footer>
  );
}
