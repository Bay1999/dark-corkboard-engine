import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface GenericConfirmPopupProps {
  /** Frame when the dialog pops in. Default: 5 */
  appearFrame?: number;
  /** Frame when rapid ghost-echo clicks begin on [ Yes ]. Default: 32 */
  ghostClicksStartFrame?: number;
  /** Frame when the final live [ Yes ] click executes. Default: 105 */
  finalClickFrame?: number;
  /** Show `ROUTINE DRILLS: 100+ CLICKS` counter badge. Default: true */
  showDrillCounter?: boolean;
  /** Show `08:07 AM — LIVE SENT` tag after finalClickFrame. Default: true */
  showSentStamp?: boolean;
  /** Optional opacity (0..1) for an amber highlight ring around the [ Yes ] and [ No ] button row. Default: 0 */
  highlightButtonsOpacity?: number;
  /** Component width in px. Default: 560 */
  width?: number;
}

const GHOST_OFFSETS = [0, 14, 28, 42];

/**
 * UI_02: Generic OS/browser confirmation modal showing zero warning cues and reflexive muscle-memory clicks.
 */
export const GenericConfirmPopup: React.FC<GenericConfirmPopupProps> = ({
  appearFrame = 5,
  ghostClicksStartFrame = 32,
  finalClickFrame = 105,
  showDrillCounter = true,
  showSentStamp = true,
  highlightButtonsOpacity = 0,
  width = 560,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const popProgress = spring({
    frame: Math.max(0, frame - appearFrame),
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.75 },
  });

  if (frame < appearFrame) {
    return null;
  }

  const drillCount = Math.min(
    100,
    Math.floor(
      interpolate(
        frame,
        [ghostClicksStartFrame, ghostClicksStartFrame + 56],
        [1, 100],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    )
  );

  const finalClickElapsed = frame - finalClickFrame;
  const isFinalPressed = finalClickElapsed >= 0 && finalClickElapsed < 6;
  const isSent = finalClickElapsed >= 0;

  const sentStampScale = isSent
    ? spring({
        frame: finalClickElapsed,
        fps,
        config: { damping: 11, stiffness: 280, mass: 0.65 },
      })
    : 0;

  const finalRippleProgress = interpolate(finalClickElapsed, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <div
      style={{
        width,
        position: "relative",
        transform: `scale(${interpolate(popProgress, [0, 1], [0.84, 1])})`,
        opacity: interpolate(popProgress, [0, 0.35], [0, 1], {
          extrapolateRight: "clamp",
        }),
        fontFamily: "Tahoma, Arial, sans-serif",
        userSelect: "none",
      }}
    >
      {/* Optional Muscle-Memory Drill Counter Badge */}
      {showDrillCounter && frame >= ghostClicksStartFrame && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: "#0F172A",
            border: "1.5px solid #F59E0B",
            color: "#FEF3C7",
            padding: "5px 12px",
            marginBottom: 10,
            fontFamily: "monospace",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.06em",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.4)",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#F59E0B",
              display: "inline-block",
            }}
          />
          <span>
            ROUTINE DRILLS:{" "}
            {drillCount >= 100 ? "100+ CLICKS" : `${drillCount} CLICKS`}
          </span>
        </div>
      )}

      {/* Classic Gray Beveled OS Confirmation Dialog */}
      <div
        style={{
          backgroundColor: "#E5E7EB",
          borderTop: "3px solid #FFFFFF",
          borderLeft: "3px solid #FFFFFF",
          borderRight: "3px solid #4B5563",
          borderBottom: "3px solid #4B5563",
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.55)",
          padding: 4,
        }}
      >
        {/* Title Bar */}
        <div
          style={{
            background: "linear-gradient(90deg, #1E3A8A 0%, #3B82F6 100%)",
            color: "#FFFFFF",
            padding: "7px 12px",
            fontSize: 15,
            fontWeight: 700,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>Confirm Alert Transmission</span>
          <span
            style={{
              backgroundColor: "#E5E7EB",
              color: "#111827",
              borderTop: "1.5px solid #FFFFFF",
              borderLeft: "1.5px solid #FFFFFF",
              borderRight: "1.5px solid #374151",
              borderBottom: "1.5px solid #374151",
              fontSize: 12,
              lineHeight: "14px",
              padding: "1px 6px",
              fontWeight: 700,
            }}
          >
            ×
          </span>
        </div>

        {/* Body — deliberately plain, zero warning icon */}
        <div
          style={{
            padding: "30px 28px 26px",
            textAlign: "center",
            color: "#111827",
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 500,
              lineHeight: 1.4,
              marginBottom: 28,
            }}
          >
            &ldquo;Are you sure you want to send this Alert?&rdquo;
          </div>

          {/* Two Plain Beveled Buttons */}
          <div
            style={{
              display: "inline-flex",
              justifyContent: "center",
              gap: 28,
              position: "relative",
              padding: "6px 8px",
            }}
          >
            {highlightButtonsOpacity > 0 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  border: "2.5px solid #F59E0B",
                  backgroundColor: "rgba(245, 158, 11, 0.14)",
                  borderRadius: 6,
                  opacity: highlightButtonsOpacity,
                  pointerEvents: "none",
                }}
              />
            )}
            {/* [ Yes ] Button + Ghost Echoes */}
            <div style={{ position: "relative" }}>
              {/* Ghost-echo clicks */}
              {GHOST_OFFSETS.map((offset) => {
                const elapsed = frame - (ghostClicksStartFrame + offset);
                if (elapsed < 0 || elapsed > 18) {
                  return null;
                }
                const echoScale = interpolate(elapsed, [0, 18], [1, 1.32], {
                  extrapolateRight: "clamp",
                });
                const echoOpacity = interpolate(elapsed, [0, 18], [0.55, 0], {
                  extrapolateRight: "clamp",
                });
                return (
                  <div
                    key={offset}
                    style={{
                      position: "absolute",
                      inset: 0,
                      border: "2px solid #F59E0B",
                      backgroundColor: "rgba(245, 158, 11, 0.2)",
                      transform: `scale(${echoScale})`,
                      opacity: echoOpacity,
                      pointerEvents: "none",
                    }}
                  />
                );
              })}

              {/* Main [ Yes ] Button */}
              <div
                style={{
                  minWidth: 132,
                  padding: "10px 24px",
                  backgroundColor: isFinalPressed ? "#D1D5DB" : "#E5E7EB",
                  borderTop: isFinalPressed
                    ? "2px solid #4B5563"
                    : "2px solid #FFFFFF",
                  borderLeft: isFinalPressed
                    ? "2px solid #4B5563"
                    : "2px solid #FFFFFF",
                  borderRight: isFinalPressed
                    ? "2px solid #FFFFFF"
                    : "2px solid #4B5563",
                  borderBottom: isFinalPressed
                    ? "2px solid #FFFFFF"
                    : "2px solid #4B5563",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#000000",
                  boxShadow: isSent
                    ? "0 0 0 2px #E11D48"
                    : "inset 0 0 0 1px rgba(0,0,0,0.08)",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    border: "1px dotted #374151",
                    padding: "2px 10px",
                    display: "inline-block",
                  }}
                >
                  [ Yes ]
                </span>
              </div>

              {/* Final click crimson ripple */}
              {isSent && finalClickElapsed <= 22 && (
                <svg
                  width={120}
                  height={120}
                  viewBox="0 0 120 120"
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "none",
                    zIndex: 15,
                  }}
                >
                  <circle
                    cx={60}
                    cy={60}
                    r={interpolate(finalRippleProgress, [0, 1], [10, 52])}
                    fill="none"
                    stroke="#E11D48"
                    strokeWidth={3}
                    opacity={interpolate(finalRippleProgress, [0, 1], [0.95, 0])}
                  />
                </svg>
              )}
            </div>

            {/* [ No ] Button */}
            <div
              style={{
                minWidth: 132,
                padding: "10px 24px",
                backgroundColor: "#E5E7EB",
                borderTop: "2px solid #FFFFFF",
                borderLeft: "2px solid #FFFFFF",
                borderRight: "2px solid #4B5563",
                borderBottom: "2px solid #4B5563",
                fontSize: 17,
                fontWeight: 500,
                color: "#000000",
              }}
            >
              [ No ]
            </div>
          </div>
        </div>
      </div>

      {/* Final Live Sent Tag */}
      {showSentStamp && isSent && (
        <div
          style={{
            position: "absolute",
            right: -14,
            bottom: -18,
            backgroundColor: "#E11D48",
            color: "#FFFFFF",
            border: "2px solid #FFF1F2",
            padding: "6px 14px",
            fontFamily: "monospace",
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.08em",
            boxShadow: "0 10px 24px rgba(225, 29, 72, 0.45)",
            transform: `scale(${sentStampScale}) rotate(-3deg)`,
          }}
        >
          08:07 AM — LIVE SENT
        </div>
      )}
    </div>
  );
};
