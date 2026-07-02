"use client";

interface FeaturePanelProps {
  selectedFeature: string;
  setSelectedFeature: (feature: string) => void;
}

const features = [
  { id: "memory", icon: "🧠", title: "Memory Graph Viewer" },
  { id: "recovery", icon: "📈", title: "Recovery Analytics" },
  { id: "timeline", icon: "🕒", title: "Symptom Timeline" },
  { id: "chat", icon: "💬", title: "Chat with Doug" },
  { id: "inspector", icon: "🔍", title: "Memory Inspector" },
  { id: "settings", icon: "⚙️", title: "Memory Settings" },
  { id: "feedback", icon: "⭐", title: "Feedback" },
];

export default function FeaturePanel({
  selectedFeature,
  setSelectedFeature,
}: FeaturePanelProps) {
  return (
    <div
      style={{
        width: "380px",
        height: "640px",
        background: "rgba(20,25,45,.58)",
        backdropFilter: "blur(24px)",
        borderRadius: "28px",
        border: "1px solid rgba(255,255,255,.08)",
        boxShadow: "0 0 35px rgba(70,120,255,.18)",
        padding: "26px",
        color: "white",
        overflowY: "auto",
      }}
    >
      <h1
        style={{
          margin: 0,
          marginBottom: "25px",
          fontSize: "38px",
          fontWeight: 700,
        }}
      >
        ✨ Features
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {features.map((feature) => {
          const active = selectedFeature === feature.id;

          return (
            <div
              key={feature.id}
              onClick={() => setSelectedFeature(feature.id)}
              style={{
                cursor: "pointer",

                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                padding: "18px 20px",

                borderRadius: "18px",

                transition: ".25s",

                background: active
                  ? "linear-gradient(135deg,#4f7cff,#6d5cff)"
                  : "rgba(255,255,255,.05)",

                border: active
                  ? "1px solid rgba(120,160,255,.5)"
                  : "1px solid rgba(255,255,255,.06)",

                boxShadow: active
                  ? "0 0 20px rgba(80,120,255,.35)"
                  : "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "center",
                  fontSize: "18px",
                }}
              >
                <span style={{ fontSize: "26px" }}>
                  {feature.icon}
                </span>

                {feature.title}
              </div>

              <span
                style={{
                  fontSize: "22px",
                }}
              >
                ›
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}