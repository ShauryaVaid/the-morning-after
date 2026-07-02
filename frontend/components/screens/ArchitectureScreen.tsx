"use client";

import { motion } from "framer-motion";
import { Cpu, Terminal, Database, Server, RefreshCw, Layers, HardDrive, Share2, Compass } from "lucide-react";

const ARCH_STEPS = [
  {
    title: "Presentation Layer (Next.js 16)",
    desc: "Provides a responsive static-export single-page web app styled with dark glassmorphism. Uses Zustand to track the live pipeline state and SSE streams.",
    icon: Layers,
    color: "#4F7CFF",
  },
  {
    title: "Orchestration API (FastAPI)",
    desc: "Serves endpoints for REST actions (/memory, /demo) and streams SSE events (/chat/stream) concurrently using trace IDs for observability.",
    icon: Server,
    color: "#38BDF8",
  },
  {
    title: "AI Recovery Agent (Orchestrator)",
    desc: "Funnels queries through a structured pipeline: Intent Classifier -> Memory Planner -> Context Builder -> LLM Generator.",
    icon: Cpu,
    color: "#F59E0B",
  },
  {
    title: "Intelligence Sub-components",
    desc: "Detects user state logs (water, nap, medication), decides whether to recall/remember/forget, and tags user profiles in the session.",
    icon: Compass,
    color: "#BFB8E8",
    subItems: ["Intent Classifier (LLM + Rule)", "Action Planner (Structured JSON)", "Context Builder (Read-Only)"],
  },
  {
    title: "Memory System (Cognee)",
    desc: "Abstracts memory graph ingestion, document segmentation, LLM entity extraction, vector/graph index updates, and semantic recall queries.",
    icon: Database,
    color: "#A76CFF",
  },
  {
    title: "Decoupled Event Bus",
    desc: "Publishes asynchronous state events in the background (CHAT_PROCESSED, MEMORY_UPDATED) to recalculate the user score without stalling the generation loop.",
    icon: Share2,
    color: "#F472B6",
  },
];

export default function ArchitectureScreen() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        fontFamily: "'Inter', sans-serif",
        color: "var(--text-primary)",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexShrink: 0,
        }}
      >
        <div className="chip chip-amber">Decoupled System Architecture</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
          <HardDrive size={12} /> Cloud Tenant Active
        </div>
      </div>

      {/* Main Flow List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingBottom: 24 }}>
        {ARCH_STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, type: "spring", stiffness: 100 }}
              className="glass-card"
              style={{
                padding: 20,
                display: "flex",
                gap: 16,
                alignItems: "flex-start",
                borderLeft: `3px solid ${step.color}`,
                background: "rgba(255,255,255,0.015)",
                position: "relative",
              }}
            >
              {/* Vertical connector helper */}
              {index < ARCH_STEPS.length - 1 && (
                <div style={{
                  position: "absolute",
                  bottom: -16,
                  left: 31,
                  width: 2,
                  height: 16,
                  background: `linear-gradient(180deg, ${step.color}80, ${ARCH_STEPS[index+1].color}80)`,
                  zIndex: 0,
                }} />
              )}

              {/* Glowing Icon */}
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: `${step.color}15`,
                border: `1px solid ${step.color}35`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: step.color,
                boxShadow: `0 0 12px ${step.color}20`,
                flexShrink: 0,
                zIndex: 1,
              }}>
                <Icon size={16} />
              </div>

              {/* Contents */}
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#FFFFFF", fontFamily: "'Space Grotesk', sans-serif" }}>
                  {step.title}
                </h4>
                <p style={{ margin: "6px 0 0 0", fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.55 }}>
                  {step.desc}
                </p>

                {step.subItems && (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                    {step.subItems.map((sub) => (
                      <span key={sub} className="chip" style={{ fontSize: 10, padding: "2px 8px", background: "rgba(255,255,255,0.03)" }}>
                        {sub}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
