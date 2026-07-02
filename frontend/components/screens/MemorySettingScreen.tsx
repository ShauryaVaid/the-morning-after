"use client";
import { useState } from "react";

export default function MemorySettingScreen() {
  const settings = [
    {
      title: "Memory Retention",
      description: "Store important conversations permanently",
      enabled: true,
    },
    {
      title: "Semantic Search",
      description: "Retrieve memories using meaning instead of keywords",
      enabled: true,
    },
    {
      title: "Auto Recovery",
      description: "Automatically recover related memories",
      enabled: true,
    },
    {
      title: "Graph Synchronization",
      description: "Continuously update the memory graph",
      enabled: false,
    },
  ];

  const [status, setStatus] = useState("");

  const handleImprove = async () => {
    setStatus("Improving memory...");
    setTimeout(() => {
        setStatus("Memory improved successfully!");
    }, 1500);
  };

  const handleForget = async () => {
    setStatus("Forgetting memory...");
    setTimeout(() => {
        setStatus("Memory forgotten successfully!");
    }, 1500);
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        color: "white",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}

      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>⚙️ Memory Settings</h2>

        <p
          style={{
            marginTop: 6,
            color: "#9FB3E8",
            fontSize: 13,
          }}
        >
          Configure how Doug stores and retrieves memories.
        </p>
      </div>

      {/* Settings */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          flex: 1,
        }}
      >
        {settings.map((setting, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,.05)",
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,.08)",
              padding: 18,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 17,
                  marginBottom: 6,
                }}
              >
                {setting.title}
              </div>

              <div
                style={{
                  color: "#AFC2F2",
                  fontSize: 13,
                }}
              >
                {setting.description}
              </div>
            </div>

            <div
              style={{
                width: 60,
                height: 30,
                borderRadius: 20,
                background: setting.enabled ? "#4F7CFF" : "#444",
                display: "flex",
                alignItems: "center",
                justifyContent: setting.enabled
                  ? "flex-end"
                  : "flex-start",
                padding: "0 4px",
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "white",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ marginTop: 18, display: "flex", gap: 10, flexDirection: "column" }}>
        {status && <div style={{ fontSize: 13, color: "#79C4FF" }}>{status}</div>}
        <div style={{ display: "flex", gap: 10 }}>
          <button 
            onClick={handleImprove}
            style={{ flex: 1, padding: "12px", borderRadius: 12, border: "none", background: "#4F7CFF", color: "white", cursor: "pointer", fontWeight: "bold" }}>
            Improve Memory Graph
          </button>
          <button 
            onClick={handleForget}
            style={{ flex: 1, padding: "12px", borderRadius: 12, border: "1px solid #FF4F4F", background: "transparent", color: "#FF4F4F", cursor: "pointer", fontWeight: "bold" }}>
            Forget Memory
          </button>
        </div>
      </div>

      {/* Footer */}

      <div
        style={{
          marginTop: 18,
          background: "rgba(255,255,255,.05)",
          borderRadius: 16,
          padding: 18,
        }}
      >
        <div
          style={{
            marginBottom: 10,
            fontWeight: 700,
          }}
        >
          Memory Storage Usage
        </div>

        <div
          style={{
            width: "100%",
            height: 12,
            background: "rgba(255,255,255,.08)",
            borderRadius: 20,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "72%",
              height: "100%",
              background:
                "linear-gradient(90deg,#4F7CFF,#79C4FF)",
            }}
          />
        </div>

        <div
          style={{
            marginTop: 10,
            color: "#9FB3E8",
            fontSize: 13,
          }}
        >
          72% of available long-term memory capacity is currently utilized.
        </div>
      </div>
    </div>
  );
}