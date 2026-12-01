import React, { useId } from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type StickmanPose =
  | "idle"
  | "explaining"
  | "pointing_right"
  | "pointing_left"
  | "thinking"
  | "shocked"
  | "pulling_string";

export type StickmanExpression =
  | "neutral"
  | "curious"
  | "skeptical"
  | "alarmed"
  | "knowing";

export interface StickmanProps {
  /** Board X coordinate (anchored horizontally at center of character) */
  x?: number;
  /** Board Y coordinate (anchored at feet baseline) */
  y?: number;
  /** Uniform scale multiplier. Default: 1 */
  scale?: number;
  /** Mirror character horizontally. Default: false */
  flipX?: boolean;
  /** Body articulation preset. Default: 'idle' */
  pose?: StickmanPose;
  /** Facial expression preset. Default: 'curious' */
  expression?: StickmanExpression;
  /** Frame when character springs onto the board. Default: 0 */
  appearFrame?: number;
  /** Optional frame when character springs off the board */
  exitFrame?: number;
  /** Dynamic white paper-cutout sticker outline filter. Default: true */
  stickerOutline?: boolean;
  /** Show original oval ground shadow beneath feet. Default: false when stickerOutline is true */
  showGroundShadow?: boolean;
  /** Scarf flutter speed multiplier. Default: 0.12 */
  scarfSpeed?: number;
  /** Enable deterministic rhythmic speech mouth & micro-bob animation. Default: true */
  isSpeaking?: boolean;
}

interface PoseRig {
  torsoRot: number;
  headTilt: number;
  leftArmRot: number;
  rightArmRot: number;
}

const POSE_RIGS: Record<StickmanPose, PoseRig> = {
  idle: {
    torsoRot: 0,
    headTilt: 0,
    leftArmRot: 0,
    rightArmRot: 0,
  },
  explaining: {
    torsoRot: 3,
    headTilt: -4,
    leftArmRot: 42,
    rightArmRot: -58,
  },
  pointing_right: {
    torsoRot: 4,
    headTilt: 5,
    leftArmRot: 10,
    rightArmRot: -76,
  },
  pointing_left: {
    torsoRot: -4,
    headTilt: -6,
    leftArmRot: 74,
    rightArmRot: -10,
  },
  thinking: {
    torsoRot: -2,
    headTilt: -9,
    leftArmRot: 8,
    rightArmRot: -126,
  },
  shocked: {
    torsoRot: -5,
    headTilt: -6,
    leftArmRot: 96,
    rightArmRot: -96,
  },
  pulling_string: {
    torsoRot: -7,
    headTilt: 6,
    leftArmRot: -38,
    rightArmRot: -74,
  },
};

export const Stickman: React.FC<StickmanProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  pose = "idle",
  expression = "curious",
  appearFrame = 0,
  exitFrame,
  stickerOutline = true,
  showGroundShadow,
  scarfSpeed = 0.12,
  isSpeaking = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, "");
  const stickerFilterId = `stickman-sticker-${uid}`;

  const localFrame = frame - appearFrame;
  if (localFrame < 0) {
    return null;
  }

  // Spring pop-in entrance
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 185, mass: 0.88 },
  });

  // Optional spring exit
  let exitScale = 1;
  let exitOpacity = 1;
  if (exitFrame !== undefined && frame >= exitFrame) {
    const exitSpring = spring({
      frame: frame - exitFrame,
      fps,
      config: { damping: 15, stiffness: 195, mass: 0.8 },
    });
    exitScale = interpolate(exitSpring, [0, 1], [1, 0.72]);
    exitOpacity = interpolate(exitSpring, [0, 1], [1, 0]);
  }

  if (exitOpacity <= 0.01) {
    return null;
  }

  const entranceScaleY = interpolate(enterSpring, [0, 1], [0.76, 1]);
  const entranceScaleX = interpolate(enterSpring, [0, 1], [1.14, 1]);
  const entranceTranslateY = interpolate(enterSpring, [0, 1], [34, 0]);
  const entranceOpacity = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Deterministic rhythmic speech cadence with periodic 3-frame closed pauses
  const speechPause = frame % 28 >= 25;
  const rawSpeechWave =
    0.5 + 0.5 * Math.sin(frame * 0.55) * (0.65 + 0.35 * Math.sin(frame * 0.23));
  const speechLevel = isSpeaking && !speechPause ? rawSpeechWave : 0;

  // Deterministic idle breathing & subtle pose motion
  const breathe = Math.sin((frame / fps) * 2.2);
  const breatheY = breathe * 2.2;
  const armSway = breathe * 2.4;
  const headBob = Math.sin((frame / fps) * 2.2 + 0.5) * 1.6 + speechLevel * 1.4;

  // Deterministic scarf tail flutter
  const scarfFlutter = Math.sin(frame * scarfSpeed) * 5.8 + speechLevel * 1.8;
  const scarfSkew = Math.cos(frame * scarfSpeed * 0.85) * 3.2;

  // Deterministic periodic blink every ~110 frames
  const blinkPhase = frame % 110;
  const blinkScaleY =
    blinkPhase >= 104 && blinkPhase <= 108
      ? interpolate(blinkPhase, [104, 106, 108], [1, 0.08, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const rig = POSE_RIGS[pose];
  const renderGroundShadow = showGroundShadow ?? !stickerOutline;

  // Flip mitten horizontally around its wrist center when arm is raised outward/upward (> 20 deg)
  const flipLeftMitten = rig.leftArmRot > 20;
  const flipRightMitten = rig.rightArmRot < -20;

  const leftMittenScaleX = flipLeftMitten
    ? interpolate(localFrame, [0, 5], [1, -1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const rightMittenScaleX = flipRightMitten
    ? interpolate(localFrame, [0, 5], [1, -1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const renderFace = () => {
    // Eyes
    const renderEyes = () => {
      if (expression === "alarmed") {
        return (
          <g id="eyes" fill="#17181A">
            <g transform={`translate(287 155) scale(1 ${blinkScaleY}) translate(-287 -155)`}>
              <ellipse cx="287" cy="155" rx="8.8" ry="15.8" />
              <circle cx="289" cy="150" r="2.6" fill="#FFFFFF" />
            </g>
            <g transform={`translate(337 152) scale(1 ${blinkScaleY}) translate(-337 -152)`}>
              <ellipse cx="337" cy="152" rx="8.2" ry="15.2" />
              <circle cx="339" cy="147" r="2.5" fill="#FFFFFF" />
            </g>
          </g>
        );
      }

      if (expression === "skeptical") {
        return (
          <g id="eyes" fill="#17181A">
            <g transform={`translate(287 156) scale(1 ${blinkScaleY * 0.72}) translate(-287 -156)`}>
              <ellipse cx="287" cy="156" rx="7.2" ry="11.5" />
            </g>
            <g transform={`translate(337 152) scale(1 ${blinkScaleY}) translate(-337 -152)`}>
              <ellipse cx="337" cy="152" rx="6.8" ry="12.2" />
            </g>
          </g>
        );
      }

      // Default / neutral / curious / knowing (exact reference geometry)
      return (
        <g id="eyes" fill="#17181A">
          <g transform={`translate(287 155) scale(1 ${blinkScaleY}) translate(-287 -155)`}>
            <ellipse cx="287" cy="155" rx="7.2" ry="12.5" />
          </g>
          <g transform={`translate(337 152) scale(1 ${blinkScaleY}) translate(-337 -152)`}>
            <ellipse cx="337" cy="152" rx="6.6" ry="11.8" />
          </g>
        </g>
      );
    };

    // Eyebrows
    const renderEyebrows = () => {
      if (expression === "neutral") {
        return (
          <g id="eyebrows" fill="#17181A">
            <path d="M 266,130 C 276,125 289,125 299,128 C 303,129 302,134 297,133 C 288,131 278,131 269,135 C 266,136 263,132 266,130 Z" />
            <path d="M 323,126 C 333,122 345,123 354,127 C 357,129 355,134 351,132 C 343,129 334,128 326,131 C 322,133 320,128 323,126 Z" />
          </g>
        );
      }

      if (expression === "skeptical") {
        return (
          <g id="eyebrows" fill="#17181A">
            <path d="M 263,136 C 274,134 288,134 301,136 C 304,137 303,142 299,142 C 287,140 275,140 265,142 C 261,142 260,137 263,136 Z" />
            <path d="M 320,113 C 331,103 346,105 356,115 C 358,118 354,122 351,119 C 344,112 334,111 325,118 C 321,121 317,116 320,113 Z" />
          </g>
        );
      }

      if (expression === "alarmed") {
        return (
          <g id="eyebrows" fill="#17181A">
            <path d="M 262,124 C 272,115 285,110 298,108 C 302,108 303,114 298,115 C 287,117 276,121 267,128 C 264,131 260,127 262,124 Z" />
            <path d="M 323,106 C 335,107 347,112 355,120 C 358,123 354,127 350,124 C 343,118 334,114 323,113 C 319,113 319,106 323,106 Z" />
          </g>
        );
      }

      if (expression === "knowing") {
        return (
          <g id="eyebrows" fill="#17181A">
            <path d="M 265,126 C 275,119 288,118 299,122 C 303,124 301,129 296,128 C 287,125 277,125 268,131 C 265,133 262,129 265,126 Z" />
            <path d="M 322,120 C 332,115 344,115 353,121 C 356,123 353,128 350,126 C 342,122 333,121 325,126 C 322,128 319,122 322,120 Z" />
          </g>
        );
      }

      // 'curious' (exact reference SVG paths)
      return (
        <g id="eyebrows" fill="#17181A">
          <path d="M 262,132 C 271,122 285,119 299,123 C 303,124 302,130 297,129 C 285,126 274,128 265,135 C 262,137 259,134 262,132 Z" />
          <path d="M 322,115 C 332,107 345,109 354,118 C 356,120 353,124 350,122 C 343,116 334,115 326,121 C 322,124 319,118 322,115 Z" />
        </g>
      );
    };

    // Mouth
    const renderMouth = () => {
      if (isSpeaking && speechLevel > 0.18) {
        const isWide = speechLevel >= 0.55;
        const rx = isWide ? 8 + speechLevel * 2.2 : 8.5;
        const ry = isWide
          ? 5.5 + speechLevel * 6.5
          : 3.2 + speechLevel * 5.2;
        return (
          <g id="mouth">
            <ellipse cx="315" cy="193" rx={rx} ry={ry} fill="#17181A" />
            {isWide && (
              <ellipse
                cx="315"
                cy={193 + ry * 0.45}
                rx={rx * 0.58}
                ry={ry * 0.34}
                fill="#8E1838"
              />
            )}
          </g>
        );
      }

      if (expression === "alarmed") {
        return (
          <g id="mouth">
            <ellipse
              cx="315"
              cy="194"
              rx="8.5"
              ry="11.5"
              fill="#17181A"
            />
          </g>
        );
      }

      if (expression === "skeptical") {
        return (
          <g id="mouth">
            <path
              d="M 297,192 Q 314,189 331,194"
              fill="none"
              stroke="#17181A"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </g>
        );
      }

      if (expression === "neutral") {
        return (
          <g id="mouth">
            <path
              d="M 299,191 Q 315,195 330,190"
              fill="none"
              stroke="#17181A"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </g>
        );
      }

      if (expression === "knowing") {
        return (
          <g id="mouth">
            <path
              d="M 297,191 Q 317,203 336,184"
              fill="none"
              stroke="#17181A"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </g>
        );
      }

      // 'curious' (exact reference SVG path)
      return (
        <g id="mouth">
          <path
            d="M 298,191 Q 315,200 332,186"
            fill="none"
            stroke="#17181A"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </g>
      );
    };

    return (
      <g id="faceGroup">
        {renderEyes()}
        {renderEyebrows()}
        {renderMouth()}
      </g>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 300,
        height: 390,
        transformOrigin: "58.4% 88.5%",
        transform: `translate(-58.4%, -88.5%) translateY(${entranceTranslateY}px) scale(${scale * entranceScaleX * exitScale * (flipX ? -1 : 1)}, ${scale * entranceScaleY * exitScale})`,
        opacity: entranceOpacity * exitOpacity,
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <svg
        width={300}
        height={390}
        viewBox="0 0 500 650"
        overflow="visible"
      >
        {stickerOutline && (
          <defs>
            <filter
              id={stickerFilterId}
              x="-35%"
              y="-30%"
              width="170%"
              height="160%"
            >
              {/* Dilate entire articulated silhouette */}
              <feMorphology
                in="SourceAlpha"
                operator="dilate"
                radius="9"
                result="dilated"
              />
              {/* Warm off-white paper cutout border */}
              <feFlood floodColor="#F4EFE6" result="paperColor" />
              <feComposite
                in="paperColor"
                in2="dilated"
                operator="in"
                result="stickerOutline"
              />
              {/* Soft drop shadow behind the cutout */}
              <feGaussianBlur in="dilated" stdDeviation="10" result="blur" />
              <feOffset in="blur" dx="0" dy="10" result="offsetBlur" />
              <feFlood
                floodColor="#000000"
                floodOpacity="0.68"
                result="shadowColor"
              />
              <feComposite
                in="shadowColor"
                in2="offsetBlur"
                operator="in"
                result="dropShadow"
              />
              <feMerge>
                <feMergeNode in="dropShadow" />
                <feMergeNode in="stickerOutline" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        )}

        {/* Optional ground shadow (hidden by default when stickerOutline is active) */}
        {renderGroundShadow && (
          <g id="shadow">
            <ellipse
              cx="292"
              cy="576"
              rx="92"
              ry="20"
              fill="#C7D0DB"
              opacity="0.6"
            />
          </g>
        )}

        {/* Articulated Character Rig */}
        <g
          id="stickman-rig"
          filter={stickerOutline ? `url(#${stickerFilterId})` : undefined}
        >
          {/* Legs Group (grounded at hip/feet) */}
          <g
            id="legsGroup"
            fill="none"
            stroke="#17181A"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g id="leg-left">
              <path d="M 292,412 C 275,463 264,517 258,571 L 228,574" />
            </g>
            <g id="leg-right">
              <path d="M 292,412 C 312,460 321,513 324,567 L 356,570" />
            </g>
          </g>

          {/* Upper Body Group (pivots at hip 292, 412 with breathing & torso lean) */}
          <g
            id="upperBodyGroup"
            transform={`translate(0 ${breatheY}) rotate(${rig.torsoRot} 292 412)`}
          >
            {/* Scarf Tail Group (pivots at neck wrap exit 268, 290) */}
            <g
              id="scarfTailGroup"
              transform={`translate(268 290) rotate(${scarfFlutter}) skewX(${scarfSkew}) translate(-268 -290)`}
            >
              <path
                d="M 254,284 C 228,328 192,338 154,340 C 116,342 88,365 76,401 L 114,426 C 128,390 156,374 194,372 C 236,370 264,340 284,298 Z"
                fill="#C4254E"
              />
              <path
                d="M 284,298 C 264,340 236,370 194,372 C 177,373 162,376 149,383 C 172,367 198,361 225,351 C 249,341 267,319 277,294 Z"
                fill="#8E1838"
              />
              <path
                d="M 176,365 C 208,356 238,342 260,309"
                fill="none"
                stroke="#17181A"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 254,284 C 228,328 192,338 154,340 C 116,342 88,365 76,401 L 114,426 C 128,390 156,374 194,372 C 236,370 264,340 284,298 Z"
                fill="none"
                stroke="#17181A"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Torso */}
            <g id="torso">
              <path
                d="M 288,284 C 287,328 291,372 292,412"
                fill="none"
                stroke="#17181A"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </g>

            {/* Left Arm + Mitten Group (pivots at left shoulder 277, 294) */}
            <g
              id="leftArmGroup"
              transform={`rotate(${rig.leftArmRot + armSway} 277 294)`}
            >
              <g id="arm-left">
                <path
                  d="M 277,294 C 253,328 242,370 237,412"
                  fill="none"
                  stroke="#17181A"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </g>
              <g
                id="glove-left"
                transform={`translate(237 414) scale(${leftMittenScaleX} 1) translate(-237 -414)`}
              >
                <path
                  d="M 223,421 C 209,442 210,469 232,473 C 245,475 253,467 254,454 C 265,460 273,449 267,437 C 263,429 256,423 250,419 Z"
                  fill="#CFD6DC"
                />
                <path
                  d="M 222,465 C 232,473 247,472 253,460 L 254,454 C 263,458 270,450 266,440 C 264,446 257,448 251,444 C 248,457 237,466 222,465 Z"
                  fill="#9DA7AE"
                />
                <path
                  d="M 223,421 C 209,442 210,469 232,473 C 245,475 253,467 254,454 C 265,460 273,449 267,437 C 263,429 256,423 250,419 Z"
                  fill="none"
                  stroke="#17181A"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 222,407 C 232,404 244,405 253,410 C 258,413 257,423 250,424 C 240,426 229,425 220,421 C 215,418 216,409 222,407 Z"
                  fill="#9DA7AE"
                  stroke="#17181A"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Right Arm + Mitten Group (pivots at right shoulder 299, 294) */}
            <g
              id="rightArmGroup"
              transform={`rotate(${rig.rightArmRot - armSway} 299 294)`}
            >
              <g id="arm-right">
                <path
                  d="M 299,294 C 324,326 339,363 348,404"
                  fill="none"
                  stroke="#17181A"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </g>
              <g
                id="glove-right"
                transform={`translate(348 407) scale(${rightMittenScaleX} 1) translate(-348 -407)`}
              >
                <path
                  d="M 338,414 C 331,419 325,425 322,433 C 317,444 325,454 335,448 C 336,462 346,472 361,468 C 381,462 381,435 365,411 Z"
                  fill="#CFD6DC"
                />
                <path
                  d="M 365,411 C 377,433 377,457 360,465 C 350,469 341,465 337,458 C 348,463 362,457 366,443 C 368,433 366,422 361,413 Z"
                  fill="#9DA7AE"
                />
                <path
                  d="M 338,414 C 331,419 325,425 322,433 C 317,444 325,454 335,448 C 336,462 346,472 361,468 C 381,462 381,435 365,411 Z"
                  fill="none"
                  stroke="#17181A"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 334,404 C 343,398 355,395 364,398 C 370,400 370,410 364,413 C 355,417 344,420 335,417 C 329,415 328,407 334,404 Z"
                  fill="#9DA7AE"
                  stroke="#17181A"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Head Group (pivots at neck/collar center 290, 260) */}
            <g
              id="headGroup"
              transform={`rotate(${rig.headTilt + headBob} 290 260)`}
            >
              <ellipse cx="290" cy="158" rx="95" ry="100" fill="#FFFFFF" />
              <path
                d="M 359.87,90.25 A 95.0,100.0 0 0,1 228.92,234.59 A 99.0,104.0 0 0,0 359.87,90.25 Z"
                fill="#C7D0DB"
              />
              <ellipse
                cx="290"
                cy="158"
                rx="95"
                ry="100"
                fill="none"
                stroke="#17181A"
                strokeWidth="8"
              />
              {renderFace()}
            </g>

            {/* Double-Wrapped Crimson Scarf Collar */}
            <g id="scarf-collar">
              <path
                d="M 230,268 C 221,284 228,299 246,304 C 276,312 308,312 336,302 C 352,296 358,280 349,266 C 324,278 258,278 230,268 Z"
                fill="#C4254E"
              />
              <path
                d="M 234,293 C 246,303 268,308 293,308 C 321,308 342,299 351,286 C 350,280 347,276 344,275 C 337,290 315,299 289,299 C 266,299 247,296 234,293 Z"
                fill="#8E1838"
              />
              <path
                d="M 230,268 C 221,284 228,299 246,304 C 276,312 308,312 336,302 C 352,296 358,280 349,266 C 324,278 258,278 230,268 Z"
                fill="none"
                stroke="#17181A"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M 224,239 C 214,254 220,273 240,280 C 272,291 312,290 342,278 C 360,270 366,251 355,237 C 336,252 314,260 290,260 C 266,260 242,252 224,239 Z"
                fill="#C4254E"
              />
              <path
                d="M 231,272 C 247,282 271,288 297,287 C 324,286 346,277 356,262 C 358,255 357,249 354,244 C 345,261 323,274 293,276 C 269,278 247,276 231,272 Z"
                fill="#8E1838"
              />
              <path
                d="M 312,268 C 327,264 340,257 349,249"
                fill="none"
                stroke="#17181A"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 224,239 C 214,254 220,273 240,280 C 272,291 312,290 342,278 C 360,270 366,251 355,237 C 336,252 314,260 290,260 C 266,260 242,252 224,239 Z"
                fill="none"
                stroke="#17181A"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};
