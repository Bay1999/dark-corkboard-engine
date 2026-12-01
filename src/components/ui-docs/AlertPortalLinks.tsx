import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface AlertPortalLinksProps {
  /** Frame when the cursor clicks `PACOM (CDW) - STATE ONLY`. Default: 95 */
  clickFrame?: number;
  /** Frame when the crimson comparison box wraps the two identical PACOM lines. Default: 48 */
  highlightPairFrame?: number;
  /** Frame when the vertical wall-scan highlight sweeps across the link table. Default: 14 */
  scanWallFrame?: number;
  /** Show deterministic cursor & click ripple. Default: true */
  showCursor?: boolean;
  /** Component width in px. Default: 820 */
  width?: number;
}

interface PortalRow {
  label: string;
  code: string;
  target?: "live" | "drill";
}

const PORTAL_ROWS: PortalRow[] = [
  { label: "High Surf Advisory", code: "HSA-HI" },
  { label: "Tsunami Warning - State Only", code: "TSW-HI" },
  { label: "Flash Flood Warning - Kauai", code: "FFW-KA" },
  { label: "Amber Alert - Oahu", code: "CAE-OA" },
  { label: "DRILL - PACOM (CDW) - STATE ONLY", code: "DRL-01", target: "drill" },
  { label: "PACOM (CDW) - STATE ONLY", code: "CDW-01", target: "live" },
  { label: "Civil Danger Warning - Neighbor Islands", code: "CDW-NI" },
  { label: "Test Message - Internal", code: "TST-00" },
  { label: "Tsunami Advisory - Maui County", code: "TSA-MA" },
  { label: "Volcano Hazard Bulletin - Big Island", code: "VHB-BI" },
  { label: "Evacuation Notice - Coastal Zone", code: "EVC-CZ" },
  { label: "Test Message - Siren Check", code: "TST-SR" },
];

const LINK_COL_X = 248;
const DRILL_ROW_Y = 250;
const LIVE_ROW_Y = 288;

/**
 * UI_01: Raw early-2000s HTML government alert origination portal with near-identical plain links.
 */
export const AlertPortalLinks: React.FC<AlertPortalLinksProps> = ({
  clickFrame = 95,
  highlightPairFrame = 48,
  scanWallFrame = 14,
  showCursor = true,
  width = 820,
}) => {
  const frame = useCurrentFrame();

  const scanProgress =
    scanWallFrame !== undefined
      ? interpolate(frame, [scanWallFrame, scanWallFrame + 32], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        })
      : 0;

  const scanVisible =
    scanWallFrame !== undefined &&
    frame >= scanWallFrame &&
    frame <= scanWallFrame + 36;

  const pairHighlightProgress =
    highlightPairFrame !== undefined
      ? interpolate(frame, [highlightPairFrame, highlightPairFrame + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  // Deterministic cursor path: enter -> hover near DRILL -> move down to LIVE -> click at clickFrame
  const enterStart = Math.max(0, clickFrame - 68);
  const pauseStart = Math.max(enterStart + 16, clickFrame - 34);
  const settleFrame = Math.max(pauseStart + 12, clickFrame - 10);

  const cursorX = interpolate(
    frame,
    [enterStart, pauseStart, settleFrame, clickFrame],
    [610, LINK_COL_X + 75, LINK_COL_X + 26, LINK_COL_X + 26],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const cursorY = interpolate(
    frame,
    [enterStart, pauseStart, pauseStart + 12, settleFrame, clickFrame],
    [430, DRILL_ROW_Y + 6, DRILL_ROW_Y + 6, LIVE_ROW_Y + 6, LIVE_ROW_Y + 6],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const cursorOpacity = interpolate(
    frame,
    [enterStart, enterStart + 8],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const isPressed = frame >= clickFrame && frame < clickFrame + 6;
  const cursorScale = isPressed ? 0.86 : 1;

  const clickElapsed = frame - clickFrame;
  const rippleProgress = interpolate(clickElapsed, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const rippleVisible = clickElapsed >= 0 && clickElapsed <= 24;
  const liveRowClicked = frame >= clickFrame;

  return (
    <div
      style={{
        width,
        backgroundColor: "#F3F4F6",
        border: "2px solid #94A3B8",
        boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#111827",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      {/* Classic early-2000s browser title + address bar */}
      <div
        style={{
          backgroundColor: "#1E3A8A",
          color: "#FFFFFF",
          padding: "6px 12px",
          fontSize: 13,
          fontWeight: 700,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          letterSpacing: "0.02em",
        }}
      >
        <span>Hawaii State Warning Point — Intranet Browser</span>
        <span style={{ fontFamily: "monospace", fontSize: 12, opacity: 0.85 }}>
          [ _ ] [ □ ] [ × ]
        </span>
      </div>

      <div
        style={{
          backgroundColor: "#E5E7EB",
          borderBottom: "1px solid #CBD5E1",
          padding: "5px 12px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 12,
        }}
      >
        <span style={{ color: "#4B5563", fontWeight: 700 }}>Address:</span>
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            border: "1px inset #9CA3AF",
            padding: "2px 8px",
            fontFamily: "monospace",
            fontSize: 12,
            color: "#1F2937",
          }}
        >
          http://warning-point.hi.gov/alert_origination/menu.htm
        </div>
      </div>

      {/* Raw HTML Page Content */}
      <div
        style={{
          padding: "16px 20px 18px",
          backgroundColor: "#F3F4F6",
          position: "relative",
        }}
      >
        {/* Plain HTML Header */}
        <div
          style={{
            borderBottom: "2px solid #94A3B8",
            paddingBottom: 8,
            marginBottom: 12,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <div
            style={{
              fontFamily: "'Times New Roman', Times, serif",
              fontSize: 20,
              fontWeight: 700,
              color: "#0F172A",
              letterSpacing: "0.01em",
            }}
          >
            STATE WARNING POINT — ALERT ORIGINATION PORTAL
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              color: "#475569",
            }}
          >
            USER: OP_DAY_01
          </div>
        </div>

        <div
          style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: 13,
            color: "#334155",
            marginBottom: 10,
          }}
        >
          Select an alert template link below to initiate transmission:
        </div>

        {/* Dense HTML Table of Plain Links */}
        <div style={{ position: "relative" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "#FFFFFF",
              border: "1px solid #CBD5E1",
              fontSize: 14,
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#E2E8F0", textAlign: "left" }}>
                <th
                  style={{
                    border: "1px solid #CBD5E1",
                    padding: "6px 10px",
                    fontSize: 12,
                    color: "#334155",
                    width: 96,
                  }}
                >
                  CODE
                </th>
                <th
                  style={{
                    border: "1px solid #CBD5E1",
                    padding: "6px 10px",
                    fontSize: 12,
                    color: "#334155",
                  }}
                >
                  ALERT TEMPLATE LINK
                </th>
                <th
                  style={{
                    border: "1px solid #CBD5E1",
                    padding: "6px 10px",
                    fontSize: 12,
                    color: "#334155",
                    width: 128,
                  }}
                >
                  SCOPE
                </th>
              </tr>
            </thead>
            <tbody>
              {PORTAL_ROWS.map((row) => {
                const isLive = row.target === "live";
                const isDrill = row.target === "drill";
                const isPair = isLive || isDrill;
                const clickedBg =
                  isLive && liveRowClicked ? "rgba(225, 29, 72, 0.1)" : "#FFFFFF";

                return (
                  <tr
                    key={row.code}
                    style={{
                      backgroundColor: clickedBg,
                    }}
                  >
                    <td
                      style={{
                        border: "1px solid #CBD5E1",
                        padding: "6px 10px",
                        fontFamily: "monospace",
                        fontSize: 12,
                        color: "#475569",
                      }}
                    >
                      {row.code}
                    </td>
                    <td
                      style={{
                        border: "1px solid #CBD5E1",
                        padding: "6px 10px",
                        fontFamily: "'Times New Roman', Times, serif",
                        fontSize: 15,
                        fontWeight: isPair && pairHighlightProgress > 0.5 ? 700 : 400,
                      }}
                    >
                      <span
                        style={{
                          color: isLive && liveRowClicked ? "#9F1239" : "#0000EE",
                          textDecoration: "underline",
                        }}
                      >
                        {row.label}
                      </span>
                    </td>
                    <td
                      style={{
                        border: "1px solid #CBD5E1",
                        padding: "6px 10px",
                        fontSize: 12,
                        color: "#475569",
                        fontFamily: "Arial, sans-serif",
                      }}
                    >
                      {isDrill ? "Internal / Drill" : "Hawaii State"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Vertical Wall-Scan Highlight */}
          {scanVisible && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${scanProgress * 82}%`,
                height: 64,
                background:
                  "linear-gradient(180deg, rgba(245, 158, 11, 0) 0%, rgba(245, 158, 11, 0.22) 50%, rgba(245, 158, 11, 0) 100%)",
                borderTop: "1px solid rgba(245, 158, 11, 0.55)",
                borderBottom: "1px solid rgba(245, 158, 11, 0.55)",
                pointerEvents: "none",
              }}
            />
          )}

          {/* Crimson Comparison Highlight Box around the two nearly identical PACOM links */}
          {pairHighlightProgress > 0 && (
            <div
              style={{
                position: "absolute",
                left: -4,
                right: -4,
                top: 155,
                height: 68,
                border: "2.5px solid #E11D48",
                backgroundColor: "rgba(225, 29, 72, 0.06)",
                opacity: pairHighlightProgress,
                pointerEvents: "none",
                boxShadow: "0 0 0 1px rgba(225, 29, 72, 0.25)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: 8,
                  top: -19,
                  backgroundColor: "#E11D48",
                  color: "#FFFFFF",
                  fontSize: 10,
                  fontWeight: 700,
                  fontFamily: "monospace",
                  padding: "2px 7px",
                  letterSpacing: "0.06em",
                }}
              >
                NEAR-IDENTICAL TEXT — NO COLOR CODING
              </div>
            </div>
          )}
        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: 10,
            fontSize: 11,
            color: "#64748B",
            fontFamily: "monospace",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>STATUS: READY</span>
          <span>LEGACY HTML FORM v1.4</span>
        </div>

        {/* Deterministic Click Ripple */}
        {showCursor && rippleVisible && (
          <svg
            width={90}
            height={90}
            viewBox="0 0 90 90"
            style={{
              position: "absolute",
              left: cursorX - 45,
              top: cursorY - 45,
              pointerEvents: "none",
              zIndex: 25,
            }}
          >
            <circle
              cx={45}
              cy={45}
              r={interpolate(rippleProgress, [0, 1], [6, 36])}
              fill="none"
              stroke="#E11D48"
              strokeWidth={2.5}
              opacity={interpolate(rippleProgress, [0, 1], [0.95, 0])}
            />
            <circle
              cx={45}
              cy={45}
              r={interpolate(rippleProgress, [0, 1], [3, 20])}
              fill="rgba(225, 29, 72, 0.2)"
              opacity={interpolate(rippleProgress, [0, 1], [0.8, 0])}
            />
          </svg>
        )}

        {/* Deterministic Classic Pointer Cursor */}
        {showCursor && cursorOpacity > 0 && (
          <svg
            width={28}
            height={32}
            viewBox="0 0 28 32"
            style={{
              position: "absolute",
              left: cursorX - 4,
              top: cursorY - 2,
              opacity: cursorOpacity,
              transform: `scale(${cursorScale})`,
              transformOrigin: "4px 2px",
              pointerEvents: "none",
              zIndex: 30,
              filter: "drop-shadow(1px 2px 2px rgba(0,0,0,0.45))",
            }}
          >
            <path
              d="M 3 2 L 3 24 L 9 18.5 L 13.5 28 L 17 26.5 L 12.5 17 L 20.5 17 Z"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
};
