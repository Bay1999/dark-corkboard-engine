import React from "react";
import {
  CorkboardWorld,
  Stickman,
  type StickmanExpression,
  type StickmanPose,
} from "../components/core";

const POSES: Array<{ pose: StickmanPose; label: string }> = [
  { pose: "idle", label: "IDLE" },
  { pose: "explaining", label: "EXPLAINING" },
  { pose: "pointing_right", label: "POINTING RIGHT" },
  { pose: "pointing_left", label: "POINTING LEFT" },
  { pose: "thinking", label: "THINKING" },
  { pose: "shocked", label: "SHOCKED" },
  { pose: "pulling_string", label: "PULLING STRING" },
];

const EXPRESSIONS: Array<{ expression: StickmanExpression; label: string }> = [
  { expression: "neutral", label: "NEUTRAL" },
  { expression: "curious", label: "CURIOUS" },
  { expression: "skeptical", label: "SKEPTICAL" },
  { expression: "alarmed", label: "ALARMED" },
  { expression: "knowing", label: "KNOWING" },
];

const LabelTag: React.FC<{ x: number; y: number; text: string }> = ({
  x,
  y,
  text,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translateX(-50%)",
      padding: "5px 12px",
      backgroundColor: "#F4EFE6",
      color: "#0F172A",
      fontFamily: "monospace",
      fontSize: 14,
      fontWeight: 800,
      letterSpacing: "0.08em",
      borderRadius: 3,
      boxShadow: "0 6px 14px rgba(0,0,0,0.55)",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

export const StickmanTest: React.FC = () => {
  return (
    <CorkboardWorld cameraX={1920} cameraY={1080} zoom={1}>
      {/* Row 1: All 7 Poses */}
      <div
        style={{
          position: "absolute",
          left: 1050,
          top: 600,
          color: "#F4EFE6",
          fontFamily: "monospace",
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "0.14em",
          opacity: 0.85,
        }}
      >
        POSES (7 PRESETS) — STICKER OUTLINE ENABLED
      </div>

      {POSES.map((item, idx) => {
        const px = 1150 + idx * 255;
        const py = 1040;
        return (
          <React.Fragment key={item.pose}>
            <Stickman
              x={px}
              y={py}
              scale={0.88}
              pose={item.pose}
              expression="curious"
              appearFrame={idx * 4}
              stickerOutline
            />
            <LabelTag x={px} y={py + 22} text={item.label} />
          </React.Fragment>
        );
      })}

      {/* Row 2: All 5 Expressions */}
      <div
        style={{
          position: "absolute",
          left: 1050,
          top: 1150,
          color: "#F4EFE6",
          fontFamily: "monospace",
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "0.14em",
          opacity: 0.85,
        }}
      >
        EXPRESSIONS (5 PRESETS) + PERIODIC BLINKING
      </div>

      {EXPRESSIONS.map((item, idx) => {
        const px = 1320 + idx * 300;
        const py = 1520;
        return (
          <React.Fragment key={item.expression}>
            <Stickman
              x={px}
              y={py}
              scale={0.95}
              pose="idle"
              expression={item.expression}
              appearFrame={10 + idx * 4}
              stickerOutline
            />
            <LabelTag x={px} y={py + 22} text={item.label} />
          </React.Fragment>
        );
      })}
    </CorkboardWorld>
  );
};
