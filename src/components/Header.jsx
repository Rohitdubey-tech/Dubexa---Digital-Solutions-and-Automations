import { useEffect, useRef, useState } from "react";
const links = [["#samples", "Our work"], ["#services", "Services and prices"], ["#process", "How it works"], ["#questions", "Questions"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia("(min-width: 961px)"), close = () => setOpen(false);
    addEventListener("keydown", key); wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);
  return (
    <header className="bar">
      <a className="brand" href="#top" aria-label="Dubexa home"><img src="/assets/icon.webp" alt="" width="36" height="37" /><img className="word" src="/assets/wordmark.webp" alt="" width="126" height="18" /></a>
      <nav id="menu" className={open ? "open" : ""} aria-label="Main">{links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}</nav>
      <a className="btn small" href="#contact" onClick={() => setOpen(false)}>Start a project</a>
      <button ref={toggle} className="toggle" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
  );
}
