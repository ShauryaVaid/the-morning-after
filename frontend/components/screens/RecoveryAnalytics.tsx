"use client";

import { useEffect, useState } from "react";
import { fetchDemoState, fetchMetrics, logActivity } from "../../services/api";
import { motion } from "framer-motion";
import { Droplet, Moon, Pill, TrendingUp, Plus, Loader2, Sparkles } from "lucide-react";
import { getOrCreateSessionId } from "../../lib/session";

export default function RecoveryAnalytics() {
  const [score, setScore] = useState(25);
  const [hydration, setHydration] = useState(20);
  const [sleep, setSleep] = useState(30);
  const [medication, setMedication] = useState(false);
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [loggingType, setLoggingType] = useState<string | null>(null);
  const [scoreHistory, setScoreHistory] = useState<number[]>([25]);

  const loadData = async () => {
    try {
      const session_id = getOrCreateSessionId();
      const stateRes = await fetchDemoState(session_id);
      const metricsRes = await fetchMetrics(session_id);

      setScore(stateRes.recovery_score || 0);
      setHydration(stateRes.episode?.hydration_level ?? 20);
      setSleep(stateRes.episode?.sleep_quality ?? 30);
      setMedication(stateRes.episode?.medication_taken ?? false);
      setScoreHistory(stateRes.episode?.score_history || [25]);
      setMetrics(metricsRes);
    } catch (err) {
      console.error("Failed to fetch analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogActivity = async (type: string, _message: string) => {
    if (loggingType) return;
    setLoggingType(type);

    try {
      const res = await logActivity(type, getOrCreateSessionId());
      if (res.status === "success") {
        await loadData();
      }
    } catch (err) {
      console.error("Error logging activity:", err);
    } finally {
      setLoggingType(null);
    }
  };

  // Pad history to show 7 progression steps
  const trend = [...scoreHistory];
  while (trend.length < 7) {
    trend.unshift(trend[0] || 25);
  }
  if (trend.length > 7) {
    trend.splice(0, trend.length - 7);
  }

  const subMetrics = [
    {
      id: "hydration",
      title: "Hydration",
      value: `${hydration}%`,
      icon: Droplet,
      color: "#38BDF8",
      bgColor: "rgba(56, 189, 248, 0.08)",
      desc: "Based on water intake",
      buttonText: "Log 1 Glass",
      actionText: "I drank a glass of water",
      progress: hydration,
    },
    {
      id: "sleep",
      title: "Rest Status",
      value: `${sleep}%`,
      icon: Moon,
      color: "#A76CFF",
      bgColor: "rgba(167, 108, 255, 0.08)",
      desc: "Based on sleep log",
      buttonText: "Log 2hr Sleep",
      actionText: "I took a nap to rest",
      progress: sleep,
    },
    {
      id: "medication",
      title: "Medication",
      value: medication ? "Taken" : "None",
      icon: Pill,
      color: "#F472B6",
      bgColor: "rgba(244, 114, 182, 0.08)",
      desc: "Ibuprofen / Medication",
      buttonText: "Log Medication",
      actionText: "I took ibuprofen",
      progress: medication ? 100 : 0,
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        color: "var(--text-primary)",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        fontFamily: "'Inter', sans-serif",
        gap: 20,
        overflowY: "auto",
      }}
    >
      {/* Top Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          padding: 28,
          display: "flex",
          alignItems: "center",
          gap: 32,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative background blur */}
        <div style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167, 108, 255, 0.2) 0%, transparent 70%)",
          filter: "blur(20px)",
        }} />

        <div style={{ position: "relative", width: 130, height: 130, flexShrink: 0 }}>
          <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="7" />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="url(#dashboard-score-gradient)"
              strokeWidth="7"
              strokeLinecap="round"
              initial={{ strokeDasharray: "0 264" }}
              animate={{ strokeDasharray: `${(score / 100) * 264} 264` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="dashboard-score-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#A76CFF" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: 34,
                fontWeight: 800,
                fontFamily: "'Space Grotesk', sans-serif",
                color: "#FFFFFF",
                textShadow: "0 0 12px rgba(167, 108, 255, 0.5)",
              }}
            >
              {score}%
            </div>
            <div style={{ fontSize: 9, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>
              Status
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <Sparkles size={13} style={{ color: "var(--accent-purple)" }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1.5 }}>
              Recovery Index
            </span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", marginBottom: 6, fontFamily: "'Space Grotesk', sans-serif" }}>
            {score < 30 ? "🤕 Hanging On..." : score < 60 ? "☕ Coming Around" : score < 85 ? "🔋 Feeling Better" : "🦁 Completely Cured!"}
          </div>
          <div style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Calculated in real-time by analyzing hydration patterns, rest periods, and medication ingestion logs within your Cognee semantic index.
          </div>
        </div>
      </motion.div>

      {/* Sub metrics & Quick log section */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {subMetrics.map((metric, idx) => {
          const Icon = metric.icon;
          const isLogging = loggingType === metric.id;
          return (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card"
              style={{
                flex: "1 1 240px",
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                position: "relative",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: metric.bgColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: metric.color,
                    border: `1px solid ${metric.color}25`,
                  }}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>{metric.title}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{metric.desc}</div>
                  </div>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: metric.color }}>{metric.value}</div>
              </div>

              {/* Progress track */}
              <div style={{
                width: "100%",
                height: 6,
                background: "rgba(255, 255, 255, 0.05)",
                borderRadius: 99,
                overflow: "hidden",
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.progress}%` }}
                  style={{
                    height: "100%",
                    background: metric.color,
                    borderRadius: 99,
                  }}
                />
              </div>

              {/* Quick log button */}
              <button
                disabled={!!loggingType}
                onClick={() => handleLogActivity(metric.id, metric.actionText)}
                className="btn-ghost"
                style={{
                  width: "100%",
                  height: 36,
                  padding: 0,
                  fontSize: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  borderColor: `${metric.color}20`,
                  background: isLogging ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.02)",
                  opacity: loggingType && !isLogging ? 0.5 : 1,
                }}
              >
                {isLogging ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <Plus size={12} />
                )}
                {isLogging ? "Logging..." : metric.buttonText}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Live trend chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="glass-card"
        style={{
          padding: 24,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 220,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <TrendingUp size={14} style={{ color: "var(--accent-purple)" }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1.2 }}>
                Recovery Trend
              </span>
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>
              Score progress chart (incremental points)
            </div>
          </div>
          <div className="chip chip-purple">Live sync</div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 16,
            padding: "10px 10px 0 10px",
          }}
        >
          {trend.map((value, idx) => {
            const isLast = idx === trend.length - 1;
            const heightPct = Math.max(value, 6);
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  flex: 1,
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: isLast ? "var(--text-primary)" : "var(--text-muted)" }}>
                  {value}%
                </div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct * 1.5}px` }}
                  transition={{ delay: 0.3 + idx * 0.04, type: "spring", damping: 15 }}
                  style={{
                    width: "100%",
                    maxWidth: 44,
                    borderRadius: "6px 6px 0 0",
                    background: isLast
                      ? "linear-gradient(180deg, #A76CFF, #38BDF8)"
                      : "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))",
                    boxShadow: isLast ? "0 0 20px rgba(167, 108, 255, 0.4)" : "none",
                    border: isLast ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.03)",
                  }}
                />
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    color: isLast ? "var(--accent-purple)" : "var(--text-muted)",
                    letterSpacing: 0.5,
                  }}
                >
                  Step {idx + 1}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
