"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { usePipelineStore } from "../store/usePipelineStore";

interface ContextPanelProps {
  selectedFeature: string;
}

export default function ContextPanel({ selectedFeature }: ContextPanelProps) {
  const { status, intent, plan, memory_retrieved, isStreaming } = usePipelineStore();

  const pipelineSteps = [
    { id: "intent", label: "Intent Detected", active: !!intent, done: !!plan },
    { id: "plan", label: "Planner Decision", active: !!plan, done: !!memory_retrieved || status === "Generating Response..." },
    { id: "memory", label: "Retrieving Knowledge Graph", active: status === "Querying Memory Graph...", done: !!memory_retrieved || status === "Generating Response..." },
    { id: "llm", label: "LLM Generation", active: status === "Generating Response...", done: !isStreaming && status !== "Idle" },
  ];

  return (
    <div
      style={{
        width: "360px",
        height: "100%",
        background: "var(--glass-bg)",
        backdropFilter: "blur(var(--glass-blur))",
        borderLeft: "1px solid var(--glass-border)",
        padding: "24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        overflowY: "auto",
        zIndex: 40,
      }}
    >
      <div style={{ paddingBottom: "16px", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
        <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>
          Live Pipeline
        </h3>
        <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "var(--text-primary)", opacity: 0.6 }}>
          {status === "Idle" ? "Awaiting input..." : status}
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {pipelineSteps.map((step, i) => (
          <div key={step.id} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <div style={{ marginTop: "2px" }}>
              {step.done ? (
                <CheckCircle2 size={18} color="var(--success)" />
              ) : step.active ? (
                <Loader2 size={18} color="var(--accent)" className="animate-spin" style={{ animation: "spin 1s linear infinite" }} />
              ) : (
                <Circle size={18} color="rgba(0,0,0,0.2)" />
              )}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ 
                fontSize: "14px", 
                fontWeight: step.active ? 600 : 500,
                color: step.active ? "var(--accent)" : step.done ? "var(--text-primary)" : "rgba(0,0,0,0.4)",
                transition: "all 0.3s ease"
              }}>
                {step.label}
              </div>
              
              {/* Show context details below the step if available */}
              {step.id === "intent" && step.active && intent && (
                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: "12px", color: "var(--text-primary)", opacity: 0.7, marginTop: "4px" }}>
                  "{intent}"
                </motion.div>
              )}
              {step.id === "memory" && step.done && memory_retrieved && (
                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: "12px", color: "var(--text-primary)", opacity: 0.7, marginTop: "4px", padding: "8px", background: "rgba(0,0,0,0.03)", borderRadius: "8px" }}>
                  {memory_retrieved}
                </motion.div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* WHY THIS ADVICE */}
      {memory_retrieved && !isStreaming && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            marginTop: "auto",
            padding: "16px",
            background: "#FFF",
            borderRadius: "16px",
            border: "1px solid rgba(0,0,0,0.05)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
          }}
        >
          <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>
            Why This Advice?
          </div>
          <div style={{ fontSize: "13px", lineHeight: "1.5", color: "var(--text-primary)" }}>
            Doug recalled your previous preference: <br/>
            <span style={{ fontStyle: "italic", opacity: 0.8 }}>"{memory_retrieved}"</span>
          </div>
        </motion.div>
      )}

      {/* JUDGE MODE (Telemetry) */}
      <div style={{ marginTop: memory_retrieved && !isStreaming ? "0px" : "auto" }}>
        <details style={{ background: "rgba(0,0,0,0.02)", borderRadius: "12px", padding: "12px", cursor: "pointer" }}>
          <summary style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)", opacity: 0.6, userSelect: "none" }}>
            Developer Mode (Telemetry)
          </summary>
          <div style={{ marginTop: "12px", padding: "12px", background: "#1F2937", borderRadius: "8px", color: "#E5E7EB", fontSize: "11px", fontFamily: "monospace", overflowX: "auto", whiteSpace: "pre-wrap" }}>
            {JSON.stringify({
              intent,
              planner_decision: plan,
              retrieved_node: memory_retrieved,
              recovery_score: status === "Idle" ? null : "Updating..."
            }, null, 2)}
          </div>
        </details>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
      `}} />
    </div>
  );
}
