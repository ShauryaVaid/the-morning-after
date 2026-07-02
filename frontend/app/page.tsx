"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import styles from "./Landing.module.css";
import Background from "../components/Background";
import Doug from "../components/Doug";
import Sidebar from "../components/Sidebar";
import Workspace from "../components/Workspace";
import ContextPanel from "../components/ContextPanel";

import { Agentation } from "agentation";

export default function Home() {
  const [selectedFeature, setSelectedFeature] = useState("landing");

  return (
    <main style={{ width: "100vw", height: "100vh", display: "flex", overflow: "hidden", position: "relative" }}>
      <Background />

      <AnimatePresence mode="wait">
        {selectedFeature === "landing" ? (
          // --- HERO LANDING ---
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10
            }}
          >
            <div style={{ transform: "scale(1.2)", marginBottom: "40px" }}>
              <Doug />
            </div>
            
            <h1 style={{ fontSize: "48px", fontWeight: 700, margin: "0 0 16px 0", letterSpacing: "-1px" }}>
              The Morning After
            </h1>
            <p style={{ fontSize: "18px", color: "var(--text-primary)", opacity: 0.6, marginBottom: "48px", letterSpacing: "0.5px" }}>
              AI Recovery Companion Powered by Cognee
            </p>

            <button
              onClick={() => setSelectedFeature("chat")}
              style={{
                padding: "16px 48px",
                fontSize: "18px",
                fontWeight: 600,
                color: "#FFF",
                background: "var(--accent)",
                border: "none",
                borderRadius: "32px",
                cursor: "pointer",
                boxShadow: "0 10px 25px rgba(99, 102, 241, 0.4)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05) translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(99, 102, 241, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1) translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(99, 102, 241, 0.4)";
              }}
            >
              Start Session
            </button>
          </motion.div>
        ) : (
          // --- 3-COLUMN LAYOUT ---
          <motion.div
            key="workspace"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              zIndex: 10
            }}
          >
            {/* 1. Left Sidebar */}
            <Sidebar selectedFeature={selectedFeature} onSelectFeature={setSelectedFeature} />

            {/* 2. Main Workspace (Center) */}
            <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "40px" }}>
              <Workspace selectedFeature={selectedFeature} />
            </div>

            {/* 3. Right Context Panel */}
            <ContextPanel selectedFeature={selectedFeature} />
          </motion.div>
        )}
      </AnimatePresence>

      <Agentation />
    </main>
  );
}