import React, { useEffect, useState } from "react";

const styleId = "chatbox-component-styles";

function ensureStyles() {
  if (document.getElementById(styleId)) return;
  const css = `
  .sc-wrapper{position:fixed;right:20px;bottom:20px;width:320px;background:#fff;border:1px solid #ddd;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,0.12);font-family:Arial,Helvetica,sans-serif;z-index:99999}
  .sc-header{padding:10px;background:#f5f5f5;border-bottom:1px solid #eee;font-weight:600}
  .sc-messages{height:220px;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:8px}
  .sc-msg{max-width:80%;padding:8px;border-radius:6px}
  .sc-msg.user{align-self:flex-end;background:#0b93f6;color:#fff}
  .sc-msg.bot{align-self:flex-start;background:#f1f1f1;color:#111}
  .sc-composer{display:flex;padding:10px;border-top:1px solid #eee;gap:8px}
  .sc-composer input{flex:1;padding:8px;border:1px solid #ddd;border-radius:4px}
  .sc-composer button{padding:8px 10px;border:none;background:#0b93f6;color:#fff;border-radius:4px;cursor:pointer}
  .sc-quick{display:flex;gap:6px;padding:8px}
  .sc-quick button{background:#e9efff;color:#0b56d6;padding:6px 8px;border-radius:4px;border:none;cursor:pointer;font-size:12px}
  `;
  const s = document.createElement("style");
  s.id = styleId;
  s.innerHTML = css;
  document.head.appendChild(s);
}

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    ensureStyles();
  }, []);

  function addMessage(text, sender) {
    setMessages((m) => [...m, { text, sender }]);
    setTimeout(() => {
      const el = document.querySelector(".sc-messages");
      if (el) el.scrollTop = el.scrollHeight;
    }, 10);
  }

  function handleSend() {
    const v = input.trim();
    if (!v) return;
    addMessage(v, "user");
    setInput("");
    setTimeout(() => addMessage(generateReply(v), "bot"), 350);
  }

  function generateReply(q) {
    q = q.toLowerCase();
    if (q.includes("trend"))
      return "Recent trends: AI/ML automation, remote/hybrid work, climate tech, fintech innovations, creator economy.";
    if (q.includes("business"))
      return "Business ideas: niche subscription services, B2B AI tooling, local delivery logistics, vertical SaaS for small retailers, sustainability consulting.";
    return "I can help with recent trends or business ideas—try one of the quick prompts.";
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0f1724",
      }}
    >
      <div
        className="sc-wrapper"
        aria-live="polite"
        style={{ maxWidth: 720, width: "90%" }}
      >
        <div className="sc-header">
          Ask about recent trends & business ideas
        </div>
        <div className="sc-messages">
          {messages.map((m, i) => (
            <div key={i} className={`sc-msg ${m.sender}`}>
              {m.text}
            </div>
          ))}
        </div>
        <div className="sc-quick">
          <button
            onClick={() => {
              setInput("recent trends");
              setTimeout(() => handleSend(), 50);
            }}
          >
            Recent trends
          </button>
          <button
            onClick={() => {
              setInput("business ideas");
              setTimeout(() => handleSend(), 50);
            }}
          >
            Business ideas
          </button>
        </div>
        <div className="sc-composer">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about recent trends or business ideas"
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}
