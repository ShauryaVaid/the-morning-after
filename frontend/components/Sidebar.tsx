"use client";

import { Home, MessageCircle, Activity, Clock, Network, Stethoscope, Server } from "lucide-react";

interface SidebarProps {
  selectedFeature: string;
  onSelectFeature: (feature: string) => void;
}

export default function Sidebar({ selectedFeature, onSelectFeature }: SidebarProps) {
  const features = [
    { id: "landing", icon: Home, label: "Home" },
    { id: "chat", icon: MessageCircle, label: "Chat" },
    { id: "recovery", icon: Activity, label: "Dashboard" },
    { id: "timeline", icon: Clock, label: "Timeline" },
    { id: "memory", icon: Network, label: "Knowledge Graph" },
    { id: "inspector", icon: Stethoscope, label: "Inspector" },
    { id: "architecture", icon: Server, label: "Architecture" },
  ];

  return (
    <div
      style={{
        width: "80px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "32px 0",
        background: "var(--glass-bg)",
        backdropFilter: "blur(var(--glass-blur))",
        borderRight: "1px solid var(--glass-border)",
        boxSizing: "border-box",
        gap: "24px",
        zIndex: 50,
      }}
    >
      {features.map((feat) => {
        const Icon = feat.icon;
        const isActive = selectedFeature === feat.id;
        
        return (
          <button
            key={feat.id}
            onClick={() => onSelectFeature(feat.id)}
            title={feat.label}
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "16px",
              border: "none",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: isActive ? "var(--accent)" : "transparent",
              color: isActive ? "#FFF" : "var(--text-primary)",
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              boxShadow: isActive ? "0 8px 16px rgba(99, 102, 241, 0.3)" : "none",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = "rgba(0,0,0,0.04)";
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "scale(1)";
              }
            }}
          >
            <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
          </button>
        );
      })}
    </div>
  );
}
