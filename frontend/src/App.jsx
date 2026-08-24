import { useState } from "react";
import "./App.css";

function App() {
  const [userName, setUserName] = useState("");
  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startChat = () => {
    if (!userName.trim()) {
      setError("Please enter your name.");
      return;
    }

    setError("");
    setStarted(true);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const currentMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: currentMessage,
      },
    ]);

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName,
          message: currentMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: data.data.response,
        },
      ]);
    } catch (error) {
      setError(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  if (!started) {
    return (
      <div className="app">
        <div className="welcome-card">
          <div className="icon">🤖</div>

          <h1>AI Customer Support</h1>

          <p>
            Welcome! Please enter your name to start a conversation.
          </p>

          <input
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={startChat}>Start Chat</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="chat-container">
        <div className="chat-header">
  <div>
    <h1>AI Customer Support</h1>
    <p>Hello, {userName} 👋</p>
  </div>

  <button
    className="clear-button"
    onClick={() => setMessages([])}
  >
    Clear Chat
  </button>
</div>
<div className="quick-actions">
  <button onClick={() => setMessage("I have a problem with my order")}>
    📦 Order Issue
  </button>

  <button onClick={() => setMessage("I need help with a refund")}>
    💰 Refund
  </button>

  <button onClick={() => setMessage("I have a payment problem")}>
    💳 Payment
  </button>

  <button onClick={() => setMessage("I cannot login to my account")}>
    🔐 Login
  </button>
</div>
        <div className="messages">
          {messages.length === 0 && (
            <div className="empty-message">
              <span>🤖</span>
              <p>How can I help you today?</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${
                msg.sender === "user" ? "user-message" : "ai-message"
              }`}
            >
              <strong>
                {msg.sender === "user" ? userName : "AI Assistant"}
              </strong>

              <p>{msg.text}</p>
            </div>
          ))}

          {loading && (
            <div className="message ai-message">
              <strong>AI Assistant</strong>
              <p>Typing...</p>
            </div>
          )}
        </div>

        {error && <div className="error-box">{error}</div>}

        <div className="input-area">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            disabled={loading}
          />

          <button onClick={sendMessage} disabled={loading}>
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
