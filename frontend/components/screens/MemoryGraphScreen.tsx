"use client";

import { useEffect, useState } from "react";
import { fetchDemoState, fetchMetrics } from "../../services/api";
import { ReactFlow, Background as RfBg, Controls, MiniMap, Node, Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Brain, HelpCircle, Network, Info, Award, Cpu } from "lucide-react";
import { getOrCreateSessionId } from "../../lib/session";

const TYPE_COLORS: Record<string, { bg: string; fg: string; border: string; glow: string }> = {
  Person: { bg: "rgba(167, 108, 255, 0.12)", fg: "#FFFFFF", border: "rgba(167, 108, 255, 0.5)", glow: "0 0 15px rgba(167, 108, 255, 0.3)" },
  State: { bg: "rgba(56, 189, 248, 0.12)", fg: "#FFFFFF", border: "rgba(56, 189, 248, 0.5)", glow: "0 0 15px rgba(56, 189, 248, 0.3)" },
  Memory: { bg: "rgba(34, 197, 94, 0.12)", fg: "#FFFFFF", border: "rgba(34, 197, 94, 0.4)", glow: "0 0 15px rgba(34, 197, 94, 0.25)" },
  Remedy: { bg: "rgba(244, 114, 182, 0.12)", fg: "#FFFFFF", border: "rgba(244, 114, 182, 0.5)", glow: "0 0 15px rgba(244, 114, 182, 0.3)" },
  Symptom: { bg: "rgba(245, 158, 11, 0.12)", fg: "#FFFFFF", border: "rgba(245, 158, 11, 0.5)", glow: "0 0 15px rgba(245, 158, 11, 0.3)" },
};

