import React, { useId } from "react";
import { scaleLinear } from "d3-scale";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface ThirtyEightMinuteTimelineProps {
  /** Visualization mode. 'teaser' stops at 08:10 with an open 38 MINUTES? bracket; 'progressive' / 'full' reveal full 40-min span. Default: 'full' */
  mode?: "teaser" | "progressive" | "full";
  /** Optional explicit cap in minutes (0 = 08:05, 40 = 08:45). Overrides animation ceiling when provided. */
  revealUpToMinute?: number;
  /** Local frame when the timeline progress animation begins. Default: 10 */
  animateStartFrame?: number;
  /** Duration in frames for the timeline progress animation. Default: 55 (teaser) or 95 (progressive/full) */
  animateDuration?: number;
  /** Local frame when the 38 MINUTES? bracket appears in teaser mode. Default: 55 */
  teaserBracketFrame?: number;
  /** Component width in px. Default: 940 */
  width?: number;
}

interface TimelineNode {
  minute: number;
  time: string;
  label: string;
  sub: string;
  accent: string;
  above: boolean;
  calloutX: number;
}

const NODES: TimelineNode[] = [
  { minute: 0, time: "08:05", label: "DRILL", sub: "PACOM Call", accent: "#94A3B8", above: true, calloutX: 86 },
  { minute: 2, time: "08:07", label: "FALSE ALERT", sub: "1.4M+ Sent", accent: "#E11D48", above: false, calloutX: 86 },
  { minute: 5, time: "08:10", label: "PACOM CONFIRMS FALSE", sub: "+3 Min", accent: "#F59E0B", above: true, calloutX: 250 },
  { minute: 8, time: "08:13", label: "SWITCH OFF", sub: "No Retract", accent: "#F59E0B", above: false, calloutX: 250 },
  { minute: 15, time: "08:20", label: "SOCIAL POST", sub: "+13 Min", accent: "#38BDF8", above: true, calloutX: 414 },
  { minute: 40, time: "08:45", label: "WEA RETRACTION", sub: "+38 Min", accent: "#10B981", above: false, calloutX: 834 },
];

/**
 * VEC_06: Quantitative horizontal timeline (d3-scale 0..40 min) mapping the 38-minute alert gap.
 */
export const ThirtyEightMinuteTimeline: React.FC<ThirtyEightMinuteTimelineProps> = ({
  mode = "full",
  revealUpToMinute,
  animateStartFrame = 10,
  animateDuration,
  teaserBracketFrame = 55,
  width = 940,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, "");
  const hatchId = `timeline-crimson-hatch-${uid}`;

  const xScale = scaleLinear().domain([0, 40]).range([86, 846]);

  const targetCeiling =
    revealUpToMinute !== undefined
      ? Math.max(0, Math.min(40, revealUpToMinute))
      : mode === "teaser"
      ? 5
      : 40;

  const duration = animateDuration ?? (mode === "teaser" ? 55 : 95);
  const currentMinute = interpolate(
    frame,
    [animateStartFrame, animateStartFrame + Math.max(1, duration)],
    [0, targetCeiling],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const axisStartX = xScale(0);
  const axisEndX = xScale(40);
  const activeX = xScale(currentMinute);

  const falseStartX = xScale(5); // 08:10
  const falseSpanEndX = Math.max(falseStartX, activeX);
  const hasHatchedSpan = currentMinute > 5;

  const teaserBracketOpacity =
    mode === "teaser"
      ? interpolate(frame, [teaserBracketFrame, teaserBracketFrame + 23], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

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
      <svg width="100%" viewBox="0 0 920 380" style={{ display: "block" }}>
        <defs>
          <pattern
            id={hatchId}
            width={12}
            height={12}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width={12} height={12} fill="rgba(225, 29, 72, 0.14)" />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={12}
              stroke="rgba(225, 29, 72, 0.45)"
              strokeWidth={3.5}
            />
          </pattern>
        </defs>

        {/* Top Header */}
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
          INCIDENT TIMELINE // 08:05 TO 08:45 HST (JANUARY 13, 2018)
        </text>
        <text
          x={894}
          y={29}
          textAnchor="end"
          fill="#FDA4AF"
          fontSize={12.5}
          fontWeight={800}
          fontFamily="monospace"
        >
          38-MINUTE DELAY
        </text>

        {/* Hatched Crimson Span from 08:10 (min 5) to current progress up to 08:45 (min 40) */}
        {hasHatchedSpan && (
          <g>
            <rect
              x={falseStartX}
              y={170}
              width={falseSpanEndX - falseStartX}
              height={46}
              fill={`url(#${hatchId})`}
              stroke="#E11D48"
              strokeWidth={1.5}
            />
            {currentMinute >= 28 && (
              <text
                x={(falseStartX + falseSpanEndX) / 2}
                y={197}
                textAnchor="middle"
                fill="#FFE4E6"
                fontSize={12.5}
                fontWeight={900}
                fontFamily="monospace"
                letterSpacing={1}
              >
                35 MIN KNOWN FALSE / 38 MIN TOTAL
              </text>
            )}
          </g>
        )}

        {/* Teaser Open-Loop Bracket (when mode === 'teaser') */}
        {mode === "teaser" && teaserBracketOpacity > 0 && (
          <g opacity={teaserBracketOpacity}>
            <line
              x1={falseStartX}
              y1={193}
              x2={axisEndX}
              y2={193}
              stroke="#E11D48"
              strokeWidth={2.5}
              strokeDasharray="6 6"
            />
            <path
              d={`M ${falseStartX} 162 L ${falseStartX} 146 L ${axisEndX} 146 L ${axisEndX} 162`}
              fill="none"
              stroke="#FB7185"
              strokeWidth={2}
            />
            <rect
              x={558}
              y={130}
              width={184}
              height={32}
              rx={5}
              fill="#E11D48"
            />
            <text
              x={650}
              y={151}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={16}
              fontWeight={900}
              fontFamily="monospace"
            >
              38 MINUTES?
            </text>
          </g>
        )}

        {/* Background Baseline Axis */}
        <line
          x1={axisStartX}
          y1={193}
          x2={axisEndX}
          y2={193}
          stroke="#334155"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Tick marks every 5 minutes */}
        {[0, 5, 10, 15, 20, 25, 30, 35, 40].map((m) => (
          <line
            key={m}
            x1={xScale(m)}
            y1={187}
            x2={xScale(m)}
            y2={199}
            stroke="#475569"
            strokeWidth={1.5}
          />
        ))}

        {/* Active Progress Axis */}
        <line
          x1={axisStartX}
          y1={193}
          x2={activeX}
          y2={193}
          stroke="#E11D48"
          strokeWidth={4.5}
          strokeLinecap="round"
        />

        {/* Active Playhead Indicator */}
        <circle cx={activeX} cy={193} r={6} fill="#F8FAFC" />

        {/* Exact Event Nodes (non-overlapping elbow callouts) */}
        {NODES.map((node) => {
          const nx = xScale(node.minute);
          const reached = currentMinute >= node.minute - 0.1;
          const nodeOpacity = reached ? 1 : 0.22;
          const elbowY = node.above ? 166 : 220;
          const stemY = node.above ? 116 : 262;
          const cardY = node.above ? 64 : 262;
          const cx = node.calloutX;

          return (
            <g key={node.time} opacity={nodeOpacity}>
              <polyline
                points={`${nx},193 ${nx},${elbowY} ${cx},${elbowY} ${cx},${stemY}`}
                fill="none"
                stroke={node.accent}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <circle
                cx={nx}
                cy={193}
                r={7.5}
                fill={reached ? node.accent : "#1E293B"}
                stroke="#F8FAFC"
                strokeWidth={2}
              />

              {/* Event Card Callout */}
              <g>
                <rect
                  x={cx - 72}
                  y={cardY}
                  width={144}
                  height={52}
                  rx={6}
                  fill="#1E293B"
                  stroke={node.accent}
                  strokeWidth={1.6}
                />
                <text
                  x={cx}
                  y={cardY + 18}
                  textAnchor="middle"
                  fill={node.accent}
                  fontSize={12}
                  fontWeight={900}
                  fontFamily="monospace"
                >
                  {node.time}
                </text>
                <text
                  x={cx}
                  y={cardY + 34}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize={9.8}
                  fontWeight={800}
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
                <text
                  x={cx}
                  y={cardY + 46}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize={9.5}
                  fontFamily="monospace"
                >
                  {node.sub}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
