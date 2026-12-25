import { useEffect, useRef, useState } from "react";
const asks = [
  ["What are your prices?", "Thanks for messaging Sample Bakery!\nChocolate cake ₹450 for half a kg, cupcakes ₹60 each.\nWe open at 8 AM."],
  ["Can I order for tomorrow?", "Yes! Choose a cake on our order page and we'll confirm when we open at 8 AM."],
  ["Where are you?", "We're on Main Road, opposite the park.\nOpen 8 AM to 9 PM, closed on Mondays."],
];
const start = [{ me: false, text: "Hi, are you open now?" }, { me: true, text: "Hello! We're closed right now, but I can help. This is an automatic reply." }];
export default function ChatDemo() {
  const [chat, setChat] = useState(start), [busy, setBusy] = useState(false);
  const log = useRef(null), timer = useRef(0);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [chat, busy]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const ask = ([q, a]) => {
    if (busy) return;
    setChat((c) => [...c, { me: false, text: q }]); setBusy(true);
    timer.current = setTimeout(() => { setChat((c) => [...c, { me: true, text: a }]); setBusy(false); }, 700);
  };
  return (
    <div className="chat">
      <div className="chat-top"><span className="avatar" aria-hidden="true">S</span><div><strong>Sample Bakery</strong><small>Demo chat, 11:04 PM</small></div></div>
      <div className="log" ref={log} role="log" tabIndex={0} aria-label="Demo conversation">
        {chat.map((m, i) => <div key={i} className={`b ${m.me ? "out" : "in"}`}>{m.text}</div>)}
        {busy && <div className="b out typing" aria-hidden="true"><i /><i /><i /></div>}
      </div>
      <div className="asks"><p>Tap a question to see the automatic reply</p>{asks.map((a) => <button key={a[0]} type="button" aria-disabled={busy} onClick={() => ask(a)}>{a[0]}</button>)}</div>
    </div>
  );
}
