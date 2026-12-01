import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface SocialMediaPostProps {
  /** Frame when the asymmetric dual reach comparison bars begin filling. Default: 32 */
  barsStartFrame?: number;
  /** Component width in px. Default: 700 */
  width?: number;
}

/**
 * UI_05: Clean investigative social post (`@Hawaii_EMA` 8:20 AM) with asymmetric reach bars below.
 */
export const SocialMediaPost: React.FC<SocialMediaPostProps> = ({
  barsStartFrame = 32,
  width = 700,
}) => {
  const frame = useCurrentFrame();

  const notifiedProgress = interpolate(
    frame,
    [barsStartFrame, barsStartFrame + 28],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const unreachedProgress = interpolate(
    frame,
    [barsStartFrame + 12, barsStartFrame + 56],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const notifiedPct = Math.round(notifiedProgress * 18);
  const unreachedPct = Math.round(unreachedProgress * 82);

  return (
    <div
      style={{
        width,
        backgroundColor: "#0F172A",
        border: "1.5px solid #334155",
        borderRadius: 12,
        padding: "24px 26px",
        boxShadow: "0 22px 48px rgba(0, 0, 0, 0.55)",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        color: "#F8FAFC",
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      {/* Social Feed Post Card */}
      <div
        style={{
          backgroundColor: "#F8FAFC",
          color: "#0F172A",
          borderRadius: 10,
          padding: "20px 22px",
          border: "1px solid #CBD5E1",
          marginBottom: 20,
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                backgroundColor: "#1E293B",
                color: "#F8FAFC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "monospace",
                fontSize: 12,
                fontWeight: 800,
                border: "2px solid #94A3B8",
              }}
            >
              HI-EMA
            </div>
            <div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#0F172A",
                  lineHeight: 1.2,
                }}
              >
                Hawaii EMA
              </div>
              <div style={{ fontSize: 13.5, color: "#475569" }}>
                @Hawaii_EMA · 8:20 AM · Jan 13, 2018
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FEF3C7",
              border: "1.5px solid #F59E0B",
              color: "#92400E",
              padding: "4px 10px",
              borderRadius: 6,
              fontFamily: "monospace",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.04em",
            }}
          >
            8:20 AM (+13 MIN)
          </div>
        </div>

        {/* Exact Post Copy */}
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#0F172A",
            lineHeight: 1.35,
            paddingBottom: 12,
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          &ldquo;NO missile threat to Hawaii.&rdquo;
        </div>

        <div
          style={{
            paddingTop: 10,
            fontSize: 12,
            color: "#64748B",
            fontFamily: "monospace",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>CHANNEL: PUBLIC SOCIAL FEED (OPT-IN)</span>
          <span>NO PUSH OVERRIDE</span>
        </div>
      </div>

      {/* Asymmetric Dual-Bar Reach Comparison */}
      <div
        style={{
          backgroundColor: "#1E293B",
          border: "1px solid #334155",
          borderRadius: 8,
          padding: "16px 18px",
        }}
      >
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "#94A3B8",
            marginBottom: 12,
          }}
        >
          POPULATION REACH COMPARISON (1.4M+ RESIDENTS &amp; VISITORS)
        </div>

        {/* Bar 1: Small Active Social Users Slice */}
        <div style={{ marginBottom: 14 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12.5,
              fontWeight: 700,
              fontFamily: "monospace",
              color: "#BAE6FD",
              marginBottom: 5,
            }}
          >
            <span>ACTIVE SOCIAL USERS: NOTIFIED</span>
            <span>{notifiedPct}%</span>
          </div>
          <div
            style={{
              width: "100%",
              height: 18,
              backgroundColor: "#0F172A",
              borderRadius: 4,
              overflow: "hidden",
              border: "1px solid #334155",
            }}
          >
            <div
              style={{
                width: `${notifiedProgress * 18}%`,
                height: "100%",
                backgroundColor: "#38BDF8",
              }}
            />
          </div>
        </div>

        {/* Bar 2: Dominant Unreached Population */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12.5,
              fontWeight: 800,
              fontFamily: "monospace",
              color: "#FDA4AF",
              marginBottom: 5,
            }}
          >
            <span>OFFLINE / BASEMENTS / NO ROAMING: UNREACHED</span>
            <span>{unreachedPct}%</span>
          </div>
          <div
            style={{
              width: "100%",
              height: 24,
              backgroundColor: "#0F172A",
              borderRadius: 4,
              overflow: "hidden",
              border: "1px solid #E11D48",
            }}
          >
            <div
              style={{
                width: `${unreachedProgress * 82}%`,
                height: "100%",
                background:
                  "repeating-linear-gradient(-45deg, #E11D48, #E11D48 10px, #BE123C 10px, #BE123C 20px)",
              }}
            />
          </div>
          <div
            style={{
              marginTop: 8,
              display: "flex",
              gap: 10,
              fontFamily: "monospace",
              fontSize: 11,
              color: "#CBD5E1",
            }}
          >
            <span>[ELDERLY]</span>
            <span>[NO ROAMING DATA]</span>
            <span>[CONCRETE BASEMENTS]</span>
          </div>
        </div>
      </div>
    </div>
  );
};
