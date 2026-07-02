"use client";

import { motion } from "framer-motion";

export default function ArchitectureScreen() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>⚙️ System Architecture</h2>
        <p style={{ marginTop: "4px", color: "var(--text-primary)", opacity: 0.6, fontSize: "13px" }}>
          How Cognee Memory Agent connects to the Agentation MCP & React Frontend.
        </p>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "32px", alignItems: "center", justifyContent: "center", overflowY: "auto" }}>
        
        {/* React Frontend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ width: "300px", background: "var(--accent)", borderRadius: "20px", padding: "20px", color: "#FFF", textAlign: "center", boxShadow: "0 12px 32px rgba(0, 122, 255, 0.3)" }}
        >
          <div style={{ fontWeight: 700, fontSize: "16px" }}>React Frontend (Next.js)</div>
          <div style={{ fontSize: "12px", opacity: 0.8, marginTop: "8px" }}>Zustand Store, Framer Motion, SSE Client</div>
        </motion.div>

        {/* Down Arrow */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ width: "2px", height: "40px", background: "linear-gradient(to bottom, var(--accent), var(--text-primary))", opacity: 0.3 }}
        />

        {/* FastAPI Backend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ width: "400px", background: "#FFF", border: "1px solid var(--glass-border)", borderRadius: "20px", padding: "20px", textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.05)" }}
        >
          <div style={{ fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>FastAPI Backend</div>
          <div style={{ fontSize: "12px", color: "var(--text-primary)", opacity: 0.6, marginTop: "8px" }}>Python, Server-Sent Events (SSE) Streaming</div>
          
          <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
            <div style={{ flex: 1, background: "rgba(0,0,0,0.03)", padding: "12px", borderRadius: "12px" }}>
              <div style={{ fontWeight: 600, fontSize: "13px", color: "var(--text-primary)" }}>AIRecoveryAgent</div>
              <div style={{ fontSize: "11px", color: "var(--text-primary)", opacity: 0.5, marginTop: "4px" }}>Yields Pipeline States</div>
            </div>
            <div style={{ flex: 1, background: "rgba(0,0,0,0.03)", padding: "12px", borderRadius: "12px" }}>
              <div style={{ fontWeight: 600, fontSize: "13px", color: "var(--text-primary)" }}>LLM Service</div>
              <div style={{ fontSize: "11px", color: "var(--text-primary)", opacity: 0.5, marginTop: "4px" }}>Streams text chunks</div>
            </div>
          </div>
        </motion.div>

        {/* Bi-directional arrows */}
        <div style={{ display: "flex", gap: "80px" }}>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ width: "2px", height: "40px", background: "linear-gradient(to bottom, var(--text-primary), var(--success))", opacity: 0.3 }}
          />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ width: "2px", height: "40px", background: "linear-gradient(to bottom, var(--text-primary), var(--warning))", opacity: 0.3 }}
          />
        </div>

        {/* Integration Layer */}
        <div style={{ display: "flex", gap: "24px" }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ width: "220px", background: "#FFF", border: "1px solid var(--glass-border)", borderRadius: "20px", padding: "20px", textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.05)" }}
          >
            <div style={{ fontWeight: 700, fontSize: "16px", color: "var(--success)" }}>Cognee Engine</div>
            <div style={{ fontSize: "12px", color: "var(--text-primary)", opacity: 0.6, marginTop: "8px" }}>Knowledge Graph Memory</div>
            <div style={{ marginTop: "12px", fontSize: "11px", color: "var(--text-primary)", opacity: 0.8 }}>
              • Neo4j / NetworkX<br/>
              • Embedding Search<br/>
              • Context Retrieval
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ width: "220px", background: "#FFF", border: "1px solid var(--glass-border)", borderRadius: "20px", padding: "20px", textAlign: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.05)" }}
          >
            <div style={{ fontWeight: 700, fontSize: "16px", color: "var(--warning)" }}>Agentation MCP</div>
            <div style={{ fontSize: "12px", color: "var(--text-primary)", opacity: 0.6, marginTop: "8px" }}>Model Context Protocol</div>
            <div style={{ marginTop: "12px", fontSize: "11px", color: "var(--text-primary)", opacity: 0.8 }}>
              • Standardized Interface<br/>
              • Tool Execution<br/>
              • Secure Sandboxing
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
