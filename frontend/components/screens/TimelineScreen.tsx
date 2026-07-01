"use client";

export default function TimelineScreen() {
  const events = [
    {
      time: "09:10",
      title: "Conversation Started",
      desc: "Doug greeted the user and initialized memory session.",
      color: "#5C7CFF",
    },
    {
      time: "09:15",
      title: "Memory Stored",
      desc: "Important conversation was embedded into long-term memory.",
      color: "#47D7AC",
    },
    {
      time: "09:22",
      title: "Context Linked",
      desc: "Related memories were connected using semantic search.",
      color: "#A76CFF",
    },
    {
      time: "09:30",
      title: "Recovery Successful",
      desc: "Doug successfully recalled previous interaction.",
      color: "#FF9D5C",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 24,
        color: "white",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}

      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>🕒 Memory Timeline</h2>

        <p
          style={{
            marginTop: 6,
            color: "#9FB3E8",
            fontSize: 13,
          }}
        >
          Every important memory event Doug experienced.
        </p>
      </div>

      {/* Timeline */}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: 8,
        }}
      >
        {events.map((event, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              marginBottom: 28,
            }}
          >
            {/* Left */}

            <div
              style={{
                width: 80,
                color: "#7DA7FF",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              {event.time}
            </div>

            {/* Line */}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginRight: 18,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: event.color,
                  boxShadow: `0 0 15px ${event.color}`,
                }}
              />

              {index !== events.length - 1 && (
                <div
                  style={{
                    width: 2,
                    flex: 1,
                    background: "rgba(255,255,255,.15)",
                    marginTop: 4,
                  }}
                />
              )}
            </div>

            {/* Card */}

            <div
              style={{
                flex: 1,
                background: "rgba(255,255,255,.05)",
                borderRadius: 16,
                padding: 16,
                border: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 17,
                  marginBottom: 8,
                }}
              >
                {event.title}
              </div>

              <div
                style={{
                  color: "#B8C8EF",
                  lineHeight: "22px",
                  fontSize: 14,
                }}
              >
                {event.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}

      <div
        style={{
          marginTop: 10,
          background: "rgba(255,255,255,.05)",
          padding: 14,
          borderRadius: 16,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>Total Events</span>

        <span
          style={{
            color: "#73A8FF",
            fontWeight: 700,
          }}
        >
          {events.length}
        </span>
      </div>
    </div>
  );
}