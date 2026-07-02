"use client";

import { useEffect, useRef, useState } from "react";
import { chatMessageStream } from "../services/api";
import { usePipelineStore } from "../store/usePipelineStore";
import { getOrCreateSessionId } from "../lib/session";
import { Brain, Send, ArrowRight, CornerDownLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Message {
  sender: "user" | "doug";
  text: string;
  metadata?: any;
  ts?: number;
}

const SUGGESTED = [
  "Where did I end up last night?",
  "What did I drink?",
  "Who was I with?",
  "Did I lose anything?",
  "What should I do right now?",
];

// Helper to parse Doug's explanation blocks
function parseDougResponse(text: string) {
  const brainMarker = "[DOUG'S BRAIN:";
  const idx = text.indexOf(brainMarker);
  if (idx !== -1) {
    const mainText = text.substring(0, idx).trim();
    let brainText = text.substring(idx + brainMarker.length).trim();
    if (brainText.endsWith("]")) {
      brainText = brainText.substring(0, brainText.length - 1).trim();
    }
    return { mainText, brainText };
  }
  return { mainText: text, brainText: null };
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "doug",
      text: "Morning… ☕\nYou look like you fought a parking meter and lost. I remember what you forgot. Talk to me — let's piece last night back together.",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text?: string) => {
    const messageText = (text ?? input).trim();
    if (!messageText || loading) return;

    const userMessage: Message = { sender: "user", text: messageText, ts: Date.now() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const { reset, setField } = usePipelineStore.getState();
    reset();
    setField("isStreaming", true);

    setMessages((prev) => [...prev, { sender: "doug", text: "", ts: Date.now() }]);

    try {
      await chatMessageStream(messageText, getOrCreateSessionId(), (event) => {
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
              lastMessage.metadata = event.data?.metadata;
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
        lastMessage.text = "Hmm. My memory database hit a bump. Let's try that again?";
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
        position: "relative",
      }}
    >
      {/* Messages Scroll Area */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {messages.map((msg, index) => {
          const isUser = msg.sender === "user";
          const parsed = isUser ? { mainText: msg.text, brainText: null } : parseDougResponse(msg.text);

          return (
            <div
              key={index}
              style={{
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
                justifyContent: isUser ? "flex-end" : "flex-start",
              }}
              className="animate-fadeIn"
            >
              {!isUser && (
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: "var(--grad-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    flexShrink: 0,
                    boxShadow: "0 6px 20px rgba(167, 108, 255, 0.4)",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}
                >
                  <Image
                    src="/doug.png"
                    alt="Doug"
                    width={38}
                    height={38}
                    style={{ borderRadius: 12, objectFit: "cover" }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      bottom: -2,
                      right: -2,
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: "var(--success)",
                      border: "2px solid #07060f",
                      boxShadow: "0 0 8px var(--success)",
                    }}
                  />
                </div>
              )}

              <div
                style={{
                  maxWidth: "75%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    padding: "16px 20px",
                    borderRadius: 22,
                    borderTopRightRadius: isUser ? 4 : 22,
                    borderTopLeftRadius: isUser ? 22 : 4,
                    whiteSpace: "pre-wrap",
                    lineHeight: 1.6,
                    fontSize: 14.5,
                    color: isUser ? "#FFFFFF" : "var(--text-primary)",
                    background: isUser
                      ? "var(--grad-primary)"
                      : "rgba(255, 255, 255, 0.035)",
                    border: isUser ? "1px solid rgba(255,255,255,0.18)" : "1px solid var(--glass-border)",
                    boxShadow: isUser
                      ? "var(--shadow-glow-purple)"
                      : "0 8px 32px rgba(0, 0, 0, 0.2)",
                    wordBreak: "break-word",
                  }}
                >
                  {parsed.mainText}

                  {msg.text === "" && loading && index === messages.length - 1 && (
                    <span className="typing-dots"><span /><span /><span /></span>
                  )}

                  {/* Inside-bubble brain explainability card */}
                  {parsed.brainText && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        marginTop: 14,
                        padding: 12,
                        borderRadius: 14,
                        background: "rgba(167, 108, 255, 0.08)",
                        border: "1px solid rgba(167, 108, 255, 0.22)",
                        fontSize: "12px",
                        color: "var(--text-secondary)",
                        display: "flex",
                        gap: 10,
                        alignItems: "flex-start",
                      }}
                    >
                      <Brain size={14} style={{ color: "var(--accent-purple)", marginTop: 2, flexShrink: 0 }} />
                      <div>
                        <span style={{ fontWeight: 700, color: "var(--accent-purple)", marginRight: 6 }}>
                          DOUG'S BRAIN (Cognee Graph Recall):
                        </span>
                        {parsed.brainText}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {loading && messages[messages.length - 1]?.text && (
          <div style={{ display: "flex", gap: 14, alignItems: "flex-end" }} className="animate-fadeIn">
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: "var(--grad-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                boxShadow: "0 6px 20px rgba(167, 108, 255, 0.4)",
              }}
            >
              <Image
                src="/doug.png"
                alt="Doug"
                width={38}
                height={38}
                style={{ borderRadius: 12, objectFit: "cover" }}
              />
            </div>
            <div
              className="typing-dots"
              style={{
                padding: "16px 20px",
                background: "rgba(255, 255, 255, 0.035)",
                border: "1px solid var(--glass-border)",
                borderRadius: 22,
                borderTopLeftRadius: 4,
              }}
            >
              <span /><span /><span />
            </div>
          </div>
        )}
      </div>

      {/* Suggested Pills (shown if only Doug's initial message is present) */}
      <AnimatePresence>
        {messages.length <= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              display: "flex",
              gap: 8,
              padding: "0 24px 12px 24px",
              flexWrap: "wrap",
            }}
          >
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="btn-ghost"
                style={{ fontSize: 13, padding: "8px 16px" }}
              >
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Form Bar */}
      <div
        style={{
          padding: "16px 24px 24px 24px",
          display: "flex",
          gap: 12,
          alignItems: "flex-end",
          borderTop: "1px solid var(--glass-border)",
          background: "rgba(7, 6, 15, 0.2)",
        }}
      >
        <div style={{ position: "relative", flex: 1 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Type a message or ask what you did last night..."
            disabled={loading}
            className="input-dark"
            style={{
              paddingRight: 60,
              fontSize: 15,
              opacity: loading ? 0.6 : 1,
              height: 52,
            }}
          />
          <span
            style={{
              position: "absolute",
              right: 18,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 11,
              color: "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <CornerDownLeft size={12} /> Enter
          </span>
        </div>

        <button
          onClick={() => sendMessage()}
          disabled={loading || !input.trim()}
          className="btn-primary"
          style={{
            width: 56,
            height: 52,
            padding: 0,
            flexShrink: 0,
            borderRadius: 16,
          }}
        >
          {loading ? (
            <span className="typing-dots"><span /><span /><span /></span>
          ) : (
            <Send size={18} />
          )}
        </button>
      </div>
    </div>
  );
}
