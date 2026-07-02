"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 20px",
        background: "rgba(15, 23, 42, 0.95)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ color: "white", fontWeight: "bold" }}>
        🍹 Doug AI
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <Link href="/">
          <button style={btn}>Chat</button>
        </Link>

        <Link href="/dashboard">
          <button style={btn}>Dashboard</button>
        </Link>
      </div>
    </div>
  );
}

const btn = {
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  background: "#1f2937",
  color: "white",
};