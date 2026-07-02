"use client";

import { useState } from "react";
import { chatMessageStream } from "../services/api";
import { usePipelineStore } from "../store/usePipelineStore";

interface Message {
  sender: "user" | "doug";
  text: string;
  metadata?: any;
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "doug",
      text: "Hi! I'm Doug 👋\nHow can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const { reset, setField } = usePipelineStore.getState();
    reset();
    setField("isStreaming", true);
    
    setMessages((prev) => [...prev, { sender: "doug", text: "" }]);

    try {
      await chatMessageStream(userMessage.text, "default_session", (event) => {
        if (event.type === "status") {
          setField("status", event.data);
        } else if (event.type === "intent") {
          setField("intent", event.data);
        } else if (event.type === "plan") {
          setField("plan", event.data);
        } else if (event.type === "memory_retrieved") {
          setField("memory_retrieved", event.data);
        } else if (event.type === "recovery_score") {
          setField("recovery_score", event.data);
        } else if (event.type === "chunk") {
          setMessages((prev) => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage.sender === "doug") {
                lastMessage.text += event.data;
            }
            return newMessages;
          });
        } else if (event.type === "done") {
          setField("isStreaming", false);
          setLoading(false);
          setMessages((prev) => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage.sender === "doug") {
                lastMessage.metadata = event.data.metadata;
            }
            return newMessages;
          });
        }
      });
    } catch (err) {
      console.error(err);
      setMessages((prev) => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        lastMessage.text = "Sorry, I had trouble connecting to my memory graph.";
        return newMessages;
      });
      setLoading(false);
    } finally {
      setField("isStreaming", false);
    }
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "16px",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: "8px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                msg.sender === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                maxWidth: "80%",
                padding: "14px 18px",
                borderRadius: "24px",
                borderBottomRightRadius: msg.sender === "user" ? "6px" : "24px",
                borderBottomLeftRadius: msg.sender === "doug" ? "6px" : "24px",
                whiteSpace: "pre-wrap",
                lineHeight: "1.5",
                background:
                  msg.sender === "user"
                    ? "linear-gradient(135deg, #007AFF, #0056D6)"
                    : "#FFFFFF",
                border: "1px solid rgba(0, 0, 0, 0.03)",
                boxShadow: msg.sender === "user" 
                    ? "0 10px 20px rgba(0, 122, 255, 0.2)" 
                    : "0 8px 24px rgba(0, 0, 0, 0.06)",
                color: msg.sender === "user" ? "white" : "#1F2937",
                fontSize: "14px",
                fontWeight: 500,
                letterSpacing: "0.2px",
                animation: "fadeIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                padding: "14px 18px",
                borderRadius: "24px",
                borderBottomLeftRadius: "6px",
                background: "#FFFFFF",
                border: "1px solid rgba(0, 0, 0, 0.03)",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)",
                color: "#9CA3AF",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                animation: "fadeIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              }}
            >
              <span className="dot-typing">Processing...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Message Doug..."
          style={{
            flex: 1,
            padding: "16px 20px",
            borderRadius: "24px",
            outline: "none",
            border: "1px solid rgba(0,0,0,0.05)",
            background: "#FFFFFF",
            color: "#1F2937",
            fontSize: "15px",
            fontWeight: 500,
            transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
          }}
          onFocus={(e) => {
            e.target.style.border = "1px solid rgba(0, 122, 255, 0.5)";
            e.target.style.transform = "scale(1.01)";
            e.target.style.boxShadow = "0 8px 24px rgba(0, 122, 255, 0.1)";
          }}
          onBlur={(e) => {
            e.target.style.border = "1px solid rgba(0,0,0,0.05)";
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.02)";
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            width: "56px",
            borderRadius: "24px",
            border: "none",
            cursor: loading || !input.trim() ? "not-allowed" : "pointer",
            background: loading || !input.trim() 
              ? "#E5E7EB" 
              : "linear-gradient(135deg, #007AFF, #0056D6)",
            color: loading || !input.trim() ? "#9CA3AF" : "white",
            fontSize: "20px",
            transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: loading || !input.trim() ? "none" : "0 8px 20px rgba(0, 122, 255, 0.3)"
          }}
          onMouseEnter={(e) => {
            if (!loading && input.trim()) e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            if (!loading && input.trim()) e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {loading ? "..." : "↑"}
        </button>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}