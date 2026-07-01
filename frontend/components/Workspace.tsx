"use client";

import ChatScreen from "./Chatscreen";

import MemoryGraphScreen from "./screens/MemoryGraphScreen";
import RecoveryAnalytics from "./screens/RecoveryAnalytics";
import TimelineScreen from "./screens/TimelineScreen";
import MemoryInspectorScreen from "./screens/MemoryInspectorScreen";
import MemorySettingScreen from "./screens/MemorySettingScreen";
import FeedbackScreen from "./screens/FeedbackScreen";

interface WorkspaceProps {
  selectedFeature: string;
}

export default function Workspace({
  selectedFeature,
}: WorkspaceProps) {

  return (
    <div
      style={{
        width: "640px",
        height: "640px",

        background: "rgba(17,22,42,.78)",

        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",

        borderRadius: "30px",

        border: "1px solid rgba(255,255,255,.08)",

        boxShadow: "0 0 40px rgba(70,110,255,.18)",

        overflow: "hidden",

        transition: ".4s ease",
      }}
    >
      {selectedFeature === "memory" && <MemoryGraphScreen />}

      {selectedFeature === "recovery" && <RecoveryAnalytics />}

      {selectedFeature === "timeline" && <TimelineScreen />}

      {selectedFeature === "chat" && <ChatScreen />}

      {selectedFeature === "inspector" && (
        <MemoryInspectorScreen />
      )}

      {selectedFeature === "settings" && (
        <MemorySettingScreen />
      )}

      {selectedFeature === "feedback" && (
        <FeedbackScreen />
      )}
    </div>
  );
}