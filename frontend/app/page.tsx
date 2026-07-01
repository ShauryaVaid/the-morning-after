"use client";

import { useState } from "react";

import styles from "./Landing.module.css";

import Doug from "../components/Doug";
import DialogueBox from "../components/DialogueBox";
import FeaturePanel from "../components/FeaturePanel";
import Workspace from "../components/Workspace";
import Background from "../components/Background";

export default function Home() {

  // controls Doug movement
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  // stores selected feature
  const [selectedFeature, setSelectedFeature] =
    useState("chat");

  // called whenever a feature is clicked
  const openWorkspace = (feature: string) => {
    setSelectedFeature(feature);
    setWorkspaceOpen(true);
  };

  // optional (we'll use later)
  const closeWorkspace = () => {
    setWorkspaceOpen(false);
  };

  return (
    <main className={styles.page}>

      <Background />

      {/* CHAT BUTTON */}

      <button
        className={styles.chatButton}
        onClick={() => openWorkspace("chat")}
      >
        💬
      </button>
            {/* MAIN LAYOUT */}

      <div className={styles.hero}>

        {/* LEFT FEATURE PANEL */}

        <div className={styles.leftSection}>
          <FeaturePanel
            selectedFeature={selectedFeature}
            setSelectedFeature={openWorkspace}
          />
        </div>

        {/* CENTER WORKSPACE */}

        <div
          style={{
            position: "absolute",

            left: workspaceOpen ? "52%" : "150%",

            top: "50%",

            transform: "translate(-50%,-50%)",

            opacity: workspaceOpen ? 1 : 0,

            transition:
              "all .85s cubic-bezier(.22,1,.36,1)",

            zIndex: 15,
          }}
        >
          <Workspace
            selectedFeature={selectedFeature}
          />
        </div>

        {/* DOUG */}

        <div
          style={{
            position: "absolute",

            left: workspaceOpen ? "auto" : "50%",

            right: workspaceOpen ? "55px" : "auto",

            top: workspaceOpen ? "auto" : "50%",

            bottom: workspaceOpen ? "35px" : "auto",

            transform: workspaceOpen
              ? "scale(.56)"
              : "translate(-50%,-50%) scale(1)",

            transition:
              "all .9s cubic-bezier(.22,1,.36,1)",

            zIndex: 30,
          }}
        >
          <Doug />
        </div>

        {/* DIALOGUE */}

        {!workspaceOpen && (
          <div className={styles.rightSection}>
            <DialogueBox />
          </div>
        )}

      </div>

    </main>
  );
}