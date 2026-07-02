"use client";

import { useEffect, useState } from "react";
import { fetchDemoState } from "../../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Plus, Award, RefreshCw, Zap, Droplet, Moon, Pill, Brain, HelpCircle } from "lucide-react";
import { getOrCreateSessionId } from "../../lib/session";

// Helper to determine icon based on event text
function getEventIcon(title: string, details: string) {
  const t = title.toLowerCase();
  const d = details.toLowerCase();
  if (t.includes("hydration") || d.includes("hydration") || d.includes("water")) {
    return { icon: Droplet, color: "#38BDF8", bgColor: "rgba(56, 189, 248, 0.12)" };
  }
  if (t.includes("sleep") || d.includes("sleep") || d.includes("nap")) {
    return { icon: Moon, color: "#A76CFF", bgColor: "rgba(167, 108, 255, 0.12)" };
  }
  if (t.includes("medication") || d.includes("medication") || d.includes("ibuprofen") || d.includes("advil")) {
    return { icon: Pill, color: "#F472B6", bgColor: "rgba(244, 114, 182, 0.12)" };
  }
  if (t.includes("memory") || d.includes("memory") || d.includes("stored")) {
    return { icon: Brain, color: "#BBF7D0", bgColor: "rgba(34, 197, 94, 0.12)" };
  }
  if (t.includes("intent") || d.includes("intent")) {
    return { icon: Zap, color: "#FCD9A6", bgColor: "rgba(245, 158, 11, 0.12)" };
  }
  if (t.includes("score") || d.includes("score")) {
    return { icon: Award, color: "#38BDF8", bgColor: "rgba(56, 189, 248, 0.12)" };
  }
  return { icon: HelpCircle, color: "#BFB8E8", bgColor: "rgba(255, 255, 255, 0.05)" };
}

function formatTime(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return iso?.slice(11, 16) || "—";
  }
}

export default function TimelineScreen() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const loadTimeline = async () => {
    try {
      const stateRes = await fetchDemoState(getOrCreateSessionId());
      const rawTimeline = stateRes.timeline || [];

      const mapped = rawTimeline.map((item: any) => {
        if (typeof item === "string") {
          return {
            timestamp: new Date().toISOString(),
            time: "—",
            title: "Event Log",
            desc: item,
          };
        }
        return {
          timestamp: item.timestamp || "",
          time: formatTime(item.timestamp || ""),
          title: item.event || "Memory Event",
          desc: item.details || "",
        };
      });

      // Sort chronological descending (most recent first)
      mapped.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setEvents(mapped);
    } catch (err) {
      console.error("Failed to fetch timeline:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTimeline();
    const interval = setInterval(loadTimeline, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        color: "var(--text-primary)",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header toolbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexShrink: 0,
        }}
      >
        <div className="chip chip-purple">
          <Clock size={12} />
          Chronological Event Sequence
        </div>
        <button
          onClick={loadTimeline}
          className="btn-ghost"
          style={{ width: 34, height: 34, borderRadius: "50%", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <RefreshCw size={14} />
        </button>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: 8,
          position: "relative",
          minHeight: 0,
        }}
      >
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 60, color: "var(--text-muted)", gap: 12 }}>
            <span className="typing-dots"><span /><span /><span /></span>
            <div style={{ fontSize: 13 }}>Reconstructing last night's events...</div>
          </div>
        ) : events.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              marginTop: 60,
              color: "var(--text-muted)",
              padding: 40,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div style={{ fontSize: 44 }}>🕒</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-secondary)" }}>
              No timeline items logged yet.
            </div>
            <div style={{ fontSize: 13, maxWidth: 320, lineHeight: 1.5 }}>
              Doug hasn't registered any activities. Chat with Doug to log your hydration, sleep, or medications.
            </div>
          </div>
        ) : (
          <div style={{ position: "relative", paddingLeft: 40 }}>
            {/* Vertical connector line */}
            <div
              style={{
                position: "absolute",
                left: 17,
                top: 10,
                bottom: 10,
                width: 2,
                background: "linear-gradient(180deg, rgba(167, 108, 255, 0.4) 0%, rgba(56, 189, 248, 0.05) 100%)",
                borderRadius: 1,
              }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {events.map((event, index) => {
                const conf = getEventIcon(event.title, event.desc);
                const Icon = conf.icon;
                const isExpanded = expandedIndex === index;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(index * 0.03, 0.4), type: "spring", stiffness: 90 }}
                    style={{
                      display: "flex",
                      position: "relative",
                      flexDirection: "column",
                    }}
                  >
                    {/* Timestamp element */}
                    <div
                      style={{
                        position: "absolute",
                        left: -40,
                        top: 8,
                        width: 32,
                        textAlign: "right",
                        color: "var(--text-muted)",
                        fontWeight: 700,
                        fontSize: 10.5,
                        fontFamily: "monospace",
                      }}
                    >
                      {event.time}
                    </div>

                    {/* Glowing event type icon node */}
                    <div
                      style={{
                        position: "absolute",
                        left: 9,
                        top: 4,
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: conf.color,
                        border: "3px solid #050410",
                        boxShadow: `0 0 10px ${conf.color}aa`,
                        zIndex: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 0,
                      }}
                    />

                    {/* Timeline card container */}
                    <div
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="glass-card"
                      style={{
                        marginLeft: 14,
                        padding: "12px 16px",
                        cursor: "pointer",
                        borderLeft: `2.5px solid ${conf.color}`,
                        background: isExpanded ? "rgba(255, 255, 255, 0.05)" : "rgba(255,255,255,0.015)",
                        transition: "background 0.25s ease, border 0.25s ease",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <Icon size={13} style={{ color: conf.color }} />
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: 13.5,
                              color: "var(--text-primary)",
                            }}
                          >
                            {event.title}
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: 12.5,
                          lineHeight: 1.5,
                          marginTop: 6,
                        }}
                      >
                        {event.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
