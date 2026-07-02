"use client";

export default function Background() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
      {/* Deep base */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 20% 0%, #1a0d3d 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, #0a1a3d 0%, transparent 50%), linear-gradient(180deg, #07060f 0%, #050410 100%)",
        }}
      />

      {/* Drifting auroras */}
      <div
        className="animate-aurora"
        style={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          width: "60vw",
          height: "60vw",
          background:
            "radial-gradient(circle, rgba(167,108,255,0.45) 0%, rgba(120,89,255,0.18) 35%, transparent 70%)",
          filter: "blur(80px)",
          animationDelay: "0s",
        }}
      />
      <div
        className="animate-aurora"
        style={{
          position: "absolute",
          bottom: "-20%",
          right: "-10%",
          width: "70vw",
          height: "70vw",
          background:
            "radial-gradient(circle, rgba(79,124,255,0.35) 0%, rgba(56,189,248,0.15) 35%, transparent 70%)",
          filter: "blur(90px)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="animate-aurora"
        style={{
          position: "absolute",
          top: "30%",
          left: "30%",
          width: "50vw",
          height: "50vw",
          background:
            "radial-gradient(circle, rgba(244,114,182,0.18) 0%, rgba(245,158,11,0.08) 35%, transparent 70%)",
          filter: "blur(100px)",
          animationDelay: "-12s",
        }}
      />

      {/* Subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(167,108,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(167,108,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }}
      />

      {/* Grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.04,
          pointerEvents: "none",
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='240' height='240' filter='url(%23n)'/></svg>\")",
          mixBlendMode: "overlay",
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}
