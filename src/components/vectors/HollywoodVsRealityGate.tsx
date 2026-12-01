import React from "react";
import { evolvePath } from "@remotion/paths";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface HollywoodVsRealityGateProps {
  /** Frame when the 4 assumed security gates dissolve to reveal the single direct crimson click line. Default: 58 */
  collapseStartFrame?: number;
  /** Optional per-gate local frame triggers for [DUAL KEYS, CHECKLISTS, CLEARANCES, LAUNCH]. Default: [8, 18, 28, 38] */
  gateFrames?: [number, number, number, number];
  /** Component width in px. Default: 920 */
  width?: number;
}

const GATES = [
  { label: "DUAL KEYS", x: 185 },
  { label: "CHECKLISTS", x: 268 },
  { label: "CLEARANCES", x: 351 },
  { label: "LAUNCH", x: 434 },
];

/**
 * VEC_02: Blueprint schematic contrasting Hollywood's assumed 4-gate security against the actual 1-click path.
 */
export const HollywoodVsRealityGate: React.FC<HollywoodVsRealityGateProps> = ({
  collapseStartFrame = 58,
  gateFrames = [8, 18, 28, 38],
  width = 920,
}) => {
  const frame = useCurrentFrame();

  const collapseProgress = interpolate(
    frame,
    [collapseStartFrame, collapseStartFrame + 24],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const directLineProgress = interpolate(
    frame,
    [collapseStartFrame + 10, collapseStartFrame + 42],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const gateOpacity = interpolate(collapseProgress, [0, 1], [1, 0.14]);
  const directPath = "M 135 280 L 785 280";
  const evolvedDirect = evolvePath(directLineProgress, directPath);

  return (
    <div
      style={{
        width,
        backgroundColor: "#0B192C",
        border: "2px solid #38BDF8",
        borderRadius: 10,
        boxShadow: "0 24px 52px rgba(0, 0, 0, 0.65)",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      <svg width="100%" viewBox="0 0 920 500" style={{ display: "block" }}>
        {/* Blueprint Coordinate Grid */}
        <g stroke="rgba(56, 189, 248, 0.14)" strokeWidth={1}>
          {Array.from({ length: 24 }, (_, i) => (
            <line key={`v-${i}`} x1={i * 40} y1={0} x2={i * 40} y2={500} />
          ))}
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`h-${i}`} x1={0} y1={i * 40} x2={920} y2={i * 40} />
          ))}
        </g>

        {/* Top Blueprint Title Strip */}
        <rect x={0} y={0} width={920} height={54} fill="rgba(15, 23, 42, 0.72)" />
        <line x1={0} y1={54} x2={920} y2={54} stroke="rgba(56, 189, 248, 0.45)" strokeWidth={1.5} />

        <text
          x={32}
          y={33}
          fill="#7DD3FC"
          fontSize={14}
          fontWeight={800}
          fontFamily="monospace"
          letterSpacing={1.6}
        >
          PUBLIC ASSUMPTION: MULTI-GATE SAFEGUARDS
        </text>
        <text
          x={520}
          y={33}
          fill={directLineProgress > 0.3 ? "#FDA4AF" : "#64748B"}
          fontSize={14}
          fontWeight={800}
          fontFamily="monospace"
          letterSpacing={1.6}
        >
          ACTUAL SYSTEM: ZERO INTERLOCKS
        </text>

        {/* 1 Officer Node (Left Origin) */}
        <g transform="translate(88, 280)">
          <circle cx={0} cy={0} r={42} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.2} />
          {/* Minimalist Officer Silhouette */}
          <circle cx={0} cy={-12} r={9} fill="#F8FAFC" />
          <path
            d="M -16 18 C -16 4, 16 4, 16 18 Z"
            fill="#F8FAFC"
          />
          <text
            x={0}
            y={64}
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize={12.5}
            fontWeight={800}
            fontFamily="monospace"
          >
            1 OFFICER
          </text>
        </g>

        {/* 4 Heavy Vertical Security Gates (Draw per gateFrames, dissolve on collapseStartFrame) */}
        <g opacity={gateOpacity}>
          {GATES.map((gate, idx) => {
            const gateStart = gateFrames[idx] ?? idx * 10 + 8;
            const localDraw = interpolate(
              frame,
              [gateStart, gateStart + 18],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );
            const gateOutline = `M ${gate.x - 24} 145 L ${gate.x + 24} 145 L ${gate.x + 24} 405 L ${gate.x - 24} 405 Z`;
            const evolvedGate = evolvePath(localDraw, gateOutline);

            return (
              <g key={gate.label}>
                <text
                  x={gate.x}
                  y={128}
                  textAnchor="middle"
                  fill="#BAE6FD"
                  fontSize={11.5}
                  fontWeight={800}
                  fontFamily="monospace"
                  opacity={0.32 + localDraw * 0.68}
                >
                  {gate.label}
                </text>
                {localDraw > 0 && (
                  <>
                    <path
                      d={gateOutline}
                      fill="rgba(56, 189, 248, 0.08)"
                      stroke="#38BDF8"
                      strokeWidth={2.4}
                      strokeDasharray={evolvedGate.strokeDasharray}
                      strokeDashoffset={evolvedGate.strokeDashoffset}
                    />
                    <line
                      x1={gate.x}
                      y1={160}
                      x2={gate.x}
                      y2={390}
                      stroke="#7DD3FC"
                      strokeWidth={3}
                      opacity={localDraw}
                    />
                    <rect
                      x={gate.x - 11}
                      y={266}
                      width={22}
                      height={22}
                      rx={4}
                      fill="#0B192C"
                      stroke="#F8FAFC"
                      strokeWidth={1.8}
                      opacity={localDraw}
                    />
                  </>
                )}
              </g>
            );
          })}
        </g>

        {/* Single Fragile Crimson Direct Line (Actual System) */}
        {directLineProgress > 0 && (
          <g>
            <path
              d={directPath}
              fill="none"
              stroke="rgba(225, 29, 72, 0.35)"
              strokeWidth={10}
              strokeDasharray={evolvedDirect.strokeDasharray}
              strokeDashoffset={evolvedDirect.strokeDashoffset}
            />
            <path
              d={directPath}
              fill="none"
              stroke="#E11D48"
              strokeWidth={3.8}
              strokeLinecap="round"
              strokeDasharray={evolvedDirect.strokeDasharray}
              strokeDashoffset={evolvedDirect.strokeDashoffset}
            />
            {directLineProgress > 0.7 && (
              <g>
                <rect
                  x={522}
                  y={236}
                  width={216}
                  height={30}
                  rx={5}
                  fill="#0F172A"
                  stroke="#E11D48"
                  strokeWidth={1.6}
                />
                <text
                  x={630}
                  y={255}
                  textAnchor="middle"
                  fill="#FDA4AF"
                  fontSize={12}
                  fontWeight={800}
                  fontFamily="monospace"
                >
                  SINGLE UNCHECKED ACTION
                </text>
              </g>
            )}
          </g>
        )}

        {/* 1 Mouse Click Icon (Right Destination) */}
        <g transform="translate(830, 280)">
          <circle
            cx={0}
            cy={0}
            r={44}
            fill={directLineProgress > 0.85 ? "rgba(225, 29, 72, 0.2)" : "#0F172A"}
            stroke={directLineProgress > 0.85 ? "#E11D48" : "#475569"}
            strokeWidth={2.4}
          />
          {/* Classic Mouse / Cursor Icon */}
          <rect
            x={-13}
            y={-18}
            width={26}
            height={36}
            rx={13}
            fill="none"
            stroke="#F8FAFC"
            strokeWidth={2}
          />
          <line x1={0} y1={-18} x2={0} y2={-3} stroke="#F8FAFC" strokeWidth={2} />
          <line x1={-13} y1={-3} x2={13} y2={-3} stroke="#F8FAFC" strokeWidth={1.8} />
          {/* Left-button crimson highlight */}
          <path
            d="M -11 -4 C -11 -13, -6 -16, -1 -16 L -1 -4 Z"
            fill={directLineProgress > 0.85 ? "#E11D48" : "#64748B"}
          />
          <text
            x={0}
            y={64}
            textAnchor="middle"
            fill={directLineProgress > 0.85 ? "#FDA4AF" : "#94A3B8"}
            fontSize={12.5}
            fontWeight={800}
            fontFamily="monospace"
          >
            1 MOUSE CLICK
          </text>
        </g>
      </svg>
    </div>
  );
};
