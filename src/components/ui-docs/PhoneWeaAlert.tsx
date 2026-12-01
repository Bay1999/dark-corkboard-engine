import React from "react";
import { AlertTriangle, BellOff, CheckCircle2, Wifi } from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";

export interface PhoneWeaAlertProps {
  /** Alert state: 8:07 AM inbound missile alert vs 8:45 AM false alarm retraction. Default: 'missile' */
  mode?: "missile" | "retract";
  /** Frame when line-by-line text highlight begins. Default: 30 */
  highlightLinesStartFrame?: number;
  /** Show `SILENT MODE: OVERRIDDEN` badge on missile mode. Default: true */
  showSilentOverrideBadge?: boolean;
  /** Phone mockup width in px. Default: 410 */
  width?: number;
}

const MISSILE_LINES = [
  "BALLISTIC MISSILE THREAT",
  "INBOUND TO HAWAII.",
  "SEEK IMMEDIATE SHELTER.",
  "THIS IS NOT A DRILL.",
];

const RETRACT_LINES = [
  "There is no missile threat or",
  "danger to the State of Hawaii.",
  "Repeat. False Alarm.",
];

/**
 * UI_03: Modern dark-bezel smartphone displaying either the 8:07 AM WEA missile alert or 8:45 AM retraction.
 */
export const PhoneWeaAlert: React.FC<PhoneWeaAlertProps> = ({
  mode = "missile",
  highlightLinesStartFrame = 30,
  showSilentOverrideBadge = true,
  width = 410,
}) => {
  const frame = useCurrentFrame();
  const isMissile = mode === "missile";

  // Deterministic micro-vibration in missile mode
  const vibeX = isMissile ? Math.sin(frame * 1.8) * 2.4 : 0;
  const vibeY = isMissile ? Math.cos(frame * 2.4) * 1.4 : 0;

  // Deterministic crimson rim pulse
  const rimPulse = isMissile ? 0.52 + 0.38 * Math.sin(frame * 0.22) : 0.35;

  const lines = isMissile ? MISSILE_LINES : RETRACT_LINES;
  const accentColor = isMissile ? "#E11D48" : "#10B981";
  const clockText = isMissile ? "8:07" : "8:45";

  return (
    <div
      style={{
        width,
        position: "relative",
        transform: `translate(${vibeX}px, ${vibeY}px)`,
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        userSelect: "none",
      }}
    >
      {/* Top Investigative Override / Delay Badge */}
      {isMissile && showSilentOverrideBadge && (
        <div
          style={{
            position: "absolute",
            top: -16,
            right: -12,
            zIndex: 20,
            backgroundColor: "#0F172A",
            border: "1.5px solid #E11D48",
            color: "#FFE4E6",
            padding: "5px 11px",
            borderRadius: 6,
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.05em",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.55)",
          }}
        >
          <BellOff size={14} color="#FB7185" />
          <span>SILENT MODE: OVERRIDDEN</span>
        </div>
      )}

      {!isMissile && (
        <div
          style={{
            position: "absolute",
            top: -16,
            right: -12,
            zIndex: 20,
            backgroundColor: "#0F172A",
            border: "1.5px solid #10B981",
            color: "#D1FAE5",
            padding: "5px 11px",
            borderRadius: 6,
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.05em",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.55)",
          }}
        >
          8:45 AM (+38 MIN)
        </div>
      )}

      {/* Smartphone Chassis */}
      <div
        style={{
          backgroundColor: "#090D16",
          borderRadius: 42,
          padding: 14,
          border: `2px solid ${isMissile ? `rgba(225, 29, 72, ${rimPulse})` : "#334155"}`,
          boxShadow: isMissile
            ? `0 22px 50px rgba(0, 0, 0, 0.65), 0 0 28px rgba(225, 29, 72, ${rimPulse * 0.55})`
            : "0 22px 50px rgba(0, 0, 0, 0.6)",
        }}
      >
        {/* Inner OLED Screen */}
        <div
          style={{
            background: isMissile
              ? "linear-gradient(180deg, #1E0A12 0%, #0F172A 55%, #090D16 100%)"
              : "linear-gradient(180deg, #0D221D 0%, #0F172A 55%, #0B1220 100%)",
            borderRadius: 30,
            padding: "14px 18px 22px",
            minHeight: 610,
            display: "flex",
            flexDirection: "column",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Status Bar + Dynamic Notch */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 12,
              fontWeight: 600,
              color: "#CBD5E1",
              marginBottom: 18,
            }}
          >
            <span>LTE</span>
            <div
              style={{
                width: 96,
                height: 20,
                backgroundColor: "#020617",
                borderRadius: 12,
                border: "1px solid #1E293B",
              }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Wifi size={13} color="#CBD5E1" />
              <span>84%</span>
            </div>
          </div>

          {/* Lockscreen Clock & Date */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: "#94A3B8",
                letterSpacing: "0.02em",
                marginBottom: 2,
              }}
            >
              Saturday, January 13
            </div>
            <div
              style={{
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 1,
                color: "#F8FAFC",
                letterSpacing: "-0.03em",
              }}
            >
              {clockText}
            </div>
          </div>

          {/* WEA Notification Card */}
          <div
            style={{
              backgroundColor: isMissile
                ? "rgba(30, 14, 22, 0.94)"
                : "rgba(15, 23, 42, 0.92)",
              border: `1.5px solid ${accentColor}`,
              borderRadius: 18,
              padding: "16px 16px 18px",
              boxShadow: isMissile
                ? "0 12px 28px rgba(225, 29, 72, 0.25)"
                : "0 12px 28px rgba(16, 185, 129, 0.14)",
            }}
          >
            {/* Alert Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
                paddingBottom: 10,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  backgroundColor: isMissile
                    ? "rgba(225, 29, 72, 0.22)"
                    : "rgba(16, 185, 129, 0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {isMissile ? (
                  <AlertTriangle size={20} color="#F59E0B" />
                ) : (
                  <CheckCircle2 size={20} color="#34D399" />
                )}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: isMissile ? "#FDA4AF" : "#6EE7B7",
                  }}
                >
                  {isMissile ? "EMERGENCY ALERT" : "EMERGENCY ALERT — UPDATE"}
                </div>
                <div style={{ fontSize: 11, color: "#94A3B8" }}>
                  {isMissile ? "Presidential / Civil Danger" : "State of Hawaii"}
                </div>
              </div>
            </div>

            {/* Line-by-line Highlighted Alert Copy */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                fontSize: isMissile ? 17.5 : 16.5,
                lineHeight: 1.38,
                fontWeight: isMissile ? 800 : 500,
                color: "#F8FAFC",
                letterSpacing: isMissile ? "0.02em" : "0.005em",
              }}
            >
              {lines.map((line, idx) => {
                const lineStart = highlightLinesStartFrame + idx * 14;
                const sweep = interpolate(
                  frame,
                  [lineStart, lineStart + 14],
                  [0, 100],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                return (
                  <div
                    key={line}
                    style={{
                      position: "relative",
                      padding: "2px 6px",
                      borderRadius: 4,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: `${sweep}%`,
                        backgroundColor: isMissile
                          ? "rgba(225, 29, 72, 0.28)"
                          : "rgba(16, 185, 129, 0.18)",
                      }}
                    />
                    <span style={{ position: "relative", zIndex: 1 }}>{line}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Home Indicator */}
          <div
            style={{
              marginTop: "auto",
              paddingTop: 28,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 118,
                height: 4,
                borderRadius: 99,
                backgroundColor: "rgba(248, 250, 252, 0.35)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
