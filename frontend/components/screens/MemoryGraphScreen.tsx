"use client";

import { useEffect, useState } from "react";
import { fetchDemoState, fetchMetrics } from "../../services/api";
import { ReactFlow, Background, Controls, MiniMap, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { motion } from "framer-motion";

export default function MemoryGraphScreen() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [stateRes, metricsRes] = await Promise.all([
          fetchDemoState(),
          fetchMetrics()
        ]);
        
        const rawGraph = stateRes.graph;
        
        let parsedNodes: Node[] = [];
        let parsedEdges: Edge[] = [];
        
        if (rawGraph && Array.isArray(rawGraph.nodes)) {
          parsedNodes = rawGraph.nodes.map((n: any, i: number, arr: any[]) => {
            const angle = (i / Math.max(arr.length - 1, 1)) * Math.PI * 2;
            const radius = 200; 
            return {
               id: String(n.id || n),
               position: i === 0 ? { x: 250, y: 200 } : { x: 250 + radius * Math.cos(angle), y: 200 + radius * Math.sin(angle) },
               data: { label: typeof n === 'string' ? n : (n.label || n.name || n.id) },
               style: { 
                 background: i === 0 ? 'linear-gradient(135deg, var(--accent), #0056D6)' : 'rgba(255, 255, 255, 0.9)',
                 color: i === 0 ? '#FFF' : 'var(--text-primary)',
                 border: i === 0 ? 'none' : '1px solid var(--glass-border)',
                 borderRadius: '16px',
                 padding: '10px 16px',
                 fontWeight: 600,
                 fontSize: '13px',
                 boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
               }
            }
          });
          
          if (Array.isArray(rawGraph.edges)) {
            parsedEdges = rawGraph.edges.map((e: any, i: number) => ({
              id: `e${i}`,
              source: String(e.source || e[0] || (parsedNodes[0] ? parsedNodes[0].id : '')),
              target: String(e.target || e[1] || (parsedNodes[i] ? parsedNodes[i].id : '')),
              animated: true,
              style: { stroke: 'var(--accent)', strokeWidth: 2, opacity: 0.5 }
            }));
          } else {
             parsedEdges = parsedNodes.map((n, i) => {
               if (i === 0) return null;
               return {
                 id: `edge-${i}`,
                 source: parsedNodes[0].id,
                 target: n.id,
                 animated: true,
                 style: { stroke: 'rgba(0,0,0,0.1)', strokeDasharray: '4,4' }
               };
             }).filter(Boolean) as Edge[];
          }
        } else {
           const mockLabels = ["User", "Context", "History", "Recovery", "Symptoms"];
           parsedNodes = mockLabels.map((name, i) => {
             const angle = (i / 4) * Math.PI * 2;
             return {
                id: name,
                position: i === 0 ? { x: 250, y: 200 } : { x: 250 + 150 * Math.cos(angle), y: 200 + 150 * Math.sin(angle) },
                data: { label: name },
                style: { 
                  background: i === 0 ? 'linear-gradient(135deg, var(--accent), #0056D6)' : 'rgba(255, 255, 255, 0.9)',
                  color: i === 0 ? '#FFF' : 'var(--text-primary)',
                  border: i === 0 ? 'none' : '1px solid var(--glass-border)',
                  borderRadius: '16px',
                  padding: '10px 16px',
                  fontWeight: 600,
                  fontSize: '13px',
                }
             }
           });
           parsedEdges = parsedNodes.map((n, i) => {
               if (i === 0) return null;
               return {
                 id: `edge-${i}`,
                 source: parsedNodes[0].id,
                 target: n.id,
                 animated: true,
                 style: { stroke: 'rgba(0,0,0,0.1)', strokeDasharray: '4,4' }
               };
           }).filter(Boolean) as Edge[];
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
    
    loadData();
  }, []);

  const filteredNodes = search ? nodes.filter(n => n.data.label.toLowerCase().includes(search.toLowerCase())) : nodes;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "16px",
        color: "white",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 600, color: "var(--text-primary)" }}>🧠 Memory Graph</h2>
          <p style={{ margin: "4px 0 0", color: "var(--text-primary)", opacity: 0.6, fontSize: "13px" }}>
            Live view of Cognee's long-term memory network
          </p>
        </div>

        <input
          placeholder="Search node..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: "160px",
            padding: "10px 14px",
            borderRadius: "16px",
            border: "1px solid rgba(0, 0, 0, 0.05)",
            background: "#FFFFFF",
            color: "#1F2937",
            outline: "none",
            fontSize: "13px",
            transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.02)"
          }}
          onFocus={(e) => {
            e.target.style.border = "1px solid var(--accent)";
            e.target.style.boxShadow = "0 8px 24px rgba(99, 102, 241, 0.15)";
            e.target.style.transform = "scale(1.02)";
          }}
          onBlur={(e) => {
            e.target.style.border = "1px solid rgba(0, 0, 0, 0.05)";
            e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.02)";
            e.target.style.transform = "scale(1)";
          }}
        />
      </div>

      {/* Graph Area */}
      <div
        style={{
          flex: 1,
          position: "relative",
          borderRadius: "24px",
          background: "#FFFFFF",
          overflow: "hidden",
          border: "1px solid rgba(0, 0, 0, 0.03)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)",
        }}
      >
        {loading ? (
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "#6B7280", fontSize: "14px" }}>
            Syncing Knowledge Graph...
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            style={{ width: "100%", height: "100%" }}
          >
            <ReactFlow nodes={filteredNodes} edges={edges} fitView>
              <Background color="#ccc" gap={16} />
              <Controls />
              <MiniMap style={{ borderRadius: '12px' }} />
            </ReactFlow>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            position: "absolute",
            right: "16px",
            bottom: "16px",
            background: "rgba(0, 0, 0, 0.03)",
            padding: "8px 14px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "1px solid rgba(0,0,0,0.02)",
            color: "#6B7280"
          }}
        >
          <div style={{ width: "8px", height: "8px", background: "var(--success)", borderRadius: "50%", animation: "pulse 2s infinite" }} />
          Graph Synced
        </motion.div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        {[
          ["Nodes", metrics ? metrics.graph_nodes : "-"],
          ["Edges", metrics ? metrics.graph_edges : "-"],
          ["Avg Confidence", metrics ? `${(metrics.average_confidence * 100).toFixed(0)}%` : "-"],
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              background: "#FFFFFF",
              border: "1px solid rgba(0, 0, 0, 0.03)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)",
              padding: "16px",
              borderRadius: "24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow = "0 12px 32px rgba(0, 0, 0, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.06)";
            }}
          >
            <div style={{ color: "#6B7280", fontSize: "13px", fontWeight: 500 }}>
              {item[0]}
            </div>
            <div style={{ fontSize: "20px", fontWeight: 700, marginTop: "6px", color: "var(--text-primary)" }}>
              {item[1]}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}