import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { PaperOverlay } from "./PaperOverlay";

export interface ShiftScriptDocProps {
  /** Frame when muted-gray highlighter sweeps Line 1 & 3 and dims them to opacity 0.25. Default: 25 */
  frameDimStartFrame?: number;
  /** Frame when crisp crimson highlighter sweeps `THIS IS NOT A DRILL`. Default: 68 */
  redHighlightStartFrame?: number;
  /** Document width in px. Default: 720 */
  width?: number;
}

/**
 * DOC_01: Physical typewritten internal drill phone script showing contradictory exercise framing.
 */
export const ShiftScriptDoc: React.FC<ShiftScriptDocProps> = ({
  frameDimStartFrame = 25,
  redHighlightStartFrame = 68,
  width = 720,
}) => {
  const frame = useCurrentFrame();

  // Muted-gray highlight sweeps Lines 1 & 3, then both lines dim to 0.25
  const graySweep = interpolate(
    frame,
    [frameDimStartFrame, frameDimStartFrame + 20],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const frameLinesOpacity = interpolate(
    frame,
    [frameDimStartFrame + 16, frameDimStartFrame + 34],
    [1, 0.25],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Crimson highlight sweeps "THIS IS NOT A DRILL"
  const redSweep = interpolate(
    frame,
    [redHighlightStartFrame, redHighlightStartFrame + 24],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const redEmphasisScale = interpolate(
    frame,
    [redHighlightStartFrame, redHighlightStartFrame + 20],
    [1, 1.04],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        width,
        backgroundColor: "#F4EFE6",
        color: "#1C1917",
        padding: "36px 40px 38px",
        position: "relative",
        boxShadow: "0 20px 44px rgba(0, 0, 0, 0.55)",
        border: "1px solid #D6CFC2",
        fontFamily: "'Courier New', Courier, monospace",
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      {/* Metallic Paperclip Accent */}
      <svg
        width={34}
        height={72}
        viewBox="0 0 34 72"
        style={{
          position: "absolute",
          top: -22,
          right: 44,
          zIndex: 20,
          pointerEvents: "none",
          filter: "drop-shadow(1px 3px 3px rgba(0,0,0,0.4))",
        }}
      >
        <path
          d="M 10 24 L 10 54 C 10 62 24 62 24 54 L 24 14 C 24 4 7 4 7 14 L 7 46"
          fill="none"
          stroke="#94A3B8"
          strokeWidth={3.4}
          strokeLinecap="round"
        />
        <path
          d="M 10 24 L 10 54 C 10 62 24 62 24 54 L 24 14 C 24 4 7 4 7 14 L 7 46"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={1.1}
          strokeLinecap="round"
        />
      </svg>

      {/* Top Classification & Timestamp Header */}
      <div
        style={{
          borderBottom: "2px solid #292524",
          paddingBottom: 12,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#57534E",
            marginBottom: 6,
          }}
        >
          08:05 HRS / JAN 13, 2018 // SHIFT-CHANGE PROTOCOL
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#0F172A",
            letterSpacing: "0.02em",
          }}
        >
          HI-EMA STATE WARNING POINT — INTERNAL DRILL PHONE SCRIPT
        </div>
      </div>

      {/* Typewritten Script Block */}
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.36)",
          borderLeft: "3px solid #A8A29E",
          padding: "20px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          fontSize: 20,
          lineHeight: 1.5,
        }}
      >
        {/* Line 1: EXERCISE framing */}
        <div
          style={{
            opacity: frameLinesOpacity,
            position: "relative",
            alignSelf: "flex-start",
            padding: "2px 6px",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 0,
              top: 2,
              bottom: 2,
              width: `${graySweep}%`,
              backgroundColor: "rgba(148, 163, 184, 0.35)",
              zIndex: 0,
            }}
          />
          <span style={{ position: "relative", zIndex: 1, fontWeight: 700 }}>
            &ldquo;EXERCISE, EXERCISE, EXERCISE.&rdquo;
          </span>
        </div>

        {/* Line 2: Contradictory Live-Warning Phrase */}
        <div style={{ lineHeight: 1.65 }}>
          <span>&ldquo;...Ballistic missile threat inbound to Hawaii. </span>
          <span
            style={{
              position: "relative",
              display: "inline-block",
              padding: "2px 8px",
              transform: `scale(${redEmphasisScale})`,
              transformOrigin: "left center",
              fontWeight: 800,
              color: redSweep > 15 ? "#881337" : "#1C1917",
            }}
          >
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 2,
                bottom: 2,
                width: `${redSweep}%`,
                backgroundColor: "rgba(225, 29, 72, 0.24)",
                borderBottom: "2.5px solid #E11D48",
                zIndex: 0,
              }}
            />
            <span style={{ position: "relative", zIndex: 1 }}>
              THIS IS NOT A DRILL.
            </span>
          </span>
          <span>&rdquo;</span>
        </div>

        {/* Line 3: EXERCISE framing */}
        <div
          style={{
            opacity: frameLinesOpacity,
            position: "relative",
            alignSelf: "flex-start",
            padding: "2px 6px",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 0,
              top: 2,
              bottom: 2,
              width: `${graySweep}%`,
              backgroundColor: "rgba(148, 163, 184, 0.35)",
              zIndex: 0,
            }}
          />
          <span style={{ position: "relative", zIndex: 1, fontWeight: 700 }}>
            &ldquo;EXERCISE, EXERCISE, EXERCISE.&rdquo;
          </span>
        </div>
      </div>

      {/* Footer Reference */}
      <div
        style={{
          marginTop: 20,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          color: "#57534E",
          letterSpacing: "0.08em",
        }}
      >
        <span>DOC_01 // VERBATIM AUDIO TRANSCRIPT</span>
        <span>UNANNOUNCED DRILL CALL</span>
      </div>

      <PaperOverlay opacity={0.4} />
    </div>
  );
};
