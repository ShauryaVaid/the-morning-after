"use client";

import { useEffect, useState } from "react";
import { fetchDemoState } from "../../services/api";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function MemoryInspectorScreen() {
  const [memories, setMemories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const stateRes = await fetchDemoState();
        const inspectorData = stateRes.inspector || [];
        
        const mapped = inspectorData.map((item: any, i: number) => {
          if (typeof item === 'string') {
            return {
              title: `Memory Log ${i+1}`,
              type: "Observation",
              confidence: "99%",
              tag: "Fact",
              details: item,
              created: "Just now"
            };
          }
          return {
            title: item.title || item.name || `Memory Item ${i+1}`,
            type: item.type || item.category || "Entity",
            confidence: item.confidence ? `${(item.confidence * 100).toFixed(0)}%` : "95%",
            tag: item.tag || item.label || "General",
            details: item.details || item.text || JSON.stringify(item),
            created: item.created || new Date().toLocaleDateString()
          };
        });
        
        setMemories(mapped);
      } catch (err) {
        console.error("Failed to fetch inspector state:", err);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  const filteredMemories = memories.filter(m => 
    m.title.toLowerCase().includes(search.toLowerCase()) || 
    (m.details && m.details.toLowerCase().includes(search.toLowerCase())) ||
    m.type.toLowerCase().includes(search.toLowerCase()) ||
    m.tag.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        color: "white",
        boxSizing: "border-box",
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
          <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 600, color: "var(--text-primary)" }}>🔍 Memory Inspector</h2>
          <p style={{ marginTop: "4px", color: "var(--text-primary)", opacity: 0.6, fontSize: "13px" }}>
            Inspect raw facts and embeddings stored inside Cognee's long-term memory.
          </p>
        </div>

        <input
          placeholder="Search memory..."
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

      {/* Column Headers */}
      <div style={{ display: "flex", padding: "0 16px 8px 16px", color: "var(--text-primary)", opacity: 0.5, fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
        <div style={{ flex: 2 }}>Node</div>
        <div style={{ flex: 1 }}>Type</div>
        <div style={{ flex: 1, textAlign: "right" }}>Confidence</div>
        <div style={{ width: "24px" }} />
      </div>

      {/* Memory Table */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          paddingRight: "4px"
        }}
      >
        {loading ? (
          <div style={{ color: "#6B7280", textAlign: "center", marginTop: "40px", fontSize: "13px" }}>Scanning Memory Graph...</div>
        ) : filteredMemories.length === 0 ? (
          <div style={{ color: "#6B7280", textAlign: "center", marginTop: "40px", fontSize: "13px" }}>No memories match your search.</div>
        ) : (
          filteredMemories.map((memory, index) => {
            const isExpanded = expandedId === index;
            
            return (
              <div
                key={index}
                onClick={() => setExpandedId(isExpanded ? null : index)}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px",
                  border: "1px solid rgba(0, 0, 0, 0.03)",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.02)",
                  transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.01)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.02)";
                }}
              >
                {/* Row Summary */}
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div style={{ flex: 2, display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{memory.title}</span>
                    <span style={{ fontSize: "11px", color: "var(--text-primary)", opacity: 0.5, marginTop: "2px" }}>Created: {memory.created}</span>
                  </div>
                  
                  <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
                    <span style={{ background: "rgba(0, 122, 255, 0.1)", color: "#007AFF", border: "1px solid rgba(0, 122, 255, 0.2)", padding: "4px 8px", borderRadius: "8px", fontSize: "11px", fontWeight: 600 }}>
                      {memory.type}
                    </span>
                  </div>
                  
                  <div style={{ flex: 1, textAlign: "right", color: "var(--success)", fontWeight: 700, fontSize: "13px" }}>
                    {memory.confidence}
                  </div>
                  
                  <div style={{ width: "24px", display: "flex", justifyContent: "flex-end", color: "var(--text-primary)", opacity: 0.3 }}>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(0,0,0,0.05)", animation: "fadeIn 0.3s ease" }}>
                    <div style={{ color: "var(--text-primary)", opacity: 0.8, fontSize: "13px", lineHeight: "1.6", marginBottom: "12px" }}>
                      {memory.details}
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span style={{ background: "rgba(255, 149, 0, 0.1)", color: "#FF9500", border: "1px solid rgba(255, 149, 0, 0.2)", padding: "4px 8px", borderRadius: "8px", fontSize: "11px", fontWeight: 600 }}>
                        {memory.tag}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: "16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#FFFFFF",
          border: "1px solid rgba(0, 0, 0, 0.03)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.04)",
          padding: "16px 20px",
          borderRadius: "20px",
        }}
      >
        <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)", opacity: 0.6 }}>Total Nodes Indexed</span>
        <span
          style={{
            color: "var(--accent)",
            fontWeight: 700,
            fontSize: "18px"
          }}
        >
          {loading ? "-" : memories.length}
        </span>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}