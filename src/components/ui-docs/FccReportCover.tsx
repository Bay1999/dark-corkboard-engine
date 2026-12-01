import React from "react";
import { evolvePath } from "@remotion/paths";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PaperOverlay } from "./PaperOverlay";

export interface FccReportCoverProps {
  /** Display either the formal cover page or the 5 sequential audit findings. Default: 'findings' */
  view?: "cover" | "findings";
  /** Frame triggers for each of the 5 findings when view === 'findings'. Default: [18, 38, 58, 78, 98] */
  findingFrames?: number[];
  /** Document width in px. Default: 680 */
  width?: number;
}

const FINDINGS = [
  "1. Uncoordinated Shift-Change Drill",
  "2. Contradictory Phone Script",
  "3. Identical Plain-Text Links",
  "4. No Two-Person Verification",
  "5. Missing Retraction Mechanism",
];

/**
 * DOC_02: Official FCC April 2018 Investigation Report on textured ivory paper with crimson findings underlines.
 */
export const FccReportCover: React.FC<FccReportCoverProps> = ({
  view = "findings",
  findingFrames = [18, 38, 58, 78, 98],
  width = 680,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const underlinePath = "M 0 3 L 490 3";

  return (
    <div
      style={{
        width,
        backgroundColor: "#F4EFE6",
        color: "#0F172A",
        padding: 14,
        position: "relative",
        boxShadow: "0 24px 52px rgba(0, 0, 0, 0.6)",
        fontFamily: "Georgia, 'Times New Roman', serif",
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      {/* Official Double Slate-Blue Federal Border */}
      <div
        style={{
          border: "3px solid #1E3A5F",
          padding: 5,
        }}
      >
        <div
          style={{
            border: "1px solid #1E3A5F",
            padding: view === "cover" ? "34px 36px 36px" : "24px 30px 26px",
          }}
        >
          {/* Minimalist Geometric Federal Seal + Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              borderBottom: "2px solid #1E3A5F",
              paddingBottom: 16,
              marginBottom: view === "cover" ? 28 : 18,
            }}
          >
            {/* Geometric Federal Seal SVG */}
            <svg width={68} height={68} viewBox="0 0 68 68" style={{ flexShrink: 0 }}>
              <circle
                cx={34}
                cy={34}
                r={31}
                fill="none"
                stroke="#1E3A5F"
                strokeWidth={2.2}
              />
              <circle
                cx={34}
                cy={34}
                r={25}
                fill="none"
                stroke="#1E3A5F"
                strokeWidth={1}
                strokeDasharray="2 2"
              />
              {/* Geometric shield */}
              <path
                d="M 22 21 L 46 21 L 46 35 C 46 43 34 50 34 50 C 34 50 22 43 22 35 Z"
                fill="rgba(30, 58, 95, 0.12)"
                stroke="#1E3A5F"
                strokeWidth={1.8}
              />
              {/* Signal / broadcast chevrons inside shield */}
              <path
                d="M 27 30 L 34 25 L 41 30 M 29 36 L 34 32 L 39 36"
                fill="none"
                stroke="#1E3A5F"
                strokeWidth={1.8}
                strokeLinecap="round"
              />
            </svg>

            <div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#1E3A5F",
                  marginBottom: 4,
                }}
              >
                FEDERAL COMMUNICATIONS COMMISSION (FCC)
              </div>
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 11.5,
                  color: "#475569",
                  letterSpacing: "0.06em",
                }}
              >
                PUBLIC SAFETY AND HOMELAND SECURITY BUREAU // PS DOCKET 18-17
              </div>
            </div>
          </div>

          {/* Official Report Title */}
          <div style={{ marginBottom: view === "cover" ? 32 : 20 }}>
            <div
              style={{
                fontSize: view === "cover" ? 26 : 20,
                fontWeight: 700,
                lineHeight: 1.28,
                color: "#0F172A",
                letterSpacing: "0.01em",
              }}
            >
              REPORT ON THE JANUARY 13, 2018 HAWAII FALSE EMERGENCY ALERT
            </div>
            <div
              style={{
                marginTop: 10,
                display: "inline-block",
                backgroundColor: "#1E3A5F",
                color: "#F8FAFC",
                padding: "4px 12px",
                fontFamily: "monospace",
                fontSize: 12.5,
                fontWeight: 700,
                letterSpacing: "0.12em",
              }}
            >
              APRIL 2018
            </div>
          </div>

          {view === "cover" ? (
            <div
              style={{
                borderTop: "1px solid #94A3B8",
                paddingTop: 18,
                fontFamily: "monospace",
                fontSize: 12.5,
                lineHeight: 1.65,
                color: "#334155",
              }}
            >
              <div>INVESTIGATION SCOPE: HI-EMA STATE WARNING POINT</div>
              <div>SUBJECT: HUMAN-SYSTEM FACTORS &amp; PROTOCOL BREAKDOWN</div>
              <div>STATUS: OFFICIAL PUBLIC AUDIT RELEASE</div>
            </div>
          ) : (
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.42)",
                border: "1px solid #CBD5E1",
                padding: "16px 20px 18px",
              }}
            >
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: "#1E3A5F",
                  marginBottom: 14,
                }}
              >
                ROOT-CAUSE AUDIT FINDINGS (FIVE-POINT FAILURE CHAIN):
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {FINDINGS.map((item, idx) => {
                  const trigger = findingFrames[idx] ?? idx * 18;
                  const reveal = spring({
                    frame: Math.max(0, frame - trigger),
                    fps,
                    config: { damping: 16, stiffness: 200, mass: 0.7 },
                  });

                  const isVisible = frame >= trigger;
                  const underlineProgress = interpolate(
                    frame,
                    [trigger + 4, trigger + 22],
                    [0, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.out(Easing.cubic),
                    }
                  );
                  const evolved = evolvePath(underlineProgress, underlinePath);

                  return (
                    <div
                      key={item}
                      style={{
                        opacity: isVisible ? reveal : 0.14,
                        transform: isVisible
                          ? `translateX(${interpolate(reveal, [0, 1], [-10, 0])}px)`
                          : "none",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "Inter, Arial, sans-serif",
                          fontSize: 17,
                          fontWeight: 700,
                          color: isVisible ? "#0F172A" : "#64748B",
                          marginBottom: 3,
                        }}
                      >
                        {item}
                      </div>
                      <svg width={490} height={6} viewBox="0 0 490 6">
                        <path
                          d={underlinePath}
                          fill="none"
                          stroke="#E11D48"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeDasharray={evolved.strokeDasharray}
                          strokeDashoffset={evolved.strokeDashoffset}
                        />
                      </svg>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <PaperOverlay opacity={0.42} />
    </div>
  );
};
