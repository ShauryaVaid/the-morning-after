"use client";

export default function FeedbackScreen() {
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

      <div style={{ marginBottom: 22 }}>
        <h2 style={{ margin: 0 }}>⭐ Feedback</h2>

        <p
          style={{
            marginTop: 6,
            color: "#9FB3E8",
            fontSize: 13,
          }}
        >
          Help Doug become smarter after every conversation.
        </p>
      </div>

      {/* Rating */}

      <div
        style={{
          background: "rgba(255,255,255,.05)",
          borderRadius: 18,
          padding: 20,
          marginBottom: 18,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 34,
            marginBottom: 12,
          }}
        >
          ⭐ ⭐ ⭐ ⭐ ⭐
        </div>

        <div
          style={{
            color: "#BFD2FF",
            fontSize: 14,
          }}
        >
          Rate Doug's memory performance
        </div>
      </div>

      {/* Feedback Box */}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <label
          style={{
            marginBottom: 10,
            color: "#BFD2FF",
          }}
        >
          Your Feedback
        </label>

        <textarea
          placeholder="Tell us how Doug handled your memories today..."
          style={{
            flex: 1,
            resize: "none",
            borderRadius: 18,
            border: "1px solid rgba(255,255,255,.08)",
            background: "rgba(255,255,255,.05)",
            color: "white",
            padding: 18,
            outline: "none",
            fontSize: 14,
            lineHeight: "24px",
          }}
        />

        <button
          style={{
            marginTop: 18,
            height: 52,
            border: "none",
            borderRadius: 16,
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 16,
            color: "white",
            background:
              "linear-gradient(90deg,#4F7CFF,#7B63FF)",
            boxShadow:
              "0 0 18px rgba(95,130,255,.45)",
          }}
        >
          🚀 Submit Feedback
        </button>
      </div>

      {/* Footer */}

      <div
        style={{
          marginTop: 18,
          display: "flex",
          justifyContent: "space-between",
          background: "rgba(255,255,255,.05)",
          borderRadius: 16,
          padding: 16,
        }}
      >
        <div>
          <div
            style={{
              color: "#9FB3E8",
              fontSize: 12,
            }}
          >
            Satisfaction Score
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            4.9 / 5
          </div>
        </div>

        <div
          style={{
            textAlign: "right",
          }}
        >
          <div
            style={{
              color: "#9FB3E8",
              fontSize: 12,
            }}
          >
            Feedback Received
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            1,284
          </div>
        </div>
      </div>
    </div>
  );
}