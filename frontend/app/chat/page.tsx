"use client";

import Image from "next/image";

export default function ChatPage() {
  return (
    <main
      style={{
        width: "100%",
        height: "100vh",
        background:
          "radial-gradient(circle at center,#0d1d45 0%,#07101d 45%,#050816 100%)",
        display: "flex",
        flexDirection: "column",
        color: "white",
      }}
    >
      {/* Header */}
      <header
        style={{
          height: "90px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          borderBottom: "1px solid rgba(255,255,255,.08)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <Image
            src="/doug.png"
            alt="Doug"
            width={55}
            height={55}
          />

          <div>
            <h2 style={{ margin: 0 }}>Doug AI</h2>

            <span
              style={{
                color: "#7dd3fc",
                fontSize: "14px",
              }}
            >
              Online
            </span>
          </div>
        </div>

        <button
          style={{
            padding: "10px 18px",
            borderRadius: "12px",
            background: "#4f7cff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Dashboard
        </button>
      </header>

      {/* Chat Area */}

      <section
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "40px",
          overflowY: "auto",
        }}
      >
        {/* Doug Message */}

        <div
          style={{
            maxWidth: "550px",
            background: "rgba(255,255,255,.08)",
            borderRadius: "20px",
            padding: "18px 22px",
            marginBottom: "18px",
            backdropFilter: "blur(18px)",
          }}
        >
          👋 Hi! I'm Doug.

          <br />
          <br />

          How may I help you today?
        </div>
      </section>

      {/* Input */}

      <footer
        style={{
          padding: "28px",
          borderTop: "1px solid rgba(255,255,255,.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "16px",
          }}
        >
          <input
            placeholder="Ask Doug anything..."
            style={{
              flex: 1,
              height: "60px",
              borderRadius: "18px",
              border: "none",
              outline: "none",
              paddingLeft: "22px",
              fontSize: "17px",
              background: "rgba(255,255,255,.08)",
              color: "white",
            }}
          />

          <button
            style={{
              width: "90px",
              borderRadius: "18px",
              border: "none",
              background: "#4f7cff",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </div>
      </footer>
    </main>
  );
}