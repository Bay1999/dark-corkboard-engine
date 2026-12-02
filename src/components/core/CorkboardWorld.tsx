import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraMotionBlur, Trail } from "@remotion/motion-blur";

export const DEFAULT_BOARD_WIDTH = 6000;
export const DEFAULT_BOARD_HEIGHT = 4000;

export interface HandheldDriftConfig {
  /** Horizontal/vertical drift amplitude in board pixels. Default: 6 */
  amplitudePx?: number;
  /** Rotational breathing amplitude in degrees. Default: 0.25 */
  amplitudeDeg?: number;
  /** Frequency multiplier in radians per second. Default: 0.7 */
  speed?: number;
}

export interface MotionBlurConfig {
  /** 'trail' is lightweight for Studio previews; 'camera' uses CameraMotionBlur. Default: 'trail' */
  mode?: "trail" | "camera";
  /** Number of trail layers when mode === 'trail'. Default: 3 */
  layers?: number;
  /** Lag in frames between trail layers when mode === 'trail'. Default: 0.35 */
  lagInFrames?: number;
  /** Opacity of trail layers when mode === 'trail'. Default: 0.25 */
  trailOpacity?: number;
  /** Shutter angle (0-360) when mode === 'camera'. Default: 120 */
  shutterAngle?: number;
  /** Sample count when mode === 'camera'. Default: 4 */
  samples?: number;
}

export interface CorkboardWorldProps {
  /** Board X coordinate centered in the 1920x1080 viewport */
  cameraX: number;
  /** Board Y coordinate centered in the 1920x1080 viewport */
  cameraY: number;
  /** Camera zoom factor (1 = 1:1 pixels). Default: 1 */
  zoom?: number;
  /** Camera roll angle in degrees. Default: 0 */
  rotateDeg?: number;
  /** Subtle deterministic sinusoidal handheld camera breathing. Default: false */
  handheldDrift?: boolean | HandheldDriftConfig;
  /** Optional lightweight motion blur via @remotion/motion-blur. Default: false */
  motionBlur?: boolean | MotionBlurConfig;
  /** Virtual canvas width in px. Default: 6000 */
  boardWidth?: number;
  /** Virtual canvas height in px. Default: 4000 */
  boardHeight?: number;
  /** Board contents (EvidenceCard, RedString, Stickman, etc.) */
  children?: React.ReactNode;
}

const CorkboardSurface: React.FC<{
  boardWidth: number;
  boardHeight: number;
  cameraX: number;
  cameraY: number;
  zoom: number;
  rotateDeg: number;
  handheldDrift: boolean | HandheldDriftConfig;
  children?: React.ReactNode;
}> = ({
  boardWidth,
  boardHeight,
  cameraX,
  cameraY,
  zoom,
  rotateDeg,
  handheldDrift,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const uid = useId().replace(/:/g, "");
  const corkFilterId = `cork-grain-${uid}`;
  const pinPatternId = `cork-pinholes-${uid}`;

  // Deterministic sinusoidal handheld camera breathing
  let driftX = 0;
  let driftY = 0;
  let driftRot = 0;

  if (handheldDrift) {
    const cfg = typeof handheldDrift === "object" ? handheldDrift : {};
    const ampPx = cfg.amplitudePx ?? 6;
    const ampDeg = cfg.amplitudeDeg ?? 0.25;
    const speed = cfg.speed ?? 0.7;
    const t = (frame / fps) * speed;

    driftX = Math.sin(t * 1.1) * ampPx + Math.cos(t * 0.53) * (ampPx * 0.45);
    driftY = Math.cos(t * 0.87) * (ampPx * 0.85) + Math.sin(t * 0.41) * (ampPx * 0.35);
    driftRot = Math.sin(t * 0.63) * ampDeg;
  }

  const effectiveX = cameraX + driftX;
  const effectiveY = cameraY + driftY;
  const effectiveRot = rotateDeg + driftRot;

  // Center (effectiveX, effectiveY) in the viewport, then apply zoom & rotation around viewport center
  const worldTransform = [
    `translate(${width / 2}px, ${height / 2}px)`,
    `scale(${zoom})`,
    `rotate(${effectiveRot}deg)`,
    `translate(${-effectiveX}px, ${-effectiveY}px)`,
  ].join(" ");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#141210",
        overflow: "hidden",
      }}
    >
      {/* Transformed Virtual Investigative Corkboard */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: boardWidth,
          height: boardHeight,
          transformOrigin: "0 0",
          transform: worldTransform,
        }}
      >
        {/* Oversized Full-Bleed Corkboard Plane (prevents edge cutoff at any pan/zoom) */}
        <div
          style={{
            position: "absolute",
            left: -2500,
            top: -2000,
            width: 10000,
            height: 8000,
            background:
              "radial-gradient(circle at 50% 45%, #221E1A 0%, #1B1815 48%, #161412 100%)",
            pointerEvents: "none",
          }}
        />
        {/* Procedural Dark Cork Grain & Pin-Hole / Drafting Grid Texture */}
        <svg
          width={10000}
          height={8000}
          viewBox="0 0 10000 8000"
          style={{
            position: "absolute",
            left: -2500,
            top: -2000,
            pointerEvents: "none",
          }}
        >
          <defs>
            <filter id={corkFilterId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.65"
                numOctaves={3}
                seed={42}
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="
                  0.18 0    0    0 0.04
                  0    0.15 0    0 0.03
                  0    0    0.12 0 0.02
                  0    0    0    0.34 0
                "
              />
            </filter>

            <pattern
              id={pinPatternId}
              width={120}
              height={120}
              patternUnits="userSpaceOnUse"
            >
              {/* Subtle investigative grid hairlines */}
              <path
                d="M 120 0 L 0 0 0 120"
                fill="none"
                stroke="rgba(244, 239, 230, 0.025)"
                strokeWidth={1}
              />
              {/* Scattered tiny dark pin-holes in the cork */}
              <circle cx={18} cy={27} r={1.1} fill="rgba(8, 7, 6, 0.55)" />
              <circle cx={74} cy={14} r={0.9} fill="rgba(8, 7, 6, 0.45)" />
              <circle cx={43} cy={88} r={1.2} fill="rgba(8, 7, 6, 0.5)" />
              <circle cx={102} cy={66} r={0.85} fill="rgba(8, 7, 6, 0.45)" />
              <circle cx={61} cy={52} r={0.8} fill="rgba(255, 214, 153, 0.03)" />
            </pattern>
          </defs>

          {/* Cork fractal grain */}
          <rect
            width={10000}
            height={8000}
            filter={`url(#${corkFilterId})`}
            opacity={0.75}
          />
          {/* Subtle grid + pinhole texture */}
          <rect
            width={10000}
            height={8000}
            fill={`url(#${pinPatternId})`}
          />
        </svg>

        {/* Board-space Evidence, Strings & Stickman */}
        {children}
      </div>

      {/* Viewport-space Warm Desk-Lamp Radial Spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 68% 62% at 50% 42%, rgba(255, 214, 153, 0.14) 0%, rgba(255, 214, 153, 0.04) 48%, rgba(0, 0, 0, 0) 78%)",
        }}
      />

      {/* Viewport-space Heavy Investigative Noir Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 82% 80% at 50% 50%, rgba(10, 9, 8, 0) 46%, rgba(10, 9, 8, 0.52) 78%, rgba(6, 5, 4, 0.88) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const CorkboardWorld: React.FC<CorkboardWorldProps> = ({
  cameraX,
  cameraY,
  zoom = 1,
  rotateDeg = 0,
  handheldDrift = false,
  motionBlur = false,
  boardWidth = DEFAULT_BOARD_WIDTH,
  boardHeight = DEFAULT_BOARD_HEIGHT,
  children,
}) => {
  const surface = (
    <CorkboardSurface
      boardWidth={boardWidth}
      boardHeight={boardHeight}
      cameraX={cameraX}
      cameraY={cameraY}
      zoom={zoom}
      rotateDeg={rotateDeg}
      handheldDrift={handheldDrift}
    >
      {children}
    </CorkboardSurface>
  );

  if (!motionBlur) {
    return surface;
  }

  const blurCfg = typeof motionBlur === "object" ? motionBlur : {};
  const mode = blurCfg.mode ?? "trail";

  if (mode === "camera") {
    return (
      <CameraMotionBlur
        shutterAngle={blurCfg.shutterAngle ?? 120}
        samples={blurCfg.samples ?? 4}
      >
        {surface}
      </CameraMotionBlur>
    );
  }

  return (
    <Trail
      layers={blurCfg.layers ?? 3}
      lagInFrames={blurCfg.lagInFrames ?? 0.35}
      trailOpacity={blurCfg.trailOpacity ?? 0.25}
    >
      {surface}
    </Trail>
  );
};
