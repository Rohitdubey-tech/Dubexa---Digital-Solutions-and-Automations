import { useRef, useState } from "react";
import { contact, needs } from "../data.js";
const wa = contact.whatsapp.replace(/\D/g, "");
export default function Contact({ need, setNeed }) {
  const [f, setF] = useState({ name: "", biz: "", phone: "", email: "", msg: "" }), [err, setErr] = useState({}), [status, setStatus] = useState("");
  const refs = { name: useRef(null), biz: useRef(null), phone: useRef(null), email: useRef(null) };
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: "" }); };
  const text = () => `Hi Dubexa! I'm ${f.name.trim()} from ${f.biz.trim()}.\nI need: ${need}\nPhone: ${f.phone.trim()}\nEmail: ${f.email.trim()}${f.msg.trim() ? `\n${f.msg.trim()}` : ""}`;
  const valid = () => {
    const e = {}; if (!f.name.trim()) e.name = "Please enter your name."; if (!f.biz.trim()) e.biz = "Please enter your business name.";
    const digits = f.phone.replace(/\D/g, "");
    if (!/^[+\d\s()-]+$/.test(f.phone.trim()) || digits.length < 10 || digits.length > 15) e.phone = "Please enter a phone number with at least 10 digits.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter an email like name@example.com.";
    setErr(e); const first = Object.keys(e)[0]; if (first) { setStatus(""); refs[first].current.focus(); } return !first;
  };
  const send = (e) => {
    e.preventDefault(); if (!valid()) return;
    if (wa) { window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text())}`, "_blank", "noopener"); setStatus("WhatsApp is opening. Press send there to reach us."); }
    else { window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(text())}`; setStatus(`Your email app should open. Press send there. If nothing opens, copy the message and send it to @${contact.instagram} on Instagram.`); }
  };
  const copy = async () => {
    if (!valid()) return;
    try { await navigator.clipboard.writeText(text()); setStatus(`Message copied. Paste it to @${contact.instagram} on Instagram or ${contact.email}.`); }
    catch { setStatus(`Copying didn't work. Please write to ${contact.email}.`); }
  };
  const field = (k, label, auto, type = "text") => (
    <div className="field"><label htmlFor={k}>{label}</label><input id={k} type={type} ref={refs[k]} value={f[k]} onChange={set(k)} autoComplete={auto} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-err` : undefined} />{err[k] && <p className="err" id={`${k}-err`}>{err[k]}</p>}</div>
  );
  return (
    <section id="contact" className="contact"><div className="wrap contact-in">
      <div><h2>Tell us about your business</h2><p className="sub">Fill in the form and we'll reply with a next step. The first 15-minute call is free.</p>
        <ul className="direct">
          {wa && <li><span>WhatsApp</span><a className="link" href={`https://wa.me/${wa}`}>+{wa}</a></li>}
          <li><span>Instagram</span><a className="link" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener noreferrer">@{contact.instagram}</a></li>
          <li><span>Email</span><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></li>
        </ul></div>
      <form onSubmit={send} noValidate>
        {field("name", "Your name", "name")}{field("biz", "Business name and city", "organization")}
        <div className="pair">{field("phone", "Phone or WhatsApp number", "tel", "tel")}{field("email", "Email", "email", "email")}</div>
        <div className="field"><label htmlFor="need">What do you need?</label><select id="need" value={need} onChange={(e) => setNeed(e.target.value)}>{needs.map((n) => <option key={n}>{n}</option>)}</select></div>
        <div className="field"><label htmlFor="msg">Anything else? <span>(optional)</span></label><textarea id="msg" rows="3" value={f.msg} onChange={set("msg")} /></div>
        <div className="actions"><button className="btn" type="submit">{wa ? "Send on WhatsApp" : "Send by email"}</button><button className="btn ghost" type="button" onClick={copy}>Copy message</button></div>
        <p className="status" role="status">{status}</p>
      </form>
    </div></section>
  );
}
