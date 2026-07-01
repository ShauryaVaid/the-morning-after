"use client";

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050b1a] via-[#070f24] to-[#03050d]" />

      {/* Glow blobs */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[140px]" />
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-cyan-400/10 rounded-full blur-[160px]" />

      {/* Noise overlay (subtle texture) */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('/noise.png')]" />
    </div>
  );
}