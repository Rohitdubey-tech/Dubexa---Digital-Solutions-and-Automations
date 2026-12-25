import { useEffect, useState } from "react";
import { samples } from "../data.js";
import { Site } from "./Samples.jsx";

const shop = samples.find((s) => s.id === "bakery");
const steps = [
  ["Sees your reel", "Social media"],
  ["Visits your website", "Website"],
  ["Gets a reply at 11 PM", "Automation"],
  ["Places an order", "You wake up to this"],
];
const Reel = () => (
  <div className="j-reel"><p className="j-user"><i>S</i>Sample Bakery</p><p className="j-title">How we make our chocolate cake</p><p className="j-cap">Order today, pick up tomorrow.</p>
    <svg viewBox="0 0 48 150" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"><path d="M24 38 9 23a9 9 0 0 1 15-10 9 9 0 0 1 15 10z" fill="#fff" /><path d="M8 62h32v24H22l-9 8v-8H8z" /><path d="M41 112 7 124l14 6 6 14z" /></svg></div>
);
const Chat = () => (
  <div className="j-chat"><p className="j-user"><i>S</i>Sample Bakery</p><p className="b in">Can I order a birthday cake for tomorrow?</p><p className="b out">Yes! Choose a cake here. We'll confirm at 8 AM.</p><p className="b in">Chocolate, 1 kg. Thanks!</p></div>
);
const Booking = () => (
  <div className="j-book"><p className="j-time">8:00</p><p className="j-day">Tuesday morning</p><div className="j-note"><b>New order</b><span>Chocolate cake, today at 5 PM</span></div><div className="j-note"><b>New order</b><span>12 cupcakes, Thursday at 12 PM</span></div></div>
);

export default function Journey() {
  const [i, setI] = useState(0), [play, setPlay] = useState(false);
  useEffect(() => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setPlay(true); }, []);
  useEffect(() => {
    if (!play) return;
    const t = setTimeout(() => setI((n) => (n + 1) % steps.length), 3600);
    return () => clearTimeout(t);
  }, [play, i]);
  return (
    <div className="journey">
      <div className="j-side">
        <p className="j-head">How a customer finds you</p>
        <ol>{steps.map(([t, d], n) => <li key={t}><button type="button" aria-current={n === i ? "step" : undefined} onClick={() => { setPlay(false); setI(n); }}><b>{t}</b><span>{d}</span></button></li>)}</ol>
        <button className="j-play" type="button" onClick={() => setPlay(!play)}>{play ? "Pause" : "Play"}</button>
      </div>
      <div className="j-phone" role="img" aria-label={`Sample phone screen: ${steps[i][0]}`}>
        <div className="j-screen" key={i} style={{ "--b": shop.bg, "--i": shop.ink, "--a": shop.accent, "--o": shop.on }}>
          {i === 0 && <Reel />}{i === 1 && <Site s={shop} phone />}{i === 2 && <Chat />}{i === 3 && <Booking />}
        </div>
      </div>
    </div>
  );
}
