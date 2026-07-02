"use client";

import { useEffect, useState } from "react";
import { fetchDemoState, improveMemory, forgetMemory } from "../../services/api";
import { ChevronDown, ChevronUp, Database, Brain, Clock, ShieldAlert, Zap, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getOrCreateSessionId, clearSessionId } from "../../lib/session";

export default function MemoryInspectorScreen() {
  const [memories, setMemories] = useState<any[]>([]);
  const [dataset, setDataset] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [runningAction, setRunningAction] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const session_id = getOrCreateSessionId();
      const stateRes = await fetchDemoState(session_id);
      const inspectorData = stateRes.inspector?.memories || [];
      setDataset(stateRes.inspector?.dataset || `session_${session_id}`);

      const mapped = inspectorData.map((item: any, i: number) => {
        const content = String(item.content ?? item.details ?? item.text ?? "");
        return {
          title: `Memory Node #${i + 1}`,
          type: item.type || "Knowledge Graph",
          confidence: item.confidence ? (typeof item.confidence === "string" ? item.confidence : `${Math.round(item.confidence * 100)}%`) : "95%",
          tag: item.tag || "memory",
          details: content,
          created: item.created ? String(eventTime(item.created)) : "—",
        };
      });

      setMemories(mapped);
    } catch (err) {
      console.error("Failed to fetch inspector state:", err);
    } finally {
      setLoading(false);
    }
  };

  const eventTime = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return iso?.slice(11, 19) || "—";
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleImprove = async () => {
    if (runningAction) return;
    setRunningAction("improve");
    setStatus("Running Cognee graph optimization pipeline...");
    setError("");

    try {
      const res = await improveMemory();
      if (res.status === "success" || res.status === "completed") {
        setStatus("Cognee memory graph optimized successfully!");
        await loadData();
      } else {
        setError(res.error || "Failed to optimize memory graph.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to call backend optimization API.");
    } finally {
      setRunningAction(null);
      setTimeout(() => setStatus(""), 4000);
    }
  };

  const handleForget = async () => {
    if (runningAction) return;
    setRunningAction("forget");
    setStatus("Clearing Cognee dataset & recovery sessions...");
    setError("");

    try {
      await forgetMemory(getOrCreateSessionId());
      clearSessionId(); // reset localStorage session ID
      setStatus("Memory forgotten successfully! Reloading session...");
      
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (err: any) {
      setError(err.message || "Failed to clear Cognee dataset.");
      setRunningAction(null);
    }
  };

  const filtered = memories.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.details.toLowerCase().includes(search.toLowerCase()) ||
      m.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        color: "var(--text-primary)",
        boxSizing: "border-box",
        fontFamily: "'Inter', sans-serif",
        gap: 16,
        overflowY: "auto",
      }}
    >
      {/* Toolbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <div className="chip chip-blue">
          <Database size={12} />
          {dataset} · {memories.length} entries
        </div>

        <input
          placeholder="Search memory graph..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-dark"
          style={{ width: 240, padding: "8px 12px", fontSize: 13, height: 38 }}
        />
      </div>

      {/* Action status indicators */}
      <AnimatePresence>
        {status && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              background: "rgba(34,197,94,0.1)",
              border: "1px solid rgba(34,197,94,0.3)",
              color: "#bbd",
              fontSize: 12.5,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <CheckCircle2 size={14} style={{ color: "var(--success)" }} />
            {status}
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#fca5a5",
              fontSize: 12.5,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <AlertCircle size={14} style={{ color: "var(--danger)" }} />
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, paddingRight: 4, minHeight: 0 }}>
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 40, color: "var(--text-muted)", gap: 12 }}>
            <span className="typing-dots"><span /><span /><span /></span>
            <div style={{ fontSize: 13 }}>Scanning Cognee database...</div>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: 40, color: "var(--text-muted)", padding: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 44 }}>🔍</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-secondary)" }}>
              No memories found.
            </div>
            {memories.length === 0 ? (
              <div style={{ fontSize: 13, maxWidth: 280, lineHeight: 1.5 }}>
                Doug hasn't logged anything into Cognee database yet. Introduce yourself in the chat window.
              </div>
            ) : (
              <div style={{ fontSize: 13 }}>No entries match your search.</div>
            )}
          </div>
        ) : (
          filtered.map((memory, index) => {
            const isExpanded = expandedId === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.03, 0.4) }}
                onClick={() => setExpandedId(isExpanded ? null : index)}
                className="glass-card"
                style={{
                  padding: 16,
                  cursor: "pointer",
                  borderLeft: `3px solid ${isExpanded ? "var(--accent-purple)" : "transparent"}`,
                  background: isExpanded ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.01)",
                  transition: "background 0.25s ease, border 0.25s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: "rgba(167, 108, 255, 0.12)",
                      border: "1px solid rgba(167, 108, 255, 0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--accent-purple)",
                      flexShrink: 0,
                    }}
                  >
                    <Brain size={16} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>
                      {memory.title}
                    </div>
                    <div style={{ display: "flex", gap: 12, marginTop: 4, fontSize: 11, color: "var(--text-muted)" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <Clock size={10} /> {memory.created}
                      </span>
                      <span>{memory.type}</span>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "rgba(34, 197, 94, 0.12)",
                      border: "1px solid rgba(34, 197, 94, 0.25)",
                      color: "#86efac",
                      fontSize: 10.5,
                      fontWeight: 700,
                    }}
                  >
                    {memory.confidence}
                  </div>

                  <div style={{ color: "var(--text-muted)" }}>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{
                        marginTop: 14,
                        paddingTop: 14,
                        borderTop: "1px solid var(--glass-border)",
                        color: "var(--text-secondary)",
                        fontSize: 13,
                        lineHeight: 1.6,
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                      }}
                    >
                      {memory.details || "(empty)"}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Action buttons (real API wrappers) */}
      <div style={{ display: "flex", gap: 12, flexShrink: 0, marginTop: 4 }}>
        <button
          disabled={!!runningAction}
          onClick={handleImprove}
          style={{
            flex: 1,
            height: 44,
            borderRadius: 14,
            border: "none",
            background: "var(--grad-primary)",
            color: "white",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 13.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            boxShadow: "var(--shadow-glow-purple)",
          }}
        >
          {runningAction === "improve" ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Zap size={14} />
          )}
          Optimize Memory Graph
        </button>

        <button
          disabled={!!runningAction}
          onClick={handleForget}
          style={{
            flex: 1,
            height: 44,
            borderRadius: 14,
            border: "1px solid var(--danger)",
            background: "transparent",
            color: "var(--danger)",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 13.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {runningAction === "forget" ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <ShieldAlert size={14} />
          )}
          Reset Doug's Memory
        </button>
      </div>
    </div>
  );
}
