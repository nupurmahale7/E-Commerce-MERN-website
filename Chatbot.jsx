import { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi 👋 I am your AI assistant. How can I help you?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
  if (!input.trim()) return;

  const userMsg = { from: "user", text: input };
  setMessages((prev) => [...prev, userMsg]);

  setInput("");

  try {
    const res = await fetch("http://localhost:5000/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { from: "bot", text: data.reply },
    ]);
  } catch {
    setMessages((prev) => [
      ...prev,
      { from: "bot", text: "AI is currently unavailable 🤖" },
    ]);
  }
};


  return (
    <>
      {/* Floating Button */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#000",
          color: "#fff",
          padding: "12px 16px",
          borderRadius: "50%",
          cursor: "pointer",
          fontSize: "20px",
          zIndex: 999,
        }}
      >
        🤖
      </div>

      {/* Chat Box */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            width: "300px",
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "10px",
            zIndex: 999,
          }}
        >
          <h4>AI Assistant</h4>

          <div
            style={{
              height: "200px",
              overflowY: "auto",
              border: "1px solid #ddd",
              padding: "8px",
              marginBottom: "8px",
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  textAlign: m.from === "bot" ? "left" : "right",
                  marginBottom: "6px",
                }}
              >
                <span
                  style={{
                    background: m.from === "bot" ? "#eee" : "#000",
                    color: m.from === "bot" ? "#000" : "#fff",
                    padding: "6px 10px",
                    borderRadius: "8px",
                    display: "inline-block",
                  }}
                >
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            style={{ width: "100%", padding: "6px" }}
          />
          <button
            onClick={sendMessage}
            style={{ width: "100%", marginTop: "6px" }}
          >
            Send
          </button>
        </div>
      )}
    </>
  );
}

