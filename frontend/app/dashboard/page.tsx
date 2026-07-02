"use client";

import { useState } from "react";

import Doug from "../../components/Doug";
import DialogueBox from "../../components/DialogueBox";
import FeaturePanel from "../../components/FeaturePanel";

export default function DashboardPage() {

  const [selectedFeature, setSelectedFeature] = useState("");

  const workspaceOpen = selectedFeature !== "";

  return (
    <main
      style={{
        width: "100%",
        height: "100vh",
        background:
          "radial-gradient(circle at center,#0d1d45 0%,#07101d 45%,#050816 100%)",
        overflow: "hidden",
        position: "relative",
      }}
    >

      {/* Chat Button */}

      <button
        style={{
          position: "absolute",
          right: "40px",
          top: "35px",
          width: "82px",
          height: "82px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,.15)",
          background:
            "linear-gradient(145deg,#4f7cff,#7859ff)",
          color: "white",
          fontSize: "34px",
          cursor: "pointer",
          boxShadow: "0 0 35px rgba(95,90,255,.45)",
          zIndex: 50,
        }}
      >
        💬
      </button>

      {/* MAIN */}

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          paddingLeft: "60px",
          paddingRight: "60px",
        }}
      >

        {/* LEFT */}

        <FeaturePanel
          selectedFeature={selectedFeature}
          setSelectedFeature={setSelectedFeature}
        />

        {/* CENTER */}

        <div
          style={{
            transition: ".8s",

            transform: workspaceOpen
              ? "translate(270px,220px) scale(.62)"
              : "translate(0px,0px) scale(1)",

            zIndex: 10,
          }}
        >
          <Doug />
        </div>

        {/* RIGHT */}

        {!workspaceOpen && <DialogueBox />}

      </div>

    </main>
  );
}