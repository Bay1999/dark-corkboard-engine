import React from "react";
import { AlertOctagon, Radio, ShieldAlert } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface OneWayDashboardProps {
  /** Frame when launch template cards light up sequentially. Default: 15 */
  activateTemplatesStartFrame?: number;
  /** Frame when ACTIVE BROADCAST toggle switches from ON to OFF. Default: 75 */
  switchOffFrame?: number;
  /** Emphasize empty dashed crimson retraction slot. Default: true */
  focusEmptySlot?: boolean;
  /** Console width in px. Default: 820 */
  width?: number;
}

const LAUNCH_CARDS = [
  { id: "missile", label: "[BALLISTIC MISSILE]", status: "TRANSMITTED 08:07" },
  { id: "tsunami", label: "[TSUNAMI WARNING]", status: "ARMED" },
  { id: "amber", label: "[AMBER ALERT]", status: "ARMED" },
];

/**
 * UI_04: One-way technical alert broadcast console lacking a retraction template.
 */
export const OneWayDashboard: React.FC<OneWayDashboardProps> = ({
  activateTemplatesStartFrame = 15,
  switchOffFrame = 75,
  focusEmptySlot = true,
  width = 820,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const toggleProgress =
    frame >= switchOffFrame
      ? spring({
          frame: frame - switchOffFrame,
          fps,
          config: { damping: 14, stiffness: 220, mass: 0.7 },
        })
      : 0;

  const isSwitchOff = toggleProgress > 0.5;
  const knobX = interpolate(toggleProgress, [0, 1], [34, 4]);

  const errorPulse = focusEmptySlot ? 0.55 + 0.4 * Math.sin(frame * 0.24) : 0.7;

  return (
    <div
      style={{
        width,
        backgroundColor: "#0F172A",
        border: "2px solid #334155",
        borderRadius: 10,
        boxShadow: "0 22px 48px rgba(0, 0, 0, 0.6)",
        color: "#F8FAFC",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* Utility Console Header */}
      <div
        style={{
          backgroundColor: "#1E293B",
          borderBottom: "1.5px solid #334155",
          padding: "13px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Radio size={18} color="#E11D48" />
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#F8FAFC",
            }}
          >
            ALERT TEMPLATES — BROADCAST MODULE
          </span>
        </div>

        {/* Persistent Crimson Delivery Badge */}
        <div
          style={{
            backgroundColor: "rgba(225, 29, 72, 0.18)",
            border: "1.5px solid #E11D48",
            color: "#FDA4AF",
            padding: "4px 12px",
            borderRadius: 4,
            fontFamily: "monospace",
            fontSize: 12.5,
            fontWeight: 800,
            letterSpacing: "0.06em",
          }}
        >
          DELIVERED TO 1.4M+ HANDSETS
        </div>
      </div>

      {/* Main Console Body */}
      <div style={{ padding: "20px 22px 22px" }}>
        {/* Active Launch Cards Row */}
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 11.5,
            color: "#94A3B8",
            letterSpacing: "0.1em",
            marginBottom: 10,
          }}
        >
          OUTBOUND WEA TEMPLATES (ONE-WAY PUSH)
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 14,
            marginBottom: 20,
          }}
        >
          {LAUNCH_CARDS.map((card, idx) => {
            const cardStart = activateTemplatesStartFrame + idx * 10;
            const active = interpolate(frame, [cardStart, cardStart + 10], [0.35, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const isMissile = card.id === "missile";

            return (
              <div
                key={card.id}
                style={{
                  backgroundColor: isMissile
                    ? "rgba(225, 29, 72, 0.14)"
                    : "#1E293B",
                  border: `1.5px solid ${isMissile ? "#E11D48" : "#475569"}`,
                  borderRadius: 6,
                  padding: "14px 14px",
                  opacity: active,
                }}
              >
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: 14,
                    fontWeight: 800,
                    color: isMissile ? "#FFE4E6" : "#E2E8F0",
                    marginBottom: 8,
                  }}
                >
                  {card.label}
                </div>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    color: isMissile ? "#FB7185" : "#94A3B8",
                    letterSpacing: "0.05em",
                  }}
                >
                  {card.status}
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle Bar */}
        <div
          style={{
            backgroundColor: "#1E293B",
            border: "1px solid #334155",
            borderRadius: 6,
            padding: "12px 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 14,
                fontWeight: 700,
                color: "#E2E8F0",
              }}
            >
              ACTIVE BROADCAST:
            </span>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 14,
                fontWeight: 800,
                color: isSwitchOff ? "#94A3B8" : "#F59E0B",
              }}
            >
              [ {isSwitchOff ? "OFF" : "ON"} ]
            </span>
          </div>

          {/* Mechanical Pill Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 64,
                height: 30,
                borderRadius: 99,
                backgroundColor: isSwitchOff ? "#334155" : "#E11D48",
                border: "1.5px solid #64748B",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 3,
                  left: knobX,
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  backgroundColor: "#F8FAFC",
                }}
              />
            </div>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 11.5,
                color: isSwitchOff ? "#FCA5A5" : "#94A3B8",
              }}
            >
              {isSwitchOff
                ? "GATE CLOSED — ALREADY DELIVERED"
                : "TRANSMISSION ACTIVE"}
            </span>
          </div>
        </div>

        {/* Prominent Empty Dashed Crimson Slot */}
        <div
          style={{
            border: `2.5px dashed rgba(225, 29, 72, ${errorPulse})`,
            backgroundColor: `rgba(225, 29, 72, ${0.06 + errorPulse * 0.08})`,
            borderRadius: 8,
            padding: "20px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <ShieldAlert size={24} color="#E11D48" />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 15,
                fontWeight: 800,
                color: "#FFE4E6",
                letterSpacing: "0.04em",
              }}
            >
              [ FALSE ALARM RETRACTION TEMPLATE — NONE CONFIGURED ]
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#E11D48",
              color: "#FFFFFF",
              padding: "5px 10px",
              borderRadius: 4,
              fontFamily: "monospace",
              fontSize: 11.5,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 6,
              opacity: 0.7 + errorPulse * 0.3,
              flexShrink: 0,
            }}
          >
            <AlertOctagon size={13} />
            <span>ERROR: NO TEMPLATE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
