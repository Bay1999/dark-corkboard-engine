import React, { useId } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { evolvePath } from "@remotion/paths";

export interface Point2D {
  x: number;
  y: number;
}

export interface RedStringProps {
  /** Starting pushpin coordinates in board space */
  from: Point2D;
  /** Ending pushpin coordinates in board space */
  to: Point2D;
  /** Gravity sag in pixels at the curve midpoint. Default: proportional to distance */
  sag?: number;
  /** Frame when the string starts drawing. Default: 0 */
  startFrame?: number;
  /** Duration in frames to draw from start to end. Default: 45 */
  durationInFrames?: number;
  /** Yarn stroke width in px. Default: 4.5 */
  strokeWidth?: number;
  /** Primary yarn color. Default: '#E11D48' */
  color?: string;
}

export const RedString: React.FC<RedStringProps> = ({
  from,
  to,
  sag,
  startFrame = 0,
  durationInFrames = 45,
  strokeWidth = 4.5,
  color = "#E11D48",
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, "");
  const shadowBlurId = `string-shadow-${uid}`;

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.hypot(dx, dy);
  const effectiveSag = sag ?? Math.min(95, Math.max(26, distance * 0.11));

  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 + effectiveSag;

  const path = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;
  const shadowPath = `M ${from.x + 5} ${from.y + 11} Q ${midX + 6} ${midY + 13} ${to.x + 5} ${to.y + 11}`;

  const progress = interpolate(
    frame,
    [startFrame, startFrame + Math.max(1, durationInFrames)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  if (progress <= 0) {
    return null;
  }

  const evolved = evolvePath(progress, path);
  const evolvedShadow = evolvePath(progress, shadowPath);

  // Tight bounding box with generous padding for sag + shadow
  const minX = Math.min(from.x, to.x, midX) - 30;
  const minY = Math.min(from.y, to.y, midY) - 30;
  const maxX = Math.max(from.x, to.x, midX) + 40;
  const maxY = Math.max(from.y, to.y, midY) + 45;
  const boxW = Math.max(1, maxX - minX);
  const boxH = Math.max(1, maxY - minY);

  return (
    <svg
      width={boxW}
      height={boxH}
      viewBox={`${minX} ${minY} ${boxW} ${boxH}`}
      style={{
        position: "absolute",
        left: minX,
        top: minY,
        overflow: "visible",
        pointerEvents: "none",
        zIndex: 15,
      }}
    >
      <defs>
        <filter id={shadowBlurId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* Offset cast shadow on the corkboard */}
      <path
        d={shadowPath}
        fill="none"
        stroke="rgba(0, 0, 0, 0.62)"
        strokeWidth={strokeWidth + 1.5}
        strokeLinecap="round"
        strokeDasharray={evolvedShadow.strokeDasharray}
        strokeDashoffset={evolvedShadow.strokeDashoffset}
        filter={`url(#${shadowBlurId})`}
      />

      {/* Darker yarn under-core for depth */}
      <path
        d={path}
        fill="none"
        stroke="#9F1239"
        strokeWidth={strokeWidth + 0.8}
        strokeLinecap="round"
        strokeDasharray={evolved.strokeDasharray}
        strokeDashoffset={evolved.strokeDashoffset}
      />

      {/* Main vivid crimson yarn */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={evolved.strokeDasharray}
        strokeDashoffset={evolved.strokeDashoffset}
      />

      {/* Subtle twisted yarn fiber highlight */}
      <path
        d={path}
        fill="none"
        stroke="rgba(253, 164, 175, 0.45)"
        strokeWidth={Math.max(1.2, strokeWidth * 0.32)}
        strokeLinecap="round"
        strokeDasharray={evolved.strokeDasharray}
        strokeDashoffset={evolved.strokeDashoffset}
      />

      {/* Start knot loop */}
      <circle
        cx={from.x}
        cy={from.y}
        r={strokeWidth * 0.95}
        fill="#9F1239"
        stroke={color}
        strokeWidth={1.5}
      />

      {/* End knot loop once string reaches destination */}
      {progress >= 0.96 && (
        <circle
          cx={to.x}
          cy={to.y}
          r={strokeWidth * 0.95}
          fill="#9F1239"
          stroke={color}
          strokeWidth={1.5}
          opacity={interpolate(progress, [0.96, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </svg>
  );
};
