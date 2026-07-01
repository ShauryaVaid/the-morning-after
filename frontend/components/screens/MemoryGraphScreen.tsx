"use client";

export default function MemoryGraphScreen() {
  const nodes = [
    { name: "User", top: "25%", left: "22%" },
    { name: "Context", top: "50%", left: "50%" },
    { name: "History", top: "25%", left: "78%" },
    { name: "Recovery", top: "75%", left: "75%" },
    { name: "Symptoms", top: "75%", left: "28%" },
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

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>🧠 Memory Graph</h2>
          <p
            style={{
              margin: "5px 0 0",
              color: "#9fb3e8",
              fontSize: 13,
            }}
          >
            Doug's long-term memory network
          </p>
        </div>

        <input
          placeholder="Search..."
          style={{
            width: 180,
            padding: "10px",
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,.1)",
            background: "rgba(255,255,255,.05)",
            color: "white",
            outline: "none",
          }}
        />
      </div>

      {/* Graph */}

      <div
        style={{
          flex: 1,
          position: "relative",
          borderRadius: 20,
          background:
            "radial-gradient(circle,#173a8a 0%,#0b1633 70%,#09101d 100%)",
          overflow: "hidden",
        }}
      >
        <svg
          width="100%"
          height="100%"
          style={{
            position: "absolute",
          }}
        >
          <line x1="22%" y1="25%" x2="50%" y2="50%" stroke="#6f8cff" />
          <line x1="50%" y1="50%" x2="78%" y2="25%" stroke="#6f8cff" />
          <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="#6f8cff" />
          <line x1="50%" y1="50%" x2="28%" y2="75%" stroke="#6f8cff" />
        </svg>

        {nodes.map((node) => (
          <div
            key={node.name}
            style={{
              position: "absolute",
              top: node.top,
              left: node.left,
              transform: "translate(-50%,-50%)",
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "#5c7cff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: 600,
              fontSize: 12,
              boxShadow: "0 0 18px #5c7cff",
            }}
          >
            {node.name}
          </div>
        ))}

        <div
          style={{
            position: "absolute",
            right: 18,
            bottom: 18,
            background: "rgba(255,255,255,.08)",
            padding: "10px 14px",
            borderRadius: 12,
            fontSize: 12,
          }}
        >
            ● Graph Synced
        </div>
      </div>

      {/* Stats */}

      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 18,
        }}
      >
        {[
          ["Memories", "184"],
          ["Connections", "521"],
          ["Recovered", "96%"],
        ].map((item) => (
          <div
            key={item[0]}
            style={{
              flex: 1,
              background: "rgba(255,255,255,.05)",
              padding: 14,
              borderRadius: 16,
            }}
          >
            <div
              style={{
                color: "#9fb3e8",
                fontSize: 13,
              }}
            >
              {item[0]}
            </div>

            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                marginTop: 4,
              }}
            >
              {item[1]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}