import React from "react";
import { ChevronDown } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface ViralDropdownMythProps {
  /** Frame when the diagonal crimson rubber stamp slams onto the card. If undefined or < 0, renders pre-stamp state. Default: 62 */
  stampTriggerFrame?: number;
  /** Component width in px. Default: 640 */
  width?: number;
}

const DROPDOWN_ITEMS = [
  { label: "Tsunami warning", selected: false },
  { label: "Test missile alert", selected: false },
  { label: "Missile alert", selected: true },
  { label: "Amber alert", selected: false },
  { label: "High surf advisory", selected: false },
];

/**
 * UI_06: Press briefing illustration of a simple dropdown menu with animated POST-INCIDENT RECREATION stamp slam.
 */
export const ViralDropdownMyth: React.FC<ViralDropdownMythProps> = ({
  stampTriggerFrame = 62,
  width = 640,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hasStamp =
    stampTriggerFrame !== undefined &&
    stampTriggerFrame >= 0 &&
    frame >= stampTriggerFrame;

  const stampElapsed = hasStamp ? frame - stampTriggerFrame : -1;

  const stampSpring = hasStamp
    ? spring({
        frame: stampElapsed,
        fps,
        config: { damping: 10, stiffness: 320, mass: 0.65 },
      })
    : 0;

  const stampScale = hasStamp
    ? interpolate(stampSpring, [0, 1], [2.35, 1])
    : 1;
  const stampOpacity = hasStamp
    ? interpolate(stampSpring, [0, 0.25], [0, 0.94], {
        extrapolateRight: "clamp",
      })
    : 0;

  // Deterministic 8-frame impact micro-shake on stamp slam
  let shakeX = 0;
  let shakeY = 0;
  if (hasStamp && stampElapsed >= 0 && stampElapsed < 8) {
    const decay = 1 - stampElapsed / 8;
    shakeX = Math.sin(stampElapsed * 3.1) * decay * 9;
    shakeY = Math.cos(stampElapsed * 2.7) * decay * 5;
  }

  return (
    <div
      style={{
        width,
        backgroundColor: "#FFFFFF",
        border: "2px solid #CBD5E1",
        borderRadius: 8,
        boxShadow: "0 22px 48px rgba(0, 0, 0, 0.55)",
        color: "#0F172A",
        fontFamily: "Inter, Arial, sans-serif",
        position: "relative",
        overflow: "visible",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      {/* Top Investigative Clarification Strip */}
      <div
        style={{
          backgroundColor: "#1E293B",
          color: "#F8FAFC",
          padding: "9px 16px",
          fontFamily: "monospace",
          fontSize: 12.5,
          fontWeight: 700,
          letterSpacing: "0.08em",
          borderTopLeftRadius: 6,
          borderTopRightRadius: 6,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>PRESS BRIEFING ILLUSTRATION (VIRAL IMAGE)</span>
        <span style={{ color: "#94A3B8" }}>MEDIA HANDOUT</span>
      </div>

      {/* High-Contrast White Mock Dropdown Graphic */}
      <div style={{ padding: "28px 36px 34px" }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#475569",
            marginBottom: 8,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
          }}
        >
          Alert Selection Menu
        </div>

        {/* Closed/Active Select Box */}
        <div
          style={{
            border: "2px solid #94A3B8",
            borderRadius: 6,
            padding: "11px 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#F8FAFC",
            fontSize: 18,
            fontWeight: 600,
            color: "#0F172A",
          }}
        >
          <span>Missile alert</span>
          <ChevronDown size={20} color="#475569" />
        </div>

        {/* Open Dropdown List */}
        <div
          style={{
            marginTop: 4,
            border: "1.5px solid #94A3B8",
            borderRadius: 6,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 12px 24px rgba(15, 23, 42, 0.14)",
            overflow: "hidden",
          }}
        >
          {DROPDOWN_ITEMS.map((item) => (
            <div
              key={item.label}
              style={{
                padding: "12px 18px",
                fontSize: 19,
                fontWeight: item.selected ? 700 : 500,
                backgroundColor: item.selected ? "#2563EB" : "#FFFFFF",
                color: item.selected ? "#FFFFFF" : "#1E293B",
                borderBottom: "1px solid #E2E8F0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{item.label}</span>
              {item.selected && (
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: "monospace",
                    backgroundColor: "rgba(255,255,255,0.22)",
                    padding: "2px 8px",
                    borderRadius: 4,
                    letterSpacing: "0.06em",
                  }}
                >
                  SELECTED
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Diagonal Crimson Rubber Stamp Slam */}
      {hasStamp && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 25,
          }}
        >
          <div
            style={{
              border: "5px solid #E11D48",
              backgroundColor: "rgba(255, 241, 242, 0.9)",
              color: "#BE123C",
              padding: "12px 22px",
              borderRadius: 6,
              fontFamily: "monospace",
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.08em",
              textAlign: "center",
              lineHeight: 1.2,
              boxShadow: "0 8px 28px rgba(225, 29, 72, 0.32)",
              transform: `rotate(-12deg) scale(${stampScale})`,
              opacity: stampOpacity,
              maxWidth: "90%",
            }}
          >
            POST-INCIDENT RECREATION — NOT ACTUAL SCREEN
          </div>
        </div>
      )}
    </div>
  );
};
