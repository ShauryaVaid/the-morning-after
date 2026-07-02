"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import Background from "../components/Background";
import Sidebar from "../components/Sidebar";
import Workspace from "../components/Workspace";
import ContextPanel from "../components/ContextPanel";
import { consumeIsNewSession } from "../lib/session";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  const [selectedFeature, setSelectedFeature] = useState("landing");
  const isNew = consumeIsNewSession();

  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        overflow: "hidden",
        position: "relative",
        color: "var(--text-primary)",
      }}
    >
      <Background />

      <AnimatePresence mode="wait">
        {selectedFeature === "landing" ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              textAlign: "center",
              padding: "24px",
            }}
          >
            {/* Floating Welcoming Card */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="glass-card-strong animate-float"
              style={{
                maxWidth: 480,
                padding: "36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                position: "relative",
                border: "1px solid var(--glass-border-strong)",
                boxShadow: "0 24px 70px rgba(0, 0, 0, 0.5), 0 0 40px rgba(167, 108, 255, 0.15)",
              }}
            >
              {/* Top pill */}
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="chip chip-purple"
                style={{ marginBottom: 20 }}
              >
                <Sparkles size={11} className="animate-pulseDot" />
                Cognee Memory Active
              </motion.div>

              {/* Bot image portrait */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                style={{
                  position: "relative",
                  width: 140,
                  height: 140,
                  borderRadius: "50%",
                  padding: 8,
                  background: "rgba(167, 108, 255, 0.1)",
                  border: "1px solid rgba(167, 108, 255, 0.35)",
                  boxShadow: "0 8px 32px rgba(167, 108, 255, 0.25)",
                  marginBottom: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <Image
                  src="/doug.png"
                  alt="Doug"
                  width={130}
                  height={130}
                  priority
                  style={{ borderRadius: "50%", objectFit: "cover" }}
                />
              </motion.div>

              {/* Title & Slogan */}
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{
                  fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                  fontSize: 54,
                  fontWeight: 800,
                  letterSpacing: "-2px",
                  margin: 0,
                  lineHeight: 1.1,
                }}
                className="gradient-text-animated"
              >
                Doug
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  margin: "8px 0 0 0",
                  letterSpacing: "0.2px",
                }}
              >
                I remember what you forgot.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                style={{
                  fontSize: 14,
                  color: "var(--text-muted)",
                  margin: "14px 0 28px 0",
                  lineHeight: 1.6,
                }}
              >
                The hangover recovery companion that retains every drink, promise, and activity in a local Cognee database — and recalls them when you need them most.
              </motion.p>

              {/* Begin button */}
              <motion.button
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedFeature("chat")}
                className="btn-primary"
                style={{ fontSize: 15, padding: "14px 32px", borderRadius: 14, width: "100%" }}
              >
                {isNew ? "Start Recovery Session" : "Welcome Back — Continue"}
                <ArrowRight size={14} style={{ marginLeft: 6 }} />
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="workspace"
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              zIndex: 10,
            }}
          >
            <Sidebar selectedFeature={selectedFeature} onSelectFeature={setSelectedFeature} />
            <div style={{ flex: 1, display: "flex", minWidth: 0 }}>
              <Workspace selectedFeature={selectedFeature} />
            </div>
            <ContextPanel selectedFeature={selectedFeature} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
