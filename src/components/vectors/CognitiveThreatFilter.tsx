import React from "react";
import { curveMonotoneX, line } from "d3-shape";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface CognitiveThreatFilterProps {
  /** Frame when stress gauge needle enters red zone and cognitive filter clips gray drill framing. Default: 25 */
  stressStartFrame?: number;
  /** Component width in px. Default: 920 */
  width?: number;
}

const buildWavePath = (
  points: [number, number][]
): string => {
  const generator = line<[number, number]>()
    .x((d) => d[0])
    .y((d) => d[1])
    .curve(curveMonotoneX);
  return generator(points) ?? "";
};

/**
 * VEC_03: Signal-processing funnel built with d3-shape showing cognitive stress filtering out "EXERCISE" while amplifying "THIS IS NOT A DRILL".
 */
export const CognitiveThreatFilter: React.FC<CognitiveThreatFilterProps> = ({
  stressStartFrame = 25,
  width = 920,
}) => {
  const frame = useCurrentFrame();

  const stressProgress = interpolate(
    frame,
    [stressStartFrame, stressStartFrame + 32],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const outputProgress = interpolate(
    frame,
    [stressStartFrame + 22, stressStartFrame + 55],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Needle sweeps from -65 deg (calm) to +62 deg (red zone)
  const needleAngle = interpolate(stressProgress, [0, 1], [-65, 62]);

  // Deterministic input waveform 1: low muted gray wave ("EXERCISE...")
  const grayInputPoints: [number, number][] = Array.from({ length: 42 }, (_, i) => {
    const x = 44 + i * 7;
    const y = 186 + Math.sin(i * 0.55 + frame * 0.14) * 14;
    return [x, y];
  });

  // Deterministic input waveform 2: sharp crimson spike ("THIS IS NOT A DRILL")
  const crimsonInputPoints: [number, number][] = Array.from({ length: 42 }, (_, i) => {
    const x = 44 + i * 7;
    const spikeCenter = 22;
    const dist = Math.abs(i - spikeCenter);
    const envelope = Math.exp(-(dist * dist) / 14);
    const y =
      324 +
      Math.sin(i * 0.8 + frame * 0.22) * (12 + envelope * 58);
    return [x, y];
  });

  // Amplified crimson output waveform exiting the filter
  const crimsonOutputPoints: [number, number][] = Array.from({ length: 34 }, (_, i) => {
    const x = 562 + i * 6.5;
    const amp = 26 + outputProgress * 34;
    const y = 262 + Math.sin(i * 0.75 - frame * 0.26) * amp;
    return [x, y];
  });

  const grayPath = buildWavePath(grayInputPoints);
  const crimsonInPath = buildWavePath(crimsonInputPoints);
  const crimsonOutPath = buildWavePath(crimsonOutputPoints);

  // Needle endpoint
  const rad = ((needleAngle - 90) * Math.PI) / 180;
  const needleX = 460 + Math.cos(rad) * 44;
  const needleY = 128 + Math.sin(rad) * 44;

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
        {/* Header Bar */}
        <rect x={0} y={0} width={920} height={48} fill="#1E293B" />
        <text
          x={28}
          y={30}
          fill="#F8FAFC"
          fontSize={13.5}
          fontWeight={800}
          fontFamily="monospace"
          letterSpacing={1.5}
        >
          SIGNAL PROCESSING: COGNITIVE STRESS FILTER
        </text>
        <text
          x={892}
          y={30}
          textAnchor="end"
          fill="#94A3B8"
          fontSize={12}
          fontFamily="monospace"
        >
          08:05 HRS AUDIT
        </text>

        {/* Left Input Labels */}
        <text
          x={44}
          y={142}
          fill="#94A3B8"
          fontSize={12.5}
          fontWeight={700}
          fontFamily="monospace"
        >
          &ldquo;EXERCISE, EXERCISE...&rdquo; (LOW SALIENCE)
        </text>
        <path
          d={grayPath}
          fill="none"
          stroke="#64748B"
          strokeWidth={3}
          strokeLinecap="round"
        />

        <text
          x={44}
          y={416}
          fill="#FDA4AF"
          fontSize={12.5}
          fontWeight={800}
          fontFamily="monospace"
        >
          &ldquo;THIS IS NOT A DRILL&rdquo; (HIGH THREAT SPIKE)
        </text>
        <path
          d={crimsonInPath}
          fill="none"
          stroke="#E11D48"
          strokeWidth={3.5}
          strokeLinecap="round"
        />

        {/* Stress Gauge Dial above Funnel */}
        <g>
          <path
            d="M 404 128 A 56 56 0 0 1 516 128"
            fill="none"
            stroke="#334155"
            strokeWidth={10}
            strokeLinecap="round"
          />
          <path
            d="M 480 76 A 56 56 0 0 1 516 128"
            fill="none"
            stroke="#E11D48"
            strokeWidth={10}
            strokeLinecap="round"
          />
          <line
            x1={460}
            y1={128}
            x2={needleX}
            y2={needleY}
            stroke="#F59E0B"
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          <circle cx={460} cy={128} r={6} fill="#F8FAFC" />
          <text
            x={460}
            y={152}
            textAnchor="middle"
            fill={stressProgress > 0.5 ? "#FB7185" : "#F59E0B"}
            fontSize={11}
            fontWeight={800}
            fontFamily="monospace"
          >
            STRESS LOAD: {Math.round(25 + stressProgress * 75)}%
          </text>
        </g>

        {/* Center Cognitive Stress Filter Funnel */}
        <polygon
          points="356,164 564,218 564,306 356,360"
          fill="rgba(30, 41, 59, 0.9)"
          stroke="#475569"
          strokeWidth={2.5}
        />
        <text
          x={456}
          y={254}
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize={13}
          fontWeight={800}
          fontFamily="monospace"
        >
          COGNITIVE
        </text>
        <text
          x={456}
          y={272}
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize={13}
          fontWeight={800}
          fontFamily="monospace"
        >
          STRESS FILTER
        </text>

        {/* Gray Signal Blocked / Clipped inside Funnel */}
        <line
          x1={382}
          y1={186}
          x2={428}
          y2={186}
          stroke="#64748B"
          strokeWidth={3}
          strokeDasharray="4 4"
        />
        <g opacity={stressProgress}>
          <line x1={422} y1={172} x2={442} y2={200} stroke="#F59E0B" strokeWidth={3} />
          <line x1={442} y1={172} x2={422} y2={200} stroke="#F59E0B" strokeWidth={3} />
          <text
            x={458}
            y={191}
            fill="#94A3B8"
            fontSize={10.5}
            fontWeight={700}
            fontFamily="monospace"
          >
            CLIPPED
          </text>
        </g>

        {/* Amplified Crimson Output Signal */}
        <g opacity={0.3 + outputProgress * 0.7}>
          <path
            d={crimsonOutPath}
            fill="none"
            stroke="rgba(225, 29, 72, 0.35)"
            strokeWidth={9}
            strokeLinecap="round"
          />
          <path
            d={crimsonOutPath}
            fill="none"
            stroke="#E11D48"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        </g>

        {/* Final Output Box */}
        <rect
          x={656}
          y={368}
          width={236}
          height={64}
          rx={8}
          fill={outputProgress > 0.4 ? "rgba(225, 29, 72, 0.22)" : "#1E293B"}
          stroke={outputProgress > 0.4 ? "#E11D48" : "#475569"}
          strokeWidth={2}
        />
        <text
          x={774}
          y={395}
          textAnchor="middle"
          fill="#FDA4AF"
          fontSize={12}
          fontWeight={700}
          fontFamily="monospace"
        >
          OPERATOR COGNITIVE STATE
        </text>
        <text
          x={774}
          y={419}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={16}
          fontWeight={900}
          fontFamily="monospace"
        >
          THREAT BELIEVED: {Math.round(outputProgress * 100)}%
        </text>
      </svg>
    </div>
  );
};
