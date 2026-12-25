import { useRef, useState } from "react";
import { samples } from "../data.js";
const Art = ({ id }) => (
  <svg viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="92" fill="var(--a)" opacity=".14" />
    {id === "cafe" && <g fill="none" stroke="var(--a)" strokeWidth="9" strokeLinecap="round"><path d="M52 92h86v30a38 38 0 0 1-38 38h-10a38 38 0 0 1-38-38z" fill="var(--a)" /><path d="M140 100h9a16 16 0 0 1 0 32h-12M76 72c-9-12 9-17 0-31M102 72c-9-12 9-17 0-31" /></g>}
    {id === "bakery" && <g><path d="M100 34v24" stroke="var(--a)" strokeWidth="8" strokeLinecap="round" /><path d="M100 14c8 9 8 16 0 18-8-2-8-9 0-18z" fill="var(--a)" /><rect x="66" y="60" width="68" height="42" rx="8" fill="var(--b)" stroke="var(--a)" strokeWidth="8" /><rect x="44" y="102" width="112" height="54" rx="8" fill="var(--a)" /><path d="M44 116c0 16 19 16 19 0 0 16 18 16 18 0 0 16 19 16 19 0 0 16 19 16 19 0 0 16 18 16 18 0 0 16 19 16 19 0v-10H44z" fill="var(--b)" /><path d="M34 164h132" stroke="var(--a)" strokeWidth="8" strokeLinecap="round" /></g>}
    {id === "classes" && <g><path d="M100 62c-18-14-40-16-60-12v90c20-4 42-2 60 12 18-14 40-16 60-12V50c-20-4-42-2-60 12z" fill="var(--a)" /><path d="M100 62v90" stroke="var(--b)" strokeWidth="6" /><path d="M56 78c10-1 20 1 28 6M56 100c10-1 20 1 28 6M116 84c8-5 18-7 28-6M116 106c8-5 18-7 28-6" stroke="var(--b)" strokeWidth="5" strokeLinecap="round" fill="none" /></g>}
  </svg>
);
export const Site = ({ s, phone }) => (
  <div className={phone ? "site phone-site" : "site"}>
    <div className="site-nav"><b>{s.name}</b>{!phone && <span>Home</span>}{!phone && <span>Prices</span>}<span>Contact</span></div>
    <div className="site-hero"><div><p className="site-title">{s.title}</p><p>{s.text}</p><span className="site-btn">{s.cta}</span></div><Art id={s.id} /></div>
    <dl>{s.list.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
  </div>
);
export default function Samples() {
  const [i, setI] = useState(0), tabs = useRef([]), s = samples[i];
  const key = (e) => {
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: samples.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault(); const t = (n + samples.length) % samples.length; setI(t); tabs.current[t].focus();
  };
  return (
    <section id="samples" className="samples"><div className="wrap">
      <div className="samples-top"><div><h2>What could your website look like?</h2><p className="sub">Pick a business type. These are sample designs we made, not client projects.</p></div>
        <div className="tabs" role="tablist" aria-label="Business type" onKeyDown={key}>{samples.map((x, n) => <button key={x.id} ref={(el) => { tabs.current[n] = el; }} type="button" role="tab" id={`tab-${x.id}`} aria-controls="sample-panel" aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}>{x.tab}</button>)}</div></div>
      <div className="stage" id="sample-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} style={{ "--b": s.bg, "--i": s.ink, "--a": s.accent, "--o": s.on }}>
        <div className="browser"><div className="browser-bar"><i /><i /><i /><span>{s.url}</span></div><Site s={s} /></div>
        <div className="phone" aria-hidden="true"><Site s={s} phone /></div>
      </div>
    </div></section>
  );
}
