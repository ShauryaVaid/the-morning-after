"use client";

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F7F7F9]">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-[#F7F7F9] to-[#F3F4F6] opacity-80" />

      {/* Glow blobs - pastel and soft */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-300/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-150px] right-[-150px] w-[600px] h-[600px] bg-orange-300/30 rounded-full blur-[140px]" />
      <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-blue-300/20 rounded-full blur-[160px]" />

      {/* Noise overlay for texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />
    </div>
  );
}