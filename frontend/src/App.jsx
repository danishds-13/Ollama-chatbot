import { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        message: input,
      });

      const botMsg = {
        role: "bot",
        text: res.data.response,
        type: res.data.type,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Error connecting to backend" },
      ]);
    }

    setInput("");
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* Sidebar */}
      <div style={{ width: "250px", background: "#111", color: "#fff", padding: "10px" }}>
        <h3>DevOps AI</h3>
        <button onClick={() => setInput("check cpu")}>CPU</button>
        <button onClick={() => setInput("check disk")}>Disk</button>
        <button onClick={() => setInput("show pods")}>Pods</button>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h2>Local AI Assistant</h2>

        <div style={{ height: "70%", overflowY: "scroll", border: "1px solid #ccc", padding: "10px" }}>
          {messages.map((m, i) => (
            <div key={i}>
              <b>{m.role}:</b> {m.text}
            </div>
          ))}
        </div>

        <div style={{ marginTop: "10px" }}>
          <input
            style={{ width: "70%", padding: "10px" }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;