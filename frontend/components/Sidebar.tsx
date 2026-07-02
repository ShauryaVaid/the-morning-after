"use client";

import { Home, MessageCircle, Activity, Clock, Network, Stethoscope, Server } from "lucide-react";
import { motion } from "framer-motion";

interface SidebarProps {
  selectedFeature: string;
  onSelectFeature: (feature: string) => void;
}

export default function Sidebar({ selectedFeature, onSelectFeature }: SidebarProps) {
  const features = [
    { id: "landing", icon: Home, label: "Home" },
    { id: "chat", icon: MessageCircle, label: "Chat with Doug" },
    { id: "recovery", icon: Activity, label: "Recovery Dashboard" },
    { id: "timeline", icon: Clock, label: "Timeline" },
    { id: "memory", icon: Network, label: "Knowledge Graph" },
    { id: "inspector", icon: Stethoscope, label: "Memory Inspector" },
    { id: "architecture", icon: Server, label: "Architecture" },
  ];

  return (
    <div
      style={{
        width: 84,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "24px 0",
        background: "rgba(10, 8, 25, 0.4)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRight: "1px solid var(--glass-border)",
        boxSizing: "border-box",
        gap: 12,
        zIndex: 50,
        flexShrink: 0,
      }}
    >
      {/* Brand logo container */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          background: "var(--grad-primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          fontSize: 22,
          color: "white",
          boxShadow: "0 6px 20px rgba(167, 108, 255, 0.5), 0 0 15px rgba(56, 189, 248, 0.2)",
          border: "1px solid rgba(255,255,255,0.15)",
          marginBottom: 16,
        }}
      >
        D
      </div>

      {/* Navigation buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", alignItems: "center" }}>
        {features.map((feat) => {
          const Icon = feat.icon;
          const isActive = selectedFeature === feat.id;

          return (
            <button
              key={feat.id}
              onClick={() => onSelectFeature(feat.id)}
              title={feat.label}
              aria-label={feat.label}
              style={{
                position: "relative",
                width: 48,
                height: 48,
                borderRadius: 14,
                border: "none",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "transparent",
                color: isActive ? "#FFFFFF" : "var(--text-muted)",
                cursor: "pointer",
                transition: "color 0.3s ease",
                outline: "none",
              }}
            >
              {/* Sliding active indicator block */}
              {isActive && (
                <motion.div
                  layoutId="active-nav-glow"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 14,
                    background: "linear-gradient(135deg, rgba(167,108,255,0.22), rgba(79,124,255,0.12))",
                    boxShadow: "0 0 20px rgba(167, 108, 255, 0.35), inset 0 0 0 1px rgba(167,108,255,0.45)",
                    zIndex: 0,
                  }}
                />
              )}

              {/* Icon rendering */}
              <div style={{ position: "relative", zIndex: 1 }}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
