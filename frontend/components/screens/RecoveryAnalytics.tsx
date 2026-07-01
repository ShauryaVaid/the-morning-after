"use client";

export default function RecoveryAnalytics() {
  const metrics = [
    { title: "Recovery Score", value: "96%" },
    { title: "Memory Health", value: "98%" },
    { title: "Recall Accuracy", value: "94%" },
  ];

  const trend = [45, 58, 63, 70, 82, 90, 96];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        color: "white",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}

      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>📈 Recovery Analytics</h2>

        <p
          style={{
            marginTop: 6,
            color: "#9FB3E8",
            fontSize: 13,
          }}
        >
          Doug's memory recovery performance over time.
        </p>
      </div>

      {/* Progress */}

      <div
        style={{
          background: "rgba(255,255,255,.05)",
          borderRadius: 18,
          padding: 18,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <span>Overall Recovery</span>
          <span style={{ color: "#79A9FF", fontWeight: 700 }}>96%</span>
        </div>

        <div
          style={{
            width: "100%",
            height: 12,
            background: "rgba(255,255,255,.08)",
            borderRadius: 20,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "96%",
              height: "100%",
              background:
                "linear-gradient(90deg,#4F7CFF,#63E1FF)",
            }}
          />
        </div>
      </div>

      {/* Graph */}

      <div
        style={{
          flex: 1,
          background:
            "radial-gradient(circle,#132b67,#0c1838)",
          borderRadius: 22,
          padding: 20,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 18,
        }}
      >
        {trend.map((value, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 26,
                height: value * 2,
                borderRadius: 20,
                background:
                  "linear-gradient(to top,#4F7CFF,#7CC8FF)",
                boxShadow: "0 0 12px rgba(90,150,255,.6)",
              }}
            />

            <span
              style={{
                fontSize: 11,
                color: "#9FB3E8",
              }}
            >
              D{index + 1}
            </span>
          </div>
        ))}
      </div>

      {/* Metrics */}

      <div
        style={{
          display: "flex",
          gap: 12,
        }}
      >
        {metrics.map((metric) => (
          <div
            key={metric.title}
            style={{
              flex: 1,
              background: "rgba(255,255,255,.05)",
              borderRadius: 16,
              padding: 14,
            }}
          >
            <div
              style={{
                color: "#9FB3E8",
                fontSize: 13,
              }}
            >
              {metric.title}
            </div>

            <div
              style={{
                marginTop: 6,
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {metric.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}