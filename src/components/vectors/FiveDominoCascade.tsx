import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface FiveDominoCascadeProps {
  /** 'cascade' shows all 5 dominoes toppling sequentially; 'locked-circuit' drops 3 safety blocks stopping domino #1. Default: 'cascade' */
  mode?: "cascade" | "locked-circuit";
  /** Trigger frames for each of the 5 dominoes in cascade mode. Default: [18, 34, 50, 66, 82] */
  triggerFrames?: number[];
  /** Component width in px. Default: 920 */
  width?: number;
}

const DOMINOES = [
  { id: 1, label: "SHIFT DRILL", x: 130 },
  { id: 2, label: "SCRIPT", x: 270 },
  { id: 3, label: "PLAIN LINKS", x: 410 },
  { id: 4, label: "NO 2-PERSON", x: 550 },
  { id: 5, label: "NO RETRACT", x: 690 },
];

const SAFETY_BLOCKS = [
  { label: "SANDBOX", x: 205 },
  { label: "2-PERSON CO-SIGN", x: 485 },
  { label: "INSTANT CANCEL", x: 625 },
];

/**
 * VEC_07: Kinetic 5-domino failure chain vs. locked-circuit safeguards stopping collapse dead at Domino #1.
 */
export const FiveDominoCascade: React.FC<FiveDominoCascadeProps> = ({
  mode = "cascade",
  triggerFrames = [18, 34, 50, 66, 82],
  width = 920,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLocked = mode === "locked-circuit";

  const blocksDrop = isLocked
    ? spring({
        frame: Math.max(0, frame - 8),
        fps,
        config: { damping: 14, stiffness: 220, mass: 0.8 },
      })
    : 0;

  const endFailureElapsed = frame - ((triggerFrames[4] ?? 82) + 12);
  const endAlertVisible = !isLocked && endFailureElapsed >= 0;
  const endAlertPulse = endAlertVisible
    ? 0.55 + 0.45 * Math.sin(endFailureElapsed * 0.28)
    : 0;

  return (
    <div
      style={{
        width,
        backgroundColor: "#0F172A",
        border: `2px solid ${isLocked ? "#0EA5E9" : "#334155"}`,
        borderRadius: 12,
        boxShadow: "0 24px 52px rgba(0, 0, 0, 0.62)",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      <svg width="100%" viewBox="0 0 920 460" style={{ display: "block" }}>
        {/* Header Bar */}
        <rect x={0} y={0} width={920} height={46} fill="#1E293B" />
        <text
          x={26}
          y={29}
          fill="#F8FAFC"
          fontSize={13.5}
          fontWeight={800}
          fontFamily="monospace"
          letterSpacing={1.4}
        >
          {isLocked
            ? "LOCKED CIRCUIT: SAFEGUARDS ARRESTING CASCADE"
            : "FIVE-POINT FAILURE CASCADE (JANUARY 13, 2018)"}
        </text>
        <text
          x={894}
          y={29}
          textAnchor="end"
          fill={isLocked ? "#38BDF8" : "#FB7185"}
          fontSize={12}
          fontWeight={800}
          fontFamily="monospace"
        >
          {isLocked ? "SYSTEM CONTAINED" : "UNCHECKED CHAIN"}
        </text>

        {/* Ground Baseline */}
        <line
          x1={60}
          y1={362}
          x2={860}
          y2={362}
          stroke="#475569"
          strokeWidth={3}
          strokeLinecap="round"
        />

        {/* Horizontal Safety Blocks in locked-circuit mode */}
        {isLocked &&
          SAFETY_BLOCKS.map((block, idx) => {
            const dropY = interpolate(blocksDrop, [0, 1], [-80, 290]);
            const blockOpacity = interpolate(blocksDrop, [0, 0.3], [0, 1], {
              extrapolateRight: "clamp",
            });
            return (
              <g key={block.label} opacity={blockOpacity}>
                <rect
                  x={block.x - 44}
                  y={dropY}
                  width={88}
                  height={72}
                  rx={6}
                  fill="rgba(14, 165, 233, 0.22)"
                  stroke="#38BDF8"
                  strokeWidth={2.2}
                />
                <text
                  x={block.x}
                  y={dropY + 34}
                  textAnchor="middle"
                  fill="#E0F2FE"
                  fontSize={9.5}
                  fontWeight={900}
                  fontFamily="monospace"
                >
                  BLOCK #{idx + 1}
                </text>
                <text
                  x={block.x}
                  y={dropY + 50}
                  textAnchor="middle"
                  fill="#7DD3FC"
                  fontSize={8.5}
                  fontWeight={800}
                  fontFamily="monospace"
                >
                  {block.label}
                </text>
              </g>
            );
          })}

        {/* 5 Thin-Isometric Labeled Dominoes */}
        {DOMINOES.map((domino, idx) => {
          const trigger = triggerFrames[idx] ?? idx * 16 + 18;
          let angleDeg = 0;

          if (isLocked) {
            // Only Domino #1 nudges slightly against Block #1 and bounces back
            if (idx === 0 && frame >= trigger) {
              const nudgeElapsed = frame - trigger;
              const hit = spring({
                frame: nudgeElapsed,
                fps,
                config: { damping: 10, stiffness: 260, mass: 0.7 },
              });
              const rebound =
                nudgeElapsed > 10
                  ? spring({
                      frame: nudgeElapsed - 10,
                      fps,
                      config: { damping: 14, stiffness: 200, mass: 0.8 },
                    })
                  : 0;
              angleDeg = interpolate(hit - rebound, [0, 1], [0, 9]);
            }
          } else if (frame >= trigger) {
            const fall = spring({
              frame: frame - trigger,
              fps,
              config: { damping: 12, stiffness: 190, mass: 0.9 },
            });
            // Domino 1-4 lean into the next (~68 deg), Domino 5 lands flat (~84 deg)
            const maxAngle = idx === 4 ? 82 : 67;
            angleDeg = interpolate(fall, [0, 1], [0, maxAngle]);
          }

          const pivotX = domino.x + 28;
          const pivotY = 362;
          const isFallen = !isLocked && angleDeg > 15;

          return (
            <g
              key={domino.id}
              transform={`rotate(${angleDeg} ${pivotX} ${pivotY})`}
            >
              {/* Thin-isometric side extrusion */}
              <polygon
                points={`${domino.x - 28},168 ${domino.x - 16},158 ${domino.x + 40},158 ${domino.x + 28},168`}
                fill="#334155"
                stroke="#64748B"
                strokeWidth={1.2}
              />
              <polygon
                points={`${domino.x + 28},168 ${domino.x + 40},158 ${domino.x + 40},352 ${domino.x + 28},362`}
                fill="#0B1324"
                stroke="#475569"
                strokeWidth={1.2}
              />

              {/* Domino Front Face */}
              <rect
                x={domino.x - 28}
                y={168}
                width={56}
                height={194}
                rx={4}
                fill={isFallen ? "#3B0D19" : "#1E293B"}
                stroke={isFallen ? "#E11D48" : isLocked ? "#38BDF8" : "#94A3B8"}
                strokeWidth={2.2}
              />

              {/* Domino Top Index Dot */}
              <circle
                cx={domino.x}
                cy={190}
                r={5}
                fill={isFallen ? "#E11D48" : "#F59E0B"}
              />
              <line
                x1={domino.x - 18}
                y1={212}
                x2={domino.x + 18}
                y2={212}
                stroke="#475569"
                strokeWidth={1.5}
              />

              {/* Vertical Domino Label */}
              <text
                x={domino.x}
                y={292}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize={12}
                fontWeight={900}
                fontFamily="monospace"
                transform={`rotate(-90 ${domino.x} 292)`}
              >
                {domino.label}
              </text>
            </g>
          );
        })}

        {/* End-Alert Pulse (Cascade Mode) or Contained Badge (Locked Circuit) */}
        {endAlertVisible && (
          <g opacity={endAlertPulse}>
            <circle
              cx={822}
              cy={320}
              r={42}
              fill="rgba(225, 29, 72, 0.25)"
              stroke="#E11D48"
              strokeWidth={3}
            />
            <text
              x={822}
              y={316}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={12}
              fontWeight={900}
              fontFamily="monospace"
            >
              1.4M
            </text>
            <text
              x={822}
              y={333}
              textAnchor="middle"
              fill="#FDA4AF"
              fontSize={10.5}
              fontWeight={800}
              fontFamily="monospace"
            >
              ALERTED
            </text>
          </g>
        )}

        {isLocked && blocksDrop > 0.5 && (
          <g>
            <rect
              x={556}
              y={74}
              width={324}
              height={40}
              rx={6}
              fill="rgba(16, 185, 129, 0.16)"
              stroke="#10B981"
              strokeWidth={1.8}
            />
            <text
              x={718}
              y={99}
              textAnchor="middle"
              fill="#D1FAE5"
              fontSize={12.5}
              fontWeight={900}
              fontFamily="monospace"
            >
              0 PUBLIC HANDSETS AFFECTED
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
