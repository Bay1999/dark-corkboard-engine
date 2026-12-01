import React, { useId } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface HydrantOneWayFlowProps {
  /** Frame when the top shutoff valve rotates shut and halts incoming left flow. Default: 55 */
  shutoffFrame?: number;
  /** Component width in px. Default: 920 */
  width?: number;
}

/**
 * VEC_05: Mechanical cutaway schematic showing a one-way broadcast valve that cannot drain 1.4M+ flooded phones.
 */
export const HydrantOneWayFlow: React.FC<HydrantOneWayFlowProps> = ({
  shutoffFrame = 55,
  width = 920,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, "");
  const tankGradientId = `hydrant-liquid-${uid}`;

  const closeProgress =
    frame >= shutoffFrame
      ? spring({
          frame: frame - shutoffFrame,
          fps,
          config: { damping: 14, stiffness: 180, mass: 0.9 },
        })
      : 0;

  const isClosed = closeProgress > 0.7;
  const wheelAngle = interpolate(closeProgress, [0, 1], [0, 360]);
  const gateDrop = interpolate(closeProgress, [0, 1], [0, 58]);

  // Deterministic flow chevrons before shutoff
  const activeFlowFrame = Math.min(frame, shutoffFrame + 10);
  const chevronShift = (activeFlowFrame * 4) % 44;
  const flowOpacity = interpolate(closeProgress, [0, 0.7], [1, 0.12], {
    extrapolateRight: "clamp",
  });

  // Gentle oscillating crimson-amber liquid surface inside the locked 100% reservoir
  const wavePoints = Array.from({ length: 19 }, (_, idx) => {
    const x = 602 + idx * 14.5;
    const y = 178 + Math.sin(idx * 0.65 + frame * 0.14) * 5;
    return `${x},${y}`;
  }).join(" ");
  const liquidPolygon = `602,418 ${wavePoints} 863,418`;

  const noReturnPulse = 0.65 + 0.35 * Math.sin(frame * 0.22);

  return (
    <div
      style={{
        width,
        backgroundColor: "#0F172A",
        border: "2px solid #334155",
        borderRadius: 12,
        boxShadow: "0 24px 52px rgba(0, 0, 0, 0.62)",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      <svg width="100%" viewBox="0 0 920 500" style={{ display: "block" }}>
        <defs>
          <linearGradient id={tankGradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.92} />
            <stop offset="35%" stopColor="#E11D48" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#881337" stopOpacity={0.98} />
          </linearGradient>
        </defs>

        {/* Background blueprint grid */}
        <g stroke="#1E293B" strokeWidth={1}>
          {Array.from({ length: 23 }, (_, i) => (
            <line key={`v-${i}`} x1={i * 40} y1={0} x2={i * 40} y2={500} />
          ))}
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`h-${i}`} x1={0} y1={i * 40} x2={920} y2={i * 40} />
          ))}
        </g>

        {/* Top Technical Header */}
        <rect x={0} y={0} width={920} height={46} fill="#1E293B" />
        <text
          x={28}
          y={29}
          fill="#F8FAFC"
          fontSize={13.5}
          fontWeight={800}
          fontFamily="monospace"
          letterSpacing={1.4}
        >
          ONE-WAY HYDRANT MECHANICS // WHY TURNING IT OFF DID NOT RETRACT
        </text>

        {/* Left Main Pipe Cutaway */}
        <rect
          x={44}
          y={254}
          width={552}
          height={64}
          fill="#1E293B"
          stroke="#64748B"
          strokeWidth={3}
        />
        <rect x={44} y={263} width={552} height={46} fill="#0B1324" />

        {/* Incoming One-Way Flow Chevrons (halt when closed) */}
        <g opacity={flowOpacity}>
          {[0, 1, 2, 3, 4].map((idx) => {
            const cx = 66 + idx * 44 + chevronShift;
            if (cx > 235) {
              return null;
            }
            return (
              <path
                key={idx}
                d={`M ${cx} 274 L ${cx + 14} 286 L ${cx} 298`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth={3.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}
        </g>

        {/* Top Shutoff Valve Assembly (BROADCAST SWITCH — 8:13 AM) */}
        <g>
          {/* Valve label */}
          <rect
            x={168}
            y={68}
            width={254}
            height={34}
            rx={6}
            fill="#1E293B"
            stroke={isClosed ? "#F59E0B" : "#475569"}
            strokeWidth={1.6}
          />
          <text
            x={295}
            y={90}
            textAnchor="middle"
            fill="#FEF3C7"
            fontSize={12.5}
            fontWeight={800}
            fontFamily="monospace"
          >
            BROADCAST SWITCH — 8:13 AM
          </text>

          {/* Valve housing & plunger stem */}
          <rect
            x={276}
            y={178}
            width={38}
            height={78}
            fill="#1E293B"
            stroke="#64748B"
            strokeWidth={2}
          />
          {/* Plunger Gate sliding down into pipe */}
          <rect
            x={280}
            y={196 + gateDrop}
            width={30}
            height={58}
            rx={2}
            fill={isClosed ? "#E11D48" : "#F59E0B"}
            stroke="#F8FAFC"
            strokeWidth={1.5}
          />

          {/* Valve Stem */}
          <line
            x1={295}
            y1={134}
            x2={295}
            y2={198 + gateDrop * 0.4}
            stroke="#94A3B8"
            strokeWidth={7}
          />

          {/* Rotating Handwheel */}
          <g transform={`translate(295, 134) rotate(${wheelAngle})`}>
            <ellipse
              cx={0}
              cy={0}
              rx={42}
              ry={12}
              fill="none"
              stroke="#E11D48"
              strokeWidth={6}
            />
            <line x1={-42} y1={0} x2={42} y2={0} stroke="#FB7185" strokeWidth={3} />
            <circle cx={0} cy={0} r={7} fill="#F8FAFC" />
          </g>

          {/* Left Flow Readout */}
          <rect
            x={54}
            y={342}
            width={220}
            height={42}
            rx={6}
            fill="#1E293B"
            stroke={isClosed ? "#64748B" : "#F59E0B"}
            strokeWidth={1.5}
          />
          <text
            x={164}
            y={368}
            textAnchor="middle"
            fill={isClosed ? "#CBD5E1" : "#FDE68A"}
            fontSize={13}
            fontWeight={800}
            fontFamily="monospace"
          >
            {isClosed ? "INBOUND FLOW: 0 (HALTED)" : "INBOUND FLOW: ACTIVE"}
          </text>
        </g>

        {/* One-Way Check Valve Arrows in Pipe */}
        <g>
          {[370, 425, 480, 535].map((cx) => (
            <path
              key={cx}
              d={`M ${cx} 274 L ${cx + 14} 286 L ${cx} 298`}
              fill="none"
              stroke="#FB7185"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={isClosed ? 0.35 : 0.9}
            />
          ))}
          {/* Check-valve vertical backstop flapper */}
          <line
            x1={568}
            y1={263}
            x2={568}
            y2={309}
            stroke="#E11D48"
            strokeWidth={4}
          />
          <text
            x={452}
            y={240}
            textAnchor="middle"
            fill="#94A3B8"
            fontSize={11.5}
            fontWeight={700}
            fontFamily="monospace"
          >
            ONE-WAY CHECK VALVE (→ ONLY)
          </text>
        </g>

        {/* Right Sealed Reservoir Tank: 1.4M+ FLOODED PHONES (Locked at 100%) */}
        <g>
          <rect
            x={598}
            y={144}
            width={270}
            height={278}
            rx={10}
            fill="#0B1324"
            stroke="#64748B"
            strokeWidth={3.5}
          />

          {/* 100% Liquid Fill */}
          <polygon points={liquidPolygon} fill={`url(#${tankGradientId})`} />

          {/* Tank Level Gauge Ticks */}
          {[200, 260, 320, 380].map((ty) => (
            <line
              key={ty}
              x1={846}
              y1={ty}
              x2={866}
              y2={ty}
              stroke="#F8FAFC"
              strokeWidth={1.6}
              opacity={0.7}
            />
          ))}

          {/* Reservoir Title */}
          <text
            x={733}
            y={128}
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize={14}
            fontWeight={800}
            fontFamily="monospace"
          >
            1.4M+ FLOODED PHONES
          </text>

          {/* 100% Locked Readout Inside Tank */}
          <text
            x={733}
            y={292}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={44}
            fontWeight={900}
            fontFamily="monospace"
          >
            100%
          </text>
          <text
            x={733}
            y={320}
            textAnchor="middle"
            fill="#FFE4E6"
            fontSize={12.5}
            fontWeight={800}
            fontFamily="monospace"
          >
            ALERT STILL ACTIVE
          </text>
        </g>

        {/* Bold Crimson NO RETURN CHANNEL Warning */}
        <g opacity={noReturnPulse}>
          <rect
            x={338}
            y={366}
            width={236}
            height={44}
            rx={6}
            fill="rgba(225, 29, 72, 0.2)"
            stroke="#E11D48"
            strokeWidth={2.2}
          />
          <text
            x={456}
            y={393}
            textAnchor="middle"
            fill="#FDA4AF"
            fontSize={14}
            fontWeight={900}
            fontFamily="monospace"
            letterSpacing={1}
          >
            NO RETURN CHANNEL
          </text>
        </g>
      </svg>
    </div>
  );
};
