"use client";

import { motion } from "framer-motion";
import { User, Activity } from "lucide-react";

export default function LandingScreen() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        boxSizing: "border-box",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        style={{
          width: "360px",
          background: "var(--glass-bg)",
          borderRadius: "32px",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.08)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "32px",
          boxSizing: "border-box",
        }}
      >
        {/* Profile Image container (Glass style) */}
        <div
          style={{
            width: "140px",
            height: "140px",
            borderRadius: "50%",
            padding: "8px",
            background: "rgba(255, 255, 255, 0.5)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
            border: "1px solid rgba(255,255,255,0.8)",
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <img
            src="/doug.png"
            alt="Doug"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover"
            }}
          />
        </div>

        {/* Name & Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
          <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}>Doug The AI</h2>
          <div style={{ width: "20px", height: "20px", background: "var(--success)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "12px" }}>
            ✓
          </div>
        </div>

        {/* Description */}
        <p style={{ margin: 0, fontSize: "14px", color: "var(--text-primary)", opacity: 0.7, textAlign: "center", lineHeight: "1.5", marginBottom: "32px" }}>
          Your personal AI Recovery Companion who focuses on memory retention & health.
        </p>

        {/* Stats & Action */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-primary)", fontSize: "14px", fontWeight: 500 }}>
              <User size={16} opacity={0.5} />
              <span>312</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-primary)", fontSize: "14px", fontWeight: 500 }}>
              <Activity size={16} opacity={0.5} />
              <span>48</span>
            </div>
          </div>
          
          <button
            style={{
              background: "#FFFFFF",
              border: "1px solid rgba(0,0,0,0.05)",
              padding: "10px 20px",
              borderRadius: "20px",
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--text-primary)",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.03)";
            }}
          >
            Follow +
          </button>
        </div>
      </motion.div>
    </div>
  );
}
