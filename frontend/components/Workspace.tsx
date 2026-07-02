"use client";

import ChatScreen from "./Chatscreen";
import MemoryGraphScreen from "./screens/MemoryGraphScreen";
import RecoveryAnalytics from "./screens/RecoveryAnalytics";
import TimelineScreen from "./screens/TimelineScreen";
import MemoryInspectorScreen from "./screens/MemoryInspectorScreen";
import MemorySettingScreen from "./screens/MemorySettingScreen";
import FeedbackScreen from "./screens/FeedbackScreen";
import ArchitectureScreen from "./screens/ArchitectureScreen";

interface WorkspaceProps {
  selectedFeature: string;
}

export default function Workspace({ selectedFeature }: WorkspaceProps) {
  // Render all screens, but hide the ones that are not currently selected.
  // This preserves React state and prevents them from unmounting/re-fetching.
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "900px",
        height: "100%",
        background: "var(--glass-bg)",
        backdropFilter: "blur(40px)",
        WebkitBackdropFilter: "blur(40px)",
        borderRadius: "32px",
        border: "1px solid rgba(255, 255, 255, 0.5)",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.05), inset 0 2px 5px rgba(255,255,255,0.8)",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        display: "flex",
        flexDirection: "column"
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

      <div style={{ display: selectedFeature === "settings" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
        <MemorySettingScreen />
      </div>

      <div style={{ display: selectedFeature === "feedback" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
        <FeedbackScreen />
      </div>

      <div style={{ display: selectedFeature === "architecture" ? "flex" : "none", flex: 1, overflow: "hidden" }}>
        <ArchitectureScreen />
      </div>
    </div>
  );
}