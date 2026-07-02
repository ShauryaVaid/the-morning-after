"use client";

import { useEffect, useState } from "react";
import { fetchDemoState } from "../../services/api";

export default function TimelineScreen() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const stateRes = await fetchDemoState();
        const rawTimeline = stateRes.timeline || [];
        
        // Map backend timeline objects to UI events.
        const mappedEvents = rawTimeline.map((item: any, i: number) => {
          if (typeof item === 'string') {
            return {
              time: `Event ${i + 1}`,
              title: "Log Entry",
              desc: item,
              color: i % 2 === 0 ? "var(--accent)" : "var(--success)"
            };
          }
          return {
            time: item.time || item.timestamp || `09:${10 + i}`,
            title: item.title || item.action || item.event_type || "Memory Event",
            desc: item.desc || item.details || JSON.stringify(item),
            color: item.color || ["var(--accent)", "var(--success)", "var(--warning)", "#A76CFF"][i % 4],
          };
        });
        
        setEvents(mappedEvents.length > 0 ? mappedEvents : [
          { time: "Now", title: "No Events Yet", desc: "Start chatting with Doug to build your timeline.", color: "var(--accent)" }
        ]);
      } catch (err) {
        console.error("Failed to fetch timeline:", err);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "16px",
        color: "white",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>🕒 Symptom Timeline</h2>
        <p style={{ marginTop: "4px", color: "var(--text-primary)", opacity: 0.6, fontSize: "13px" }}>
          Chronological tracking of your symptoms and recovery events.
        </p>
      </div>

      {/* Timeline */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: "8px",
          position: "relative"
        }}
      >
        {loading ? (
           <div style={{ color: "#6B7280", textAlign: "center", marginTop: "40px", fontSize: "13px" }}>Loading timeline...</div>
        ) : (
          events.map((event, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                marginBottom: "20px",
                animation: `fadeIn 0.3s ease forwards ${index * 0.05}s`,
                opacity: 0,
              }}
            >
              {/* Left Time label */}
              <div
                style={{
                  width: "60px",
                  color: "var(--text-primary)",
                  opacity: 0.5,
                  fontWeight: 600,
                  fontSize: "12px",
                  paddingTop: "2px",
                  textAlign: "right",
                  paddingRight: "16px",
                }}
              >
                {event.time}
              </div>

              {/* Line */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginRight: "16px",
                }}
              >
                <div
                  style={{
                    width: "14px",
                    height: "14px",
                    borderRadius: "50%",
                    background: event.color,
                    border: "3px solid #FFF",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    zIndex: 2,
                  }}
                />

                {index !== events.length - 1 && (
                  <div
                    style={{
                      width: "2px",
                      flex: 1,
                      background: "rgba(0,0,0,0.06)",
                      marginTop: "4px",
                      marginBottom: "-20px",
                      zIndex: 1
                    }}
                  />
                )}
              </div>

              {/* Card */}
              <div
                style={{
                  flex: 1,
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  border: "1px solid rgba(0, 0, 0, 0.03)",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.03)",
                  transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.01) translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1) translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.03)";
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    marginBottom: "8px",
                    color: "var(--text-primary)"
                  }}
                >
                  {event.title}
                </div>

                <div
                  style={{
                    color: "var(--text-primary)",
                    opacity: 0.8,
                    lineHeight: "1.6",
                    fontSize: "14px",
                  }}
                >
                  {event.desc}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: "16px",
          background: "#FFFFFF",
          padding: "16px 20px",
          borderRadius: "16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid rgba(0, 0, 0, 0.03)",
          boxShadow: "0 8px 16px rgba(0, 0, 0, 0.03)",
        }}
      >
        <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)", opacity: 0.6 }}>Total Recorded Events</span>
        <span
          style={{
            color: "var(--accent)",
            fontWeight: 700,
            fontSize: "18px"
          }}
        >
          {loading ? "-" : events.length}
        </span>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}