import React from "react";
import { evolvePath } from "@remotion/paths";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface HawaiiIslandsRippleProps {
  /** Display focus preset. Default: 'full-map' */
  mode?: "counter-preview" | "full-map" | "countdown-focus";
  /** Frame when radar ripples expand from Diamond Head (Oahu). Default: 22 */
  rippleStartFrame?: number;
  /** Component width in px. Default: 920 */
  width?: number;
}

const ISLANDS = [
  {
    name: "KAUAI",
    path: "M 134 114 L 166 104 L 184 122 L 174 148 L 140 152 L 122 134 Z",
    labelX: 150,
    labelY: 88,
    pinX: 154,
    pinY: 128,
    delay: 26,
  },
  {
    name: "HONOLULU (OAHU)",
    path: "M 282 178 L 318 172 L 336 198 L 322 222 L 288 216 L 274 196 Z",
    labelX: 306,
    labelY: 152,
    pinX: 312,
    pinY: 204,
    delay: 6,
  },
  {
    name: "MAUI",
    path: "M 454 236 L 496 226 L 520 250 L 500 278 L 460 270 L 444 252 Z",
    labelX: 486,
    labelY: 212,
    pinX: 482,
    pinY: 254,
    delay: 20,
  },
  {
    name: "BIG ISLAND",
    path: "M 604 316 L 670 302 L 722 342 L 708 418 L 656 456 L 606 426 L 592 364 Z",
    labelX: 662,
    labelY: 288,
    pinX: 658,
    pinY: 374,
    delay: 34,
  },
];

// Secondary smaller islands (Molokai & Lanai) for authentic archipelago silhouette
const MINOR_ISLANDS = [
  "M 378 214 L 424 210 L 428 224 L 380 228 Z",
  "M 412 246 L 434 244 L 436 264 L 414 264 Z",
];

const OAHU_ORIGIN = { x: 312, y: 204 };

/**
 * VEC_04: Tactical intelligence map of the Hawaiian Islands with Diamond Head radar rings, 1,400,000+ rollup, and < 15 MIN gauge.
 */
export const HawaiiIslandsRipple: React.FC<HawaiiIslandsRippleProps> = ({
  mode = "full-map",
  rippleStartFrame = 22,
  width = 920,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coastProgress = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const counterProgress = interpolate(
    frame,
    [rippleStartFrame, rippleStartFrame + 48],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const countValue = Math.round(counterProgress * 1400000);
  const formattedCount =
    counterProgress >= 0.99
      ? "1,400,000+"
      : countValue.toLocaleString("en-US");

  const countdownProgress = interpolate(
    frame,
    [rippleStartFrame + 10, rippleStartFrame + 95],
    [0, 0.72],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const countdownAngle = interpolate(countdownProgress, [0, 1], [0, -260]);
  const ringCircumference = 2 * Math.PI * 36;

  return (
    <div
      style={{
        width,
        backgroundColor: "#0B192C",
        border: "2px solid #334155",
        borderRadius: 12,
        boxShadow: "0 24px 52px rgba(0, 0, 0, 0.65)",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      <svg width="100%" viewBox="0 0 920 540" style={{ display: "block" }}>
        {/* Fine Tactical Lat/Long Coordinate Grid */}
        <g stroke="rgba(56, 189, 248, 0.12)" strokeWidth={1}>
          {Array.from({ length: 24 }, (_, i) => (
            <line key={`v-${i}`} x1={i * 40} y1={0} x2={i * 40} y2={540} />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <line key={`h-${i}`} x1={0} y1={i * 40} x2={920} y2={i * 40} />
          ))}
        </g>

        {/* Top Intel Header */}
        <rect x={0} y={0} width={920} height={48} fill="rgba(15, 23, 42, 0.88)" />
        <text
          x={26}
          y={30}
          fill="#F8FAFC"
          fontSize={13.5}
          fontWeight={800}
          fontFamily="monospace"
          letterSpacing={1.4}
        >
          ARCHIPELAGO WEA IMPACT // DIAMOND HEAD EPICENTER
        </text>
        <text
          x={894}
          y={30}
          textAnchor="end"
          fill="#7DD3FC"
          fontSize={12}
          fontFamily="monospace"
        >
          21.26° N, 157.80° W
        </text>

        {/* Expanding Crimson Radar Rings from Diamond Head (Oahu) */}
        {[0, 18, 36, 54].map((offset) => {
          const elapsed = frame - (rippleStartFrame + offset);
          if (elapsed < 0) {
            return null;
          }
          const cycle = (elapsed % 72) / 72;
          const r = interpolate(cycle, [0, 1], [12, 430]);
          const op = interpolate(cycle, [0, 0.15, 1], [0.9, 0.6, 0]);
          return (
            <circle
              key={offset}
              cx={OAHU_ORIGIN.x}
              cy={OAHU_ORIGIN.y}
              r={r}
              fill="none"
              stroke="#E11D48"
              strokeWidth={2.2}
              opacity={op}
            />
          );
        })}

        {/* Minor Islands */}
        {MINOR_ISLANDS.map((d, idx) => {
          const evolved = evolvePath(coastProgress, d);
          return (
            <path
              key={idx}
              d={d}
              fill="rgba(30, 41, 59, 0.85)"
              stroke="#38BDF8"
              strokeWidth={1.6}
              strokeDasharray={evolved.strokeDasharray}
              strokeDashoffset={evolved.strokeDashoffset}
            />
          );
        })}

        {/* Main Hawaiian Islands + Pin Labels */}
        {ISLANDS.map((island) => {
          const evolved = evolvePath(coastProgress, island.path);
          const lit =
            frame >= rippleStartFrame + island.delay
              ? spring({
                  frame: frame - (rippleStartFrame + island.delay),
                  fps,
                  config: { damping: 14, stiffness: 220, mass: 0.7 },
                })
              : 0;

          return (
            <g key={island.name}>
              <path
                d={island.path}
                fill={lit > 0.2 ? "rgba(225, 29, 72, 0.22)" : "rgba(30, 41, 59, 0.9)"}
                stroke={lit > 0.2 ? "#FB7185" : "#38BDF8"}
                strokeWidth={2}
                strokeDasharray={evolved.strokeDasharray}
                strokeDashoffset={evolved.strokeDashoffset}
              />

              {/* Pin dot */}
              <circle
                cx={island.pinX}
                cy={island.pinY}
                r={5.5}
                fill={lit > 0.2 ? "#E11D48" : "#64748B"}
                stroke="#F8FAFC"
                strokeWidth={1.5}
              />

              {/* Label pill */}
              <g opacity={0.25 + lit * 0.75}>
                <rect
                  x={island.labelX - 58}
                  y={island.labelY - 14}
                  width={126}
                  height={22}
                  rx={4}
                  fill="#0F172A"
                  stroke={lit > 0.2 ? "#E11D48" : "#475569"}
                  strokeWidth={1.2}
                />
                <text
                  x={island.labelX + 5}
                  y={island.labelY + 1}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize={10.5}
                  fontWeight={800}
                  fontFamily="monospace"
                >
                  {island.name}
                </text>
              </g>
            </g>
          );
        })}

        {/* Top-Right Rollup Counter Card */}
        <g
          transform={
            mode === "counter-preview"
              ? "translate(495, 72) scale(1.1)"
              : "translate(570, 74)"
          }
        >
          <rect
            x={0}
            y={0}
            width={320}
            height={102}
            rx={8}
            fill="rgba(15, 23, 42, 0.94)"
            stroke="#E11D48"
            strokeWidth={2}
          />
          <text
            x={18}
            y={28}
            fill="#FDA4AF"
            fontSize={11.5}
            fontWeight={800}
            fontFamily="monospace"
            letterSpacing={1.2}
          >
            SIMULTANEOUS HANDSETS ALERTED
          </text>
          <text
            x={18}
            y={74}
            fill="#FFFFFF"
            fontSize={40}
            fontWeight={900}
            fontFamily="monospace"
            letterSpacing={-1}
          >
            {formattedCount}
          </text>
        </g>

        {/* Bottom-Left < 15 MIN Countdown Ring */}
        <g
          transform={
            mode === "countdown-focus"
              ? "translate(44, 342) scale(1.18)"
              : "translate(34, 376)"
          }
        >
          <rect
            x={0}
            y={0}
            width={284}
            height={128}
            rx={8}
            fill="rgba(15, 23, 42, 0.94)"
            stroke="#F59E0B"
            strokeWidth={1.8}
          />
          <g transform="translate(64, 64)">
            <circle
              cx={0}
              cy={0}
              r={36}
              fill="none"
              stroke="#1E293B"
              strokeWidth={8}
            />
            <circle
              cx={0}
              cy={0}
              r={36}
              fill="none"
              stroke="#E11D48"
              strokeWidth={8}
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringCircumference * (1 - countdownProgress)}
              transform="rotate(-90)"
            />
            {/* Rotating clock hand */}
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={-26}
              stroke="#F59E0B"
              strokeWidth={2.5}
              strokeLinecap="round"
              transform={`rotate(${countdownAngle})`}
            />
            <circle cx={0} cy={0} r={4} fill="#F8FAFC" />
          </g>
          <text
            x={122}
            y={54}
            fill="#F59E0B"
            fontSize={22}
            fontWeight={900}
            fontFamily="monospace"
          >
            &lt; 15 MIN
          </text>
          <text
            x={122}
            y={76}
            fill="#E2E8F0"
            fontSize={11.5}
            fontWeight={700}
            fontFamily="monospace"
          >
            FLIGHT IMPACT WINDOW
          </text>
          <text
            x={122}
            y={96}
            fill="#94A3B8"
            fontSize={10.5}
            fontFamily="monospace"
          >
            ISLAND-WIDE SHELTER PANIC
          </text>
        </g>
      </svg>
    </div>
  );
};