export default function MemoryGraphScreen() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadGraph = async () => {
    try {
      const session_id = getOrCreateSessionId();
      const [stateRes, metricsRes] = await Promise.all([
        fetchDemoState(session_id),
        fetchMetrics(session_id),
      ]);
      const rawGraph = stateRes.graph;

      let parsedNodes: Node[] = [];
      let parsedEdges: Edge[] = [];

      if (rawGraph && Array.isArray(rawGraph.nodes) && rawGraph.nodes.length > 0) {
        // Find user node as center, default to first node
        const userIdx = rawGraph.nodes.findIndex((n: any) => n.id === "user");
        const center = userIdx >= 0 ? rawGraph.nodes[userIdx] : rawGraph.nodes[0];
        const centerId = center.id;

        parsedNodes = rawGraph.nodes.map((n: any, idx: number) => {
          const isCenter = n.id === centerId;
          // Calculate circle offsets
          const angle = (idx / Math.max(rawGraph.nodes.length - 1, 1)) * Math.PI * 2;
          const radius = isCenter ? 0 : 200;
          
          const type = n.type || "Memory";
          const colors = TYPE_COLORS[type] || TYPE_COLORS.Memory;

          return {
            id: String(n.id),
            position: isCenter
              ? { x: 300, y: 200 }
              : { x: 300 + radius * Math.cos(angle), y: 200 + radius * Math.sin(angle) },
            data: { label: n.label || n.id },
            style: {
              background: "rgba(20, 16, 38, 0.75)",
              color: colors.fg,
              border: `1px solid ${colors.border}`,
              borderRadius: 12,
              padding: "10px 14px",
              fontWeight: 600,
              fontSize: "12px",
              boxShadow: `${colors.glow}, inset 0 0 10px ${colors.border}15`,
              minWidth: 100,
              textAlign: "center" as const,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            },
          };
        });

        if (Array.isArray(rawGraph.edges)) {
          parsedEdges = rawGraph.edges.map((e: any, idx: number) => ({
            id: `e${idx}`,
            source: String(e.source),
            target: String(e.target),
            label: e.label || undefined,
            animated: true,
            style: {
              stroke: "rgba(167, 108, 255, 0.4)",
              strokeWidth: 2,
            },
            labelStyle: { fill: "#BFB8E8", fontSize: 9, fontWeight: 700, fontFamily: "monospace" },
            labelBgStyle: { fill: "rgba(10, 8, 25, 0.9)", fillOpacity: 0.95 },
            labelBgPadding: [6, 3] as [number, number],
            labelBgBorderRadius: 4,
          }));
        }
      }

      setNodes(parsedNodes);
      setEdges(parsedEdges);
      setMetrics(metricsRes);
    } catch (err) {
      console.error("Failed to fetch graph:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGraph();
    const interval = setInterval(loadGraph, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredNodes = search
    ? nodes.filter((n) => (n.data.label as string)?.toLowerCase().includes(search.toLowerCase()))
    : nodes;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        color: "var(--text-primary)",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', sans-serif",
        gap: 16,
      }}
    >
      {/* Toolbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <div className="chip chip-purple">
          <Network size={12} />
          Cognee long-term knowledge graph
        </div>

        <div style={{ position: "relative" }}>
          <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            placeholder="Search node..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-dark"
            style={{ width: 220, padding: "8px 12px 8px 32px", fontSize: 13, height: 38 }}
          />
        </div>
      </div>

      {/* Graph Visualizer Panel */}
      <div
        className="glass-card"
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          background: "rgba(5, 4, 12, 0.4)",
          minHeight: 0,
          border: "1px solid var(--glass-border)",
        }}
      >
        {loading ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-muted)",
              gap: 12,
            }}
          >
            <span className="typing-dots"><span /><span /><span /></span>
            <div style={{ fontSize: 13 }}>Syncing Cognee memories...</div>
          </div>
        ) : nodes.length === 0 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-muted)",
              textAlign: "center",
              padding: 40,
              gap: 12,
            }}
          >
            <div style={{ fontSize: 44 }}>🧠</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-secondary)" }}>
              Knowledge graph is empty.
            </div>
            <div style={{ fontSize: 13, maxWidth: 300, lineHeight: 1.5 }}>
              Doug hasn't extracted any connections yet. Try saying: "I drank 4 bottles of water last night."
            </div>
          </div>
        ) : (
          <ReactFlow
            nodes={filteredNodes}
            edges={edges}
            fitView
            proOptions={{ hideAttribution: true }}
          >
            <RfBg color="rgba(167, 108, 255, 0.05)" gap={24} size={1} />
            <Controls
              style={{
                background: "rgba(20, 16, 38, 0.8)",
                border: "1px solid var(--glass-border)",
                borderRadius: 10,
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}
            />
            <MiniMap
              style={{
                background: "rgba(20, 16, 38, 0.8)",
                border: "1px solid var(--glass-border)",
                borderRadius: 10,
              }}
              maskColor="rgba(5, 4, 12, 0.6)"
              nodeColor={(n) => {
                const styles = n.style || {};
                const border = (styles.border as string) || "";
                if (border.includes("167")) return "#A76CFF";
                if (border.includes("56")) return "#38BDF8";
                if (border.includes("34")) return "#22C55E";
                if (border.includes("244")) return "#F472B6";
                return "#7859FF";
              }}
            />
          </ReactFlow>
        )}
      </div>

      {/* Dynamic Graph Stats */}
      <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
        {[
          { label: "Graph Nodes", value: metrics?.graph_nodes ?? nodes.length, icon: Brain, color: "#A76CFF" },
          { label: "Graph Edges", value: metrics?.graph_edges ?? edges.length, icon: Network, color: "#38BDF8" },
          { label: "Sync Status", value: metrics ? `${Math.round(metrics.average_confidence * 100)}% Conf` : "100% Sync", icon: Award, color: "#22C55E" },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card"
              style={{
                flex: 1,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1.2 }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "var(--text-primary)", marginTop: 4, fontFamily: "'Space Grotesk', sans-serif" }}>
                  {stat.value}
                </div>
              </div>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: `${stat.color}15`,
                border: `1px solid ${stat.color}25`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: stat.color,
              }}>
                <Icon size={14} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
