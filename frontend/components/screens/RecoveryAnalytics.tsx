"use client";

import { useEffect, useState } from "react";
import { fetchDemoState, fetchMetrics } from "../../services/api";

export default function RecoveryAnalytics() {
  const [score, setScore] = useState(0);
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [stateRes, metricsRes] = await Promise.all([
          fetchDemoState(),
          fetchMetrics()
        ]);
        
        setScore(stateRes.recovery_score || 0);
        setMetrics(metricsRes);
      } catch (err) {
        console.error("Failed to fetch analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
    // Optional: Auto-refresh every 5 seconds to show live updates
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Generate a dynamic trend leading up to the current score for visual effect
  const generateTrend = (finalScore: number) => {
    if (finalScore === 0) return [10, 15, 12, 18, 20, 25, 0];
    return [
      Math.max(0, finalScore - 40),
      Math.max(0, finalScore - 30),
      Math.max(0, finalScore - 25),
      Math.max(0, finalScore - 15),
      Math.max(0, finalScore - 10),
      Math.max(0, finalScore - 5),
      finalScore
    ];
  };

  const trend = generateTrend(score);
  
  const displayMetrics = metrics ? [
    { title: "Avg Recall Time", value: `${metrics.average_recall_time_ms}ms` },
    { title: "Graph Nodes", value: metrics.graph_nodes },
    { title: "LLM Latency", value: `${metrics.llm_latency_ms}ms` },
  ] : [
    { title: "Avg Recall Time", value: "..." },
    { title: "Graph Nodes", value: "..." },
    { title: "LLM Latency", value: "..." },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "16px",
        color: "white",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 600, color: "#1F2937" }}>📈 Recovery Analytics</h2>
        <p style={{ marginTop: "4px", color: "#6B7280", fontSize: "13px" }}>
          Live updates on Doug's brain performance and your recovery.
        </p>
      </div>

      {/* Progress */}
      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid rgba(0, 0, 0, 0.03)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)",
          borderRadius: "24px",
          padding: "20px",
          marginBottom: "16px",
          transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
          <span style={{ fontSize: "14px", fontWeight: 500, color: "#6B7280" }}>Overall Recovery Score</span>
          <span style={{ color: "#007AFF", fontWeight: 700, fontSize: "16px" }}>{score}%</span>
        </div>

        <div
          style={{
            width: "100%",
            height: "10px",
            background: "rgba(0, 0, 0, 0.06)",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              width: `${score}%`,
              height: "100%",
              background: "linear-gradient(90deg, #007AFF, #34C759)",
              borderRadius: "12px",
              transition: "width 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            }}
          />
        </div>
      </div>

      {/* Graph */}
      <div
        style={{
          flex: 1,
          background: "#FFFFFF",
          border: "1px solid rgba(0, 0, 0, 0.03)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)",
          borderRadius: "24px",
          padding: "20px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "16px",
          position: "relative",
          overflow: "hidden",
          transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        }}
      >
        {loading ? (
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "#6B7280", fontSize: "14px" }}>Loading...</div>
        ) : (
          trend.map((value, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                zIndex: 1
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: `${Math.max(value * 1.5, 4)}px`,
                  borderRadius: "8px",
                  background: index === trend.length - 1 
                    ? "linear-gradient(to top, #007AFF, #34C759)" 
                    : "rgba(0,0,0,0.06)",
                  transition: "height 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                }}
              />
              <span style={{ fontSize: "12px", fontWeight: 600, color: index === trend.length - 1 ? "#007AFF" : "#9CA3AF" }}>
                D{index + 1}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Metrics */}
      <div style={{ display: "flex", gap: "12px" }}>
        {displayMetrics.map((metric, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background: "#FFFFFF",
              border: "1px solid rgba(0, 0, 0, 0.03)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)",
              borderRadius: "24px",
              padding: "16px",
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
              {metric.title}
            </div>
            <div style={{ marginTop: "6px", fontSize: "20px", fontWeight: 700, color: "#1F2937" }}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}