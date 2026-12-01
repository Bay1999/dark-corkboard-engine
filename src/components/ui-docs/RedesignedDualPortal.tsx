import React from "react";
import { evolvePath } from "@remotion/paths";
import { Check, Lock, RotateCcw, ShieldCheck } from "lucide-react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface RedesignedDualPortalProps {
  /** Frame when Operator 1 Co-Sign checks off. Default: 22 */
  coSign1Frame?: number;
  /** Frame when Operator 2 Co-Sign checks off. Default: 48 */
  coSign2Frame?: number;
  /** Frame when the center firewall divider locks into place via evolvePath. Default: 72 */
  lockDividerFrame?: number;
  /** Frame when the instant false-alarm retraction button & badge highlight. Default: 100 */
  retractHighlightFrame?: number;
  /** Component width in px. Default: 940 */
  width?: number;
}

/**
 * UI_07: Redesigned split-screen alert portal isolating Training Sandbox from dual-signed Live Broadcast.
 */
export const RedesignedDualPortal: React.FC<RedesignedDualPortalProps> = ({
  coSign1Frame = 22,
  coSign2Frame = 48,
  lockDividerFrame = 72,
  retractHighlightFrame = 100,
  width = 940,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coSign1 =
    frame >= coSign1Frame
      ? spring({
          frame: frame - coSign1Frame,
          fps,
          config: { damping: 12, stiffness: 260, mass: 0.65 },
        })
      : 0;

  const coSign2 =
    frame >= coSign2Frame
      ? spring({
          frame: frame - coSign2Frame,
          fps,
          config: { damping: 12, stiffness: 260, mass: 0.65 },
        })
      : 0;

  const dividerProgress = interpolate(
    frame,
    [lockDividerFrame, lockDividerFrame + 24],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const dividerPath = "M 18 0 L 18 390";
  const evolvedDivider = evolvePath(dividerProgress, dividerPath);

  const lockBadgeScale =
    frame >= lockDividerFrame + 16
      ? spring({
          frame: frame - (lockDividerFrame + 16),
          fps,
          config: { damping: 12, stiffness: 260, mass: 0.65 },
        })
      : 0;

  const retractGlow = interpolate(
    frame,
    [retractHighlightFrame, retractHighlightFrame + 18],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        width,
        backgroundColor: "#0F172A",
        border: "2px solid #334155",
        borderRadius: 12,
        padding: 18,
        boxShadow: "0 24px 52px rgba(0, 0, 0, 0.62)",
        color: "#F8FAFC",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      {/* Top Architecture Banner */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 14,
          marginBottom: 16,
          borderBottom: "1px solid #334155",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ShieldCheck size={20} color="#38BDF8" />
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            POST-2018 REDESIGNED ALERT ARCHITECTURE
          </span>
        </div>
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 12,
            color: "#94A3B8",
            letterSpacing: "0.06em",
          }}
        >
          HARDENED DUAL-ENVIRONMENT PORTAL
        </span>
      </div>

      {/* Split-Screen Panels + Animated Center Barrier */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 36px 1.12fr",
          alignItems: "stretch",
        }}
      >
        {/* Left Zone: Sky-Blue Isolated Training Sandbox */}
        <div
          style={{
            backgroundColor: "rgba(14, 165, 233, 0.08)",
            border: "2px solid #0EA5E9",
            borderRadius: 10,
            padding: "18px 18px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                backgroundColor: "#0EA5E9",
                color: "#082F49",
                padding: "7px 10px",
                borderRadius: 6,
                fontFamily: "monospace",
                fontSize: 12.5,
                fontWeight: 900,
                letterSpacing: "0.04em",
                marginBottom: 16,
              }}
            >
              TRAINING SANDBOX (ISOLATED — NO PUBLIC AIRWAVES)
            </div>

            <div
              style={{
                backgroundColor: "#1E293B",
                border: "1px solid #0284C7",
                borderRadius: 8,
                padding: "14px 14px",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 11.5,
                  color: "#7DD3FC",
                  marginBottom: 6,
                }}
              >
                SIMULATION MODE ACTIVE
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "#E0F2FE" }}>
                DRILL — PACOM Ballistic Missile Exercise
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#0284C7",
                color: "#FFFFFF",
                textAlign: "center",
                padding: "10px 14px",
                borderRadius: 6,
                fontFamily: "monospace",
                fontSize: 13.5,
                fontWeight: 800,
                letterSpacing: "0.05em",
              }}
            >
              [ SIMULATE DRILL ALERT ]
            </div>
          </div>

          <div
            style={{
              marginTop: 20,
              borderTop: "1px dashed rgba(56, 189, 248, 0.45)",
              paddingTop: 10,
              fontFamily: "monospace",
              fontSize: 11.5,
              color: "#7DD3FC",
            }}
          >
            NETWORK ROUTE: LOCAL LOG ONLY (0 HANDSETS)
          </div>
        </div>

        {/* Center Locking Barrier (evolvePath) */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width={36}
            height={390}
            viewBox="0 0 36 390"
            style={{ display: "block" }}
          >
            <path
              d={dividerPath}
              fill="none"
              stroke="#334155"
              strokeWidth={3}
              strokeDasharray="6 6"
            />
            <path
              d={dividerPath}
              fill="none"
              stroke="#F8FAFC"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeDasharray={evolvedDivider.strokeDasharray}
              strokeDashoffset={evolvedDivider.strokeDashoffset}
            />
          </svg>

          {lockBadgeScale > 0 && (
            <div
              style={{
                position: "absolute",
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: "#0F172A",
                border: "2px solid #F8FAFC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${lockBadgeScale})`,
                boxShadow: "0 0 14px rgba(248, 250, 252, 0.35)",
              }}
            >
              <Lock size={15} color="#38BDF8" />
            </div>
          )}
        </div>

        {/* Right Zone: Crimson Live Broadcast Portal */}
        <div
          style={{
            backgroundColor: "rgba(225, 29, 72, 0.08)",
            border: "2px solid #E11D48",
            borderRadius: 10,
            padding: "18px 18px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                backgroundColor: "#E11D48",
                color: "#FFFFFF",
                padding: "7px 12px",
                borderRadius: 6,
                fontFamily: "monospace",
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: "0.06em",
                marginBottom: 16,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>LIVE BROADCAST PORTAL</span>
              <span style={{ fontSize: 11, opacity: 0.9 }}>2-PERSON RULE</span>
            </div>

            {/* Dual Co-Sign Boxes */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginBottom: 16,
              }}
            >
              {[
                { label: "OPERATOR 1 CO-SIGN [✓]", progress: coSign1 },
                { label: "OPERATOR 2 CO-SIGN [✓]", progress: coSign2 },
              ].map((op) => {
                const signed = op.progress > 0.1;
                return (
                  <div
                    key={op.label}
                    style={{
                      backgroundColor: signed
                        ? "rgba(16, 185, 129, 0.14)"
                        : "#1E293B",
                      border: `1.5px solid ${signed ? "#10B981" : "#475569"}`,
                      borderRadius: 7,
                      padding: "10px 14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontSize: 13.5,
                        fontWeight: 800,
                        color: signed ? "#D1FAE5" : "#94A3B8",
                      }}
                    >
                      {op.label}
                    </span>
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        backgroundColor: signed ? "#10B981" : "#334155",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transform: `scale(${signed ? op.progress : 1})`,
                      }}
                    >
                      <Check size={15} color="#064E3B" strokeWidth={3} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Instant False-Alarm Retraction Control */}
          <div
            style={{
              backgroundColor:
                retractGlow > 0.2
                  ? "rgba(245, 158, 11, 0.16)"
                  : "rgba(30, 41, 59, 0.9)",
              border: `2px solid ${retractGlow > 0.2 ? "#F59E0B" : "#475569"}`,
              borderRadius: 8,
              padding: "12px 14px",
              boxShadow:
                retractGlow > 0.2
                  ? `0 0 22px rgba(245, 158, 11, ${retractGlow * 0.35})`
                  : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "monospace",
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#FEF3C7",
                }}
              >
                <RotateCcw size={16} color="#F59E0B" />
                <span>[ INSTANT FALSE-ALARM RETRACTION ]</span>
              </div>
            </div>
            <div
              style={{
                display: "inline-block",
                backgroundColor: "#F59E0B",
                color: "#0F172A",
                padding: "3px 9px",
                borderRadius: 4,
                fontFamily: "monospace",
                fontSize: 11.5,
                fontWeight: 900,
                letterSpacing: "0.06em",
              }}
            >
              SECONDS, NOT 38 MIN
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
