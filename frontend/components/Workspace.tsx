"use client";

import ChatScreen from "./Chatscreen";
import MemoryGraphScreen from "./screens/MemoryGraphScreen";
import RecoveryAnalytics from "./screens/RecoveryAnalytics";
import TimelineScreen from "./screens/TimelineScreen";
import MemoryInspectorScreen from "./screens/MemoryInspectorScreen";
import ArchitectureScreen from "./screens/ArchitectureScreen";

interface WorkspaceProps {
  selectedFeature: string;
}

const TITLES: Record<string, { title: string; subtitle: string; emoji: string }> = {
  chat: { emoji: "💬", title: "Chat with Doug", subtitle: "Talk — Doug remembers." },
  recovery: { emoji: "📈", title: "Recovery Dashboard", subtitle: "Live metrics for the brain and the body." },
  timeline: { emoji: "🕒", title: "Timeline", subtitle: "Reconstructing last night, one event at a time." },
  memory: { emoji: "🧠", title: "Knowledge Graph", subtitle: "The shape of Doug's memory." },
  inspector: { emoji: "🔍", title: "Memory Inspector", subtitle: "Raw Cognee metadata. No filters." },
  architecture: { emoji: "⚙️", title: "Architecture", subtitle: "How Doug is built." },
};

export default function Workspace({ selectedFeature }: WorkspaceProps) {
  const meta = TITLES[selectedFeature];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "20px 28px 20px 28px",
        minWidth: 0,
      }}
    >
      {meta && (
        <div
          className="animate-fadeIn"
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 14,
            marginBottom: 16,
            flexShrink: 0,
          }}
        >
          <div style={{ fontSize: 28 }}>{meta.emoji}</div>
          <div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.5px",
                color: "var(--text-primary)",
              }}
            >
              {meta.title}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
              {meta.subtitle}
            </div>
          </div>
        </div>
      )}

      <div
        className="glass-card animate-fadeInUp"
        style={{
          flex: 1,
          overflow: "hidden",
          padding: 0,
          minHeight: 0,
          animationDelay: "0.1s",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: selectedFeature === "memory" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
          <MemoryGraphScreen />
        </div>
        <div style={{ display: selectedFeature === "recovery" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
          <RecoveryAnalytics />
        </div>
        <div style={{ display: selectedFeature === "timeline" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
          <TimelineScreen />
        </div>
        <div style={{ display: selectedFeature === "chat" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
          <ChatScreen />
        </div>
        <div style={{ display: selectedFeature === "inspector" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
          <MemoryInspectorScreen />
        </div>
        <div style={{ display: selectedFeature === "architecture" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
          <ArchitectureScreen />
        </div>
      </div>
    </div>
  );
}
