"use client";

export default function MemoryInspectorScreen() {
  const memories = [
    {
      title: "User Introduction",
      type: "Conversation",
      confidence: "98%",
      tag: "Identity",
    },
    {
      title: "Hackathon Discussion",
      type: "Project",
      confidence: "95%",
      tag: "Cognee",
    },
    {
      title: "Memory Recovery",
      type: "Knowledge",
      confidence: "93%",
      tag: "Recovery",
    },
    {
      title: "Timeline Event",
      type: "Context",
      confidence: "91%",
      tag: "Timeline",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        color: "white",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>🔍 Memory Inspector</h2>

          <p
            style={{
              marginTop: 6,
              color: "#9FB3E8",
              fontSize: 13,
            }}
          >
            Inspect memories stored inside Doug's long-term memory.
          </p>
        </div>

        <input
          placeholder="Search memory..."
          style={{
            width: 180,
            padding: 10,
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,.1)",
            background: "rgba(255,255,255,.05)",
            color: "white",
            outline: "none",
          }}
        />
      </div>

      {/* Memory Cards */}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {memories.map((memory, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,.05)",
              borderRadius: 18,
              padding: 18,
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontSize: 18,
                }}
              >
                {memory.title}
              </h3>

              <span
                style={{
                  color: "#6EA8FF",
                  fontWeight: 700,
                }}
              >
                {memory.confidence}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  background: "#4F7CFF",
                  padding: "6px 12px",
                  borderRadius: 20,
                  fontSize: 12,
                }}
              >
                {memory.type}
              </span>

              <span
                style={{
                  background: "#8D5CFF",
                  padding: "6px 12px",
                  borderRadius: 20,
                  fontSize: 12,
                }}
              >
                {memory.tag}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}

      <div
        style={{
          marginTop: 18,
          display: "flex",
          justifyContent: "space-between",
          background: "rgba(255,255,255,.05)",
          padding: 14,
          borderRadius: 16,
        }}
      >
        <span>Total Memories</span>

        <span
          style={{
            color: "#6EA8FF",
            fontWeight: 700,
          }}
        >
          {memories.length}
        </span>
      </div>
    </div>
  );
}