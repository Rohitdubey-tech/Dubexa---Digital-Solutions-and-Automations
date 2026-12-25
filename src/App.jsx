import { useState } from "react";
import Header from "./components/Header.jsx";
import ChatDemo from "./components/ChatDemo.jsx";
import Journey from "./components/Journey.jsx";
import Samples from "./components/Samples.jsx";
import Contact from "./components/Contact.jsx";
import { services, steps, questions, contact } from "./data.js";

export default function App() {
  const [need, setNeed] = useState(services[0].need);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="hero" id="top">
          <div>
            <h1>Look good online. <em>Reply on time.</em></h1>
            <p className="lead">Dubexa builds websites, manages social media and automates everyday customer replies for small businesses.</p>
            <div className="actions"><a className="btn" href="#contact">Start a project</a><a className="link" href="#samples">See our work</a></div>
            <p className="facts">Websites from {services[0].price}. The first 15-minute call is free.</p>
          </div>
          <Journey />
        </section>

        <Samples />

        <section id="content" className="wrap block content">
          <div className="content-copy">
            <h2>Posts and reels, planned for you</h2>
            <p className="sub">We made these for our own page. Yours would use your colours, your photos and your customers' questions.</p>
            <a className="link" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener noreferrer">Follow @{contact.instagram}</a>
          </div>
          <video className="reel" controls playsInline preload="none" poster="/assets/reel-poster.webp" width="720" height="1280" aria-label="Sample reel showing an automatic WhatsApp reply"><source src="/assets/reel.mp4" type="video/mp4" /></video>
          <div className="posts" tabIndex={0} role="group" aria-label="Sample carousel posts">
            <img src="/assets/post-1.webp" width="720" height="900" loading="lazy" alt="Carousel post: We are Dubexa" />
            <img src="/assets/post-2.webp" width="720" height="900" loading="lazy" alt="Carousel post: We build websites" />
            <img src="/assets/post-5.webp" width="720" height="900" loading="lazy" alt="Carousel post: What you can expect" />
          </div>
        </section>

        <section id="automation" className="auto"><div className="wrap auto-in">
          <div><h2>Try an automatic reply</h2><p className="sub">Customers ask the same things every day. Tap a question and see how quickly they could get an answer, even when you're closed.</p>
            <a className="link" href="#contact" onClick={() => setNeed("Automation")}>Set this up for my business</a></div>
          <ChatDemo />
        </div></section>

        <section id="services" className="wrap block">
          <h2>Services and prices</h2>
          <p className="sub">Launch prices are for our first three clients. You get the full price in writing before any work starts.</p>
          <div className="rows">
            {services.map((s) => (
              <article key={s.id}>
                <h3>{s.name}</h3>
                <div><p>{s.text}</p><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul><p className="note">{s.note}</p></div>
                <div className="price"><b>{s.price}</b><span>{s.unit}</span><span>{s.later}</span>
                  <a className="btn ghost" href="#contact" onClick={() => setNeed(s.need)} aria-label={`Choose ${s.name}`}>Choose this</a></div>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="wrap block">
          <h2>How it works</h2>
          <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        <section className="founder"><div className="wrap founder-in">
          <img src="/assets/icon.webp" alt="" loading="lazy" width="430" height="440" />
          <div><h2>You work directly with the founder</h2><p>I'm Rohit Dubey. I started Dubexa to help small businesses look professional online and save time every day. When you message Dubexa, you talk to the person doing the work.</p></div>
        </div></section>

        <section id="questions" className="wrap block faq-grid">
          <h2>Questions</h2>
          <div className="faq">{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>

        <Contact need={need} setNeed={setNeed} />
      </main>
      <footer className="wrap">
        <span>© 2026 Dubexa. Digital Solutions &amp; Automation.</span><span>Build. Automate. <em>Evolve.</em></span>
      </footer>
    </>
  );
}
