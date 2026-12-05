import React from "react";
import { evolvePath } from "@remotion/paths";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface WeaBroadcastArchitectureProps {
  /** Which side/phase to highlight. Default: 'all' */
  activePhase?: "sms" | "towers" | "broadcast" | "all";
  /** Frame when the WEA crimson master switch triggers tower wiring & simultaneous broadcast. Default: 42 */
  broadcastTriggerFrame?: number;
  /** Component width in px. Default: 920 */
  width?: number;
}

const TOWER_X = [560, 695, 830];
const PHONE_GRID = Array.from({ length: 12 }, (_, idx) => ({
  col: idx % 4,
  row: Math.floor(idx / 4),
}));

/**
 * VEC_01: Split signal topology comparing queued 1-to-1 SMS against simultaneous 1-to-many WEA broadcast.
 */
export const WeaBroadcastArchitecture: React.FC<WeaBroadcastArchitectureProps> = ({
  activePhase = "all",
  broadcastTriggerFrame = 42,
  width = 920,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const smsDim = activePhase === "towers" || activePhase === "broadcast" ? 0.35 : 1;
  const weaDim = activePhase === "sms" ? 0.35 : 1;

  // Deterministic slow SMS queue packets moving step-by-step
  const smsCycle = (frame % 90) / 90;

  // WEA trigger progression
  const switchSpring =
    frame >= broadcastTriggerFrame
      ? spring({
          frame: frame - broadcastTriggerFrame,
          fps,
          config: { damping: 12, stiffness: 260, mass: 0.7 },
        })
      : 0;

  const wireProgress = interpolate(
    frame,
    [broadcastTriggerFrame + 4, broadcastTriggerFrame + 28],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const ringsElapsed = frame - (broadcastTriggerFrame + 26);
  const phonesLit =
    frame >= broadcastTriggerFrame + 38
      ? spring({
          frame: frame - (broadcastTriggerFrame + 38),
          fps,
          config: { damping: 14, stiffness: 240, mass: 0.65 },
        })
      : 0;

  const wirePaths = [
    "M 695 126 C 695 162, 560 156, 560 198",
    "M 695 126 L 695 198",
    "M 695 126 C 695 162, 830 156, 830 198",
  ];

  return (
    <div
      style={{
        width,
        backgroundColor: "#0F172A",
        border: "2px solid #334155",
        borderRadius: 12,
        boxShadow: "0 24px 52px rgba(0, 0, 0, 0.6)",
        overflow: "hidden",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        userSelect: "none",
      }}
    >
      <svg
        width="100%"
        viewBox="0 0 920 520"
        style={{ display: "block" }}
      >
        {/* Subtle dark technical background grid */}
        <g stroke="#1E293B" strokeWidth={1}>
          {Array.from({ length: 18 }, (_, i) => (
            <line key={`v-${i}`} x1={i * 52} y1={0} x2={i * 52} y2={520} />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <line key={`h-${i}`} x1={0} y1={i * 52} x2={920} y2={i * 52} />
          ))}
        </g>

        {/* Center Split Divider */}
        <line
          x1={404}
          y1={24}
          x2={404}
          y2={496}
          stroke="#334155"
          strokeWidth={2}
          strokeDasharray="6 6"
        />

        {/* ==================== LEFT PANEL: STANDARD SMS ==================== */}
        <g opacity={smsDim}>
          <rect
            x={24}
            y={22}
            width={356}
            height={476}
            rx={10}
            fill="rgba(30, 41, 59, 0.45)"
            stroke="#334155"
            strokeWidth={1.5}
          />
          <text
            x={44}
            y={54}
            fill="#94A3B8"
            fontSize={13}
            fontWeight={800}
            fontFamily="monospace"
            letterSpacing={1.5}
          >
            STANDARD SMS (UNICAST)
          </text>
          <text
            x={44}
            y={74}
            fill="#64748B"
            fontSize={11.5}
            fontFamily="monospace"
          >
            1-TO-1 QUEUED HANDSHAKE
          </text>

          {/* Sender Node */}
          <rect
            x={142}
            y={104}
            width={120}
            height={44}
            rx={6}
            fill="#1E293B"
            stroke="#64748B"
            strokeWidth={1.6}
          />
          <text
            x={202}
            y={131}
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize={12.5}
            fontWeight={700}
            fontFamily="monospace"
          >
            SMS GATEWAY
          </text>

          {/* Single Bottleneck Queue Line */}
          <line
            x1={202}
            y1={148}
            x2={202}
            y2={358}
            stroke="#475569"
            strokeWidth={3}
            strokeDasharray="5 5"
          />

          {/* Queued Slow Packets */}
          {[0, 0.25, 0.5, 0.75].map((offset, idx) => {
            const t = (smsCycle + offset) % 1;
            const py = interpolate(t, [0, 1], [162, 344]);
            const popOpacity = interpolate(t, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
            return (
              <g key={idx} opacity={popOpacity}>
                <rect
                  x={178}
                  y={py - 10}
                  width={48}
                  height={20}
                  rx={4}
                  fill="#334155"
                  stroke="#94A3B8"
                  strokeWidth={1.2}
                />
                <text
                  x={202}
                  y={py + 4}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize={9.5}
                  fontFamily="monospace"
                >
                  PKT #{idx + 1}
                </text>
              </g>
            );
          })}

          {/* Single Destination Handset */}
          <rect
            x={178}
            y={364}
            width={48}
            height={82}
            rx={8}
            fill="#0F172A"
            stroke="#64748B"
            strokeWidth={2}
          />
          <rect
            x={185}
            y={374}
            width={34}
            height={54}
            rx={3}
            fill="#1E293B"
          />
          <text
            x={202}
            y={472}
            textAnchor="middle"
            fill="#94A3B8"
            fontSize={12}
            fontWeight={700}
            fontFamily="monospace"
          >
            QUEUE DELAYED (1 DEVICE)
          </text>
        </g>

        {/* ==================== RIGHT PANEL: WIRELESS EMERGENCY ALERT ==================== */}
        <g opacity={weaDim}>
          <rect
            x={428}
            y={22}
            width={468}
            height={476}
            rx={10}
            fill="rgba(15, 23, 42, 0.8)"
            stroke={switchSpring > 0.2 ? "#E11D48" : "#334155"}
            strokeWidth={1.8}
          />
          <text
            x={448}
            y={54}
            fill="#FDA4AF"
            fontSize={13}
            fontWeight={800}
            fontFamily="monospace"
            letterSpacing={1.5}
          >
            WIRELESS EMERGENCY ALERT (CELL BROADCAST)
          </text>
          <text
            x={448}
            y={74}
            fill="#94A3B8"
            fontSize={11.5}
            fontFamily="monospace"
          >
            1-TO-ALL SECTOR RADIO TRANSMISSION
          </text>

          {/* Crimson Master Switch */}
          <rect
            x={590}
            y={84}
            width={210}
            height={42}
            rx={7}
            fill={switchSpring > 0.2 ? "#E11D48" : "#1E293B"}
            stroke="#FB7185"
            strokeWidth={2}
          />
          <text
            x={695}
            y={110}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={13}
            fontWeight={900}
            fontFamily="monospace"
            letterSpacing={1}
          >
            {switchSpring > 0.2 ? "MASTER SWITCH: ARMED" : "MASTER SWITCH"}
          </text>

          {/* Branching Wires via evolvePath */}
          {wirePaths.map((d, idx) => {
            const evolved = evolvePath(wireProgress, d);
            return (
              <g key={idx}>
                <path
                  d={d}
                  fill="none"
                  stroke="#334155"
                  strokeWidth={2.5}
                />
                {wireProgress > 0 && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#E11D48"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeDasharray={evolved.strokeDasharray}
                    strokeDashoffset={evolved.strokeDashoffset}
                  />
                )}
              </g>
            );
          })}

          {/* 3 Cell Towers + Concentric Radio Rings */}
          {TOWER_X.map((tx, idx) => {
            const towerLit = wireProgress >= 0.85;
            return (
              <g key={tx}>
                {/* Concentric Radio Waves */}
                {ringsElapsed >= 0 &&
                  [0, 12, 24].map((offset) => {
                    const ringPhase = ((ringsElapsed + offset) % 36) / 36;
                    const r = interpolate(ringPhase, [0, 1], [10, 56]);
                    const op = interpolate(ringPhase, [0, 0.2, 1], [0.9, 0.7, 0]);
                    return (
                      <circle
                        key={`${idx}-${offset}`}
                        cx={tx}
                        cy={206}
                        r={r}
                        fill="none"
                        stroke="#E11D48"
                        strokeWidth={2}
                        opacity={op}
                      />
                    );
                  })}

                {/* Tower Lattice */}
                <path
                  d={`M ${tx - 15} 262 L ${tx} 206 L ${tx + 15} 262 M ${tx - 10} 242 L ${tx + 10} 242 M ${tx - 6} 225 L ${tx + 6} 225`}
                  fill="none"
                  stroke={towerLit ? "#F8FAFC" : "#64748B"}
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                />
                <circle
                  cx={tx}
                  cy={206}
                  r={5}
                  fill={towerLit ? "#E11D48" : "#475569"}
                  stroke="#F8FAFC"
                  strokeWidth={1.2}
                />
              </g>
            );
          })}

          {/* 12-Phone Simultaneous Broadcast Grid */}
          <g transform="translate(490, 290)">
            {PHONE_GRID.map(({ col, row }, idx) => {
              const px = col * 102;
              const py = row * 54;
              const lit = phonesLit > 0.2;
              return (
                <g key={idx}>
                  <rect
                    x={px}
                    y={py}
                    width={82}
                    height={42}
                    rx={6}
                    fill={lit ? "rgba(225, 29, 72, 0.26)" : "#1E293B"}
                    stroke={lit ? "#E11D48" : "#475569"}
                    strokeWidth={lit ? 2 : 1.3}
                  />
                  {/* Mini screen bar */}
                  <rect
                    x={px + 7}
                    y={py + 9}
                    width={38}
                    height={7}
                    rx={2}
                    fill={lit ? "#FDA4AF" : "#475569"}
                  />
                  <rect
                    x={px + 7}
                    y={py + 21}
                    width={28}
                    height={5}
                    rx={2}
                    fill={lit ? "#FB7185" : "#334155"}
                  />
                  {/* Crossed-out silent bell icon */}
                  <g transform={`translate(${px + 58}, ${py + 12})`}>
                    <path
                      d="M 8 2 C 5 2 3 4.2 3 7.5 L 3 12 L 1 14 L 15 14 L 13 12 L 13 7.5 C 13 4.2 11 2 8 2 Z"
                      fill="none"
                      stroke={lit ? "#F59E0B" : "#64748B"}
                      strokeWidth={1.5}
                    />
                    <line
                      x1={1}
                      y1={1}
                      x2={15}
                      y2={15}
                      stroke={lit ? "#E11D48" : "#64748B"}
                      strokeWidth={1.8}
                    />
                  </g>
                </g>
              );
            })}
          </g>

          {/* Simultaneous Broadcast Footer Pill */}
          <rect
            x={468}
            y={456}
            width={442}
            height={28}
            rx={5}
            fill={phonesLit > 0.2 ? "#E11D48" : "#1E293B"}
          />
          <text
            x={689}
            y={474}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={11.5}
            fontWeight={800}
            fontFamily="monospace"
            letterSpacing={0.9}
          >
            SIMULTANEOUS BROADCAST · SILENT OVERRIDE
          </text>
        </g>
      </svg>
    </div>
  );
};
