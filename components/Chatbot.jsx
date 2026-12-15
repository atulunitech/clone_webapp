"use client";

import { useEffect, useRef, useState } from "react";

const STOP = new Set(["the", "and", "for", "are", "you", "your", "what", "how", "can", "is", "a", "an", "of", "to", "in", "on", "do", "does", "where", "who", "with", "me", "my", "it", "this", "that", "about", "i"]);

function words(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
}

const SMALL_TALK = [
  { test: /^(hi|hii+|hello|hey+|hola|namaste|good (morning|afternoon|evening))\b/, reply: "Hello! How can I help you today?" },
  { test: /how are you|how r u|how('?s| is) it going|how do you do/, reply: "I'm doing well, thank you for asking! How can I help you?" },
  { test: /\b(thanks|thank you|thx|cheers)\b/, reply: "You're welcome! Is there anything else I can help you with?" },
  { test: /\b(bye|goodbye|see you|good night)\b/, reply: "Goodbye! Have a great day." },
  { test: /who are you|your name|what are you|are you (a )?(bot|robot|human)/, reply: "I'm the website assistant. I can answer questions about this site." },
  { test: /\b(help|what can you do)\b/, reply: "I can answer questions about this site. Pick a suggested question below, or type your own." },
];

function smallTalk(text) {
  const t = text.toLowerCase().trim();
  const hit = SMALL_TALK.find((r) => r.test.test(t));
  return hit ? hit.reply : null;
}

function findAnswer(text, suggestions, fallback) {
  const talk = smallTalk(text);
  if (talk) return talk;
  const q = new Set(words(text));
  let best = null;
  let bestScore = 0;
  for (const s of suggestions) {
    const score = words(s.question).filter((w) => q.has(w)).length;
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best ? best.answer : fallback;
}

export default function Chatbot({ config }) {
  const { greeting, fallback, suggestions = [] } = config;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (open && messages.length === 0) setMessages([{ from: "bot", text: greeting }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function ask(text, answer) {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [...m, { from: "user", text: q }]);
    setTyping(true);
    const reply = answer ?? findAnswer(q, suggestions, fallback);
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: reply }]);
      setTyping(false);
    }, 450);
  }

  return (
    <>
      <button
        type="button"
        className="fab"
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5h16v11H9l-5 4z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="9" cy="10.5" r="1.2" fill="#fff" />
            <circle cx="12" cy="10.5" r="1.2" fill="#fff" />
            <circle cx="15" cy="10.5" r="1.2" fill="#fff" />
          </svg>
        )}
      </button>

      {open && (
        <section className="panel" role="dialog" aria-label="Website assistant">
          <header className="head">
            <span>Website assistant</span>
          </header>

          <div className="msgs">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>{m.text}</div>
            ))}
            {typing && <div className="typing">Typing…</div>}
            <div ref={endRef} />
          </div>

          <div className="chips">
            {suggestions.map((s, i) => (
              <button key={i} type="button" className="chip" onClick={() => ask(s.question, s.answer)}>
                {s.question}
              </button>
            ))}
          </div>

          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
              setInput("");
            }}
          >
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question…" aria-label="Your question" />
            <button type="submit" disabled={!input.trim()}>Send</button>
          </form>
        </section>
      )}

      <style jsx>{`
        .fab {
          position: fixed;
          right: 24px;
          bottom: 24px;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 0;
          background: #e30613;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 60;
        }
        .fab:hover { background: #b81e25; }
        .panel {
          position: fixed;
          right: 24px;
          bottom: 92px;
          width: 360px;
          max-width: calc(100vw - 32px);
          height: 480px;
          max-height: calc(100vh - 120px);
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 60;
          font-family: "Georama", Arial, Helvetica, sans-serif;
          font-stretch: semi-expanded;
          animation: slideUp 0.25s ease-out;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }
        .head {
          background: #222120;
          color: #fff;
          padding: 14px 16px;
          font-weight: 600;
          font-size: 0.9375rem;
        }
        .msgs {
          flex: 1;
          overflow-y: auto;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: #f6f6f6;
        }
        .msg {
          max-width: 84%;
          padding: 9px 12px;
          border-radius: 12px;
          font-size: 0.875rem;
          line-height: 1.45;
          white-space: pre-wrap;
        }
        .bot {
          align-self: flex-start;
          background: #fff;
          color: #222;
          border: 1px solid #e5e5e5;
          border-bottom-left-radius: 4px;
        }
        .user {
          align-self: flex-end;
          background: #e30613;
          color: #fff;
          border-bottom-right-radius: 4px;
        }
        .typing { color: #888; font-size: 0.8125rem; font-style: italic; }
        .chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 10px 14px;
          border-top: 1px solid #eee;
          background: #fff;
          max-height: 120px;
          overflow-y: auto;
        }
        .chip {
          border: 1px solid #e30613;
          color: #e30613;
          background: #fff;
          border-radius: 16px;
          padding: 5px 10px;
          font: inherit;
          font-size: 0.8125rem;
          cursor: pointer;
          text-align: left;
        }
        .chip:hover { background: #e30613; color: #fff; }
        .form {
          display: flex;
          gap: 8px;
          padding: 10px 14px;
          border-top: 1px solid #eee;
          background: #fff;
        }
        .form input {
          flex: 1;
          min-width: 0;
          border: 1px solid #ccc;
          border-radius: 6px;
          padding: 8px 10px;
          font: inherit;
          font-size: 0.875rem;
        }
        .form button {
          background: #e30613;
          color: #fff;
          border: 0;
          border-radius: 6px;
          padding: 0 14px;
          font: inherit;
          cursor: pointer;
        }
        .form button:disabled { opacity: 0.5; cursor: default; }
        @media (max-width: 560px) {
          .fab { right: 16px; bottom: 16px; }
          .panel { right: 16px; bottom: 84px; }
        }
      `}</style>
    </>
  );
}
