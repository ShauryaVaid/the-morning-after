"use client";

import { useState } from "react";

interface Message {
  sender: "user" | "doug";
  text: string;
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "doug",
      text: "Hi! I'm Doug 👋\nHow can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "doug",
          text: "This is a demo reply. Later I'll connect to the AI backend.",
        },
      ]);
    }, 700);
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Messages */}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: "8px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                msg.sender === "user"
                  ? "flex-end"
                  : "flex-start",

              marginBottom: "18px",
            }}
          >
            <div
              style={{
                maxWidth: "72%",

                padding: "16px 20px",

                borderRadius: "18px",

                whiteSpace: "pre-wrap",

                lineHeight: "26px",

                background:
                  msg.sender === "user"
                    ? "linear-gradient(135deg,#5b76ff,#7d4cff)"
                    : "rgba(255,255,255,.06)",

                border:
                  "1px solid rgba(255,255,255,.08)",

                color: "white",

                fontSize: "16px",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}

      <div
        style={{
          display: "flex",
          gap: "14px",
          marginTop: "18px",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Ask Doug anything..."

          style={{
            flex: 1,

            padding: "16px 18px",

            borderRadius: "18px",

            outline: "none",

            border: "1px solid rgba(255,255,255,.08)",

            background: "rgba(255,255,255,.05)",

            color: "white",

            fontSize: "16px",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            width: "70px",

            borderRadius: "18px",

            border: "none",

            cursor: "pointer",

            background:
              "linear-gradient(135deg,#5c76ff,#7858ff)",

            color: "white",

            fontSize: "18px",
          }}
        >
          ➜
        </button>
      </div>
    </div>
  );
}