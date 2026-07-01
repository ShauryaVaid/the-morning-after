import Image from "next/image";

export default function Doug() {
  return (
    <div
      style={{
        position: "relative",
        width: "470px",
        height: "650px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Navy blue glow behind Doug */}
      <div
        style={{
          position: "absolute",
          width: "430px",
          height: "430px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(35,75,220,.55) 0%, rgba(10,20,60,.35) 55%, transparent 80%)",
          filter: "blur(30px)",
          zIndex: 0,
        }}
      />

      {/* Bottom platform glow */}
      <div
        style={{
          position: "absolute",
          bottom: "35px",
          width: "320px",
          height: "55px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,140,255,.8), rgba(0,140,255,.1), transparent)",
          filter: "blur(10px)",
          zIndex: 0,
        }}
      />

      {/* Doug */}
      <Image
        src="/doug.png"
        alt="Doug"
        width={430}
        height={610}
        priority
        style={{
          objectFit: "contain",
          position: "relative",
          zIndex: 2,
        }}
      />
    </div>
  );
}