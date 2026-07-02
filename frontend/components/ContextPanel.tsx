"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Loader2, Cpu, Brain, Database, Sparkles, Terminal } from "lucide-react";
import { usePipelineStore } from "../store/usePipelineStore";

interface ContextPanelProps {
  selectedFeature: string;
}

export default function ContextPanel({ selectedFeature: _selectedFeature }: ContextPanelProps) {
  const { status, intent, plan, memory_retrieved, isStreaming } = usePipelineStore();

  const pipelineSteps = [
    { id: "intent", label: "Intent Detected", icon: Brain, active: !!intent, done: !!plan },
    { id: "plan", label: "Planner Decision", icon: Cpu, active: !!plan, done: !!memory_retrieved || status === "Generating Response..." },
    { id: "memory", label: "Retrieving Memory Graph", icon: Database, active: status === "Querying Memory Graph...", done: !!memory_retrieved || status === "Generating Response..." },
    { id: "llm", label: "LLM Response Generation", icon: Sparkles, active: status === "Generating Response...", done: !isStreaming && status !== "Idle" },
  ];

  return (
    <div
      style={{
        width: 360,
        height: "100%",
        background: "rgba(10, 8, 25, 0.4)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderLeft: "1px solid var(--glass-border)",
        padding: "24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: 20,
        overflowY: "auto",
        zIndex: 40,
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div style={{ paddingBottom: 16, borderBottom: "1px solid var(--glass-border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} className="animate-pulseDot" />
          <span style={{ fontSize: 10, fontWeight: 800, color: "var(--success)", textTransform: "uppercase", letterSpacing: 1.5 }}>
            Live Pipeline Status
          </span>
        </div>
        <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#FFFFFF", fontFamily: "'Space Grotesk', sans-serif" }}>
          {status === "Idle" ? "Awaiting input..." : status}
        </h3>
      </div>

      {/* Pipeline Step Tracker */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {pipelineSteps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.id} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: step.done
                    ? "rgba(34, 197, 94, 0.1)"
                    : step.active
                    ? "rgba(167, 108, 255, 0.15)"
                    : "rgba(255, 255, 255, 0.02)",
                  border: `1px solid ${
                    step.done
                      ? "rgba(34, 197, 94, 0.35)"
                      : step.active
                      ? "rgba(167, 108, 255, 0.45)"
                      : "rgba(255, 255, 255, 0.06)"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: step.done ? "var(--success)" : step.active ? "var(--accent-purple)" : "var(--text-muted)",
                  flexShrink: 0,
                  boxShadow: step.active ? "0 0 14px rgba(167, 108, 255, 0.3)" : "none",
                }}
              >
                {step.done ? (
                  <CheckCircle2 size={16} />
                ) : step.active ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Icon size={16} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: step.active || step.done ? 700 : 500,
                    color: step.active || step.done ? "#FFFFFF" : "var(--text-muted)",
                    transition: "color 0.25s ease",
                  }}
                >
                  {step.label}
                </div>

                {/* Inline detail blocks */}
                {step.id === "intent" && step.active && intent && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="chip chip-purple"
                    style={{ marginTop: 6, fontSize: 10, padding: "2px 8px" }}
                  >
                    {intent}
                  </motion.div>
                )}

                {step.id === "memory" && step.done && memory_retrieved && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      fontSize: 11.5,
                      color: "var(--text-secondary)",
                      marginTop: 8,
                      padding: 12,
                      background: "rgba(167, 108, 255, 0.05)",
                      border: "1px solid rgba(167, 108, 255, 0.15)",
                      borderRadius: 12,
                      lineHeight: 1.5,
                      maxHeight: 110,
                      overflowY: "auto",
                      wordBreak: "break-word",
                    }}
                  >
                    {memory_retrieved}
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* WHY THIS ADVICE (Reasoning card) */}
      {memory_retrieved && !isStreaming && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{
            marginTop: "auto",
            padding: 16,
            background: "rgba(245, 158, 11, 0.04)",
            borderColor: "rgba(245, 158, 11, 0.2)",
          }}
        >
          <div className="chip chip-amber" style={{ marginBottom: 10, fontSize: 9.5 }}>
            Why this advice?
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-secondary)" }}>
            Doug recalled your previous preference from the Cognee memory dataset:{" "}
            <span style={{ fontStyle: "italic", color: "#FFFFFF", fontWeight: 500 }}>
              "{memory_retrieved}"
            </span>
          </div>
        </motion.div>
      )}

      {/* TELEMETRY INSPECTOR (Judge Mode console) */}
      <div
        style={{
          marginTop: memory_retrieved && !isStreaming ? 0 : "auto",
        }}
      >
        <details
          style={{
            background: "rgba(5, 4, 12, 0.5)",
            borderRadius: 14,
            padding: "12px 14px",
            border: "1px solid var(--glass-border)",
            cursor: "pointer",
          }}
        >
          <summary
            style={{
              fontSize: 10.5,
              fontWeight: 800,
              color: "var(--text-secondary)",
              userSelect: "none",
              textTransform: "uppercase",
              letterSpacing: 1.2,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Terminal size={12} />
            Telemetry Console
          </summary>
          
          <pre
            style={{
              marginTop: 12,
              padding: 12,
              background: "rgba(0,0,0,0.6)",
              borderRadius: 10,
              color: "#A76CFF",
              fontSize: 10.5,
              fontFamily: "'Fira Code', monospace",
              overflowX: "auto",
              whiteSpace: "pre-wrap",
              maxHeight: 180,
              overflowY: "auto",
              border: "1px solid rgba(255, 255, 255, 0.05)",
            }}
            onClick={(e) => e.stopPropagation()} // prevent toggle details on text click
          >
            {JSON.stringify(
              {
                intent: intent || "none",
                planner_decision: plan || "none",
                retrieved_context: memory_retrieved || "none",
                streaming_active: isStreaming,
                recovery_score: usePipelineStore.getState().recovery_score || 0
              },
              null,
              2
            )}
          </pre>
        </details>
      </div>
    </div>
  );
}
