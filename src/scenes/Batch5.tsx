import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { evolvePath } from "@remotion/paths";
import {
  CorkboardWorld,
  EvidenceCard,
  RedString,
  Stickman,
  getEvidenceCardPinAnchor,
  type StickmanExpression,
  type StickmanPose,
} from "../components/core";
import {
  AlertPortalLinks,
  FccReportCover,
  RedesignedDualPortal,
  ViralDropdownMyth,
} from "../components/ui-docs";
import { FiveDominoCascade } from "../components/vectors";

export const BATCH5_DURATION = 3919;

// ==================== ENTRY HANDOFF ANCHORS (EXACT MATCH TO BATCH 4 EXIT) ====================
const UI_06_LAYOUT = { x: 420, y: 2420, rawWidth: 640, scale: 1.04 }; // 666x480
const PHOTO_09_CARD = { x: 1170, y: 2450, width: 380, height: 410, rotation: 2.0 };

// ==================== SPATIALLY SEPARATED POCKET LAYOUT (OPACITY 1) ====================
// S33 Part A (North): DOC_02 cover (scaled to ~1088px wide, 72% 1080p height at zoom 1.08)
const DOC_02_COVER_LAYOUT = { x: 696, y: 1120, rawWidth: 680, scale: 1.6 }; // 1088x720 centered 1240,1480
// S34 (South): UI_01 production wall (scaled to ~1082px wide)
const UI_01_S34_LAYOUT = { x: 340, y: 3760, rawWidth: 820, scale: 1.32 }; // 1082x780 centered 881,4150
// S35 (East): DOC_02 findings + VEC_07 cascade (scaled 1.45x with 95px gap)
const DOC_02_FINDINGS_LAYOUT = { x: 2540, y: 3760, rawWidth: 680, scale: 0.96 }; // 653x610
const VEC_07_CASCADE_LAYOUT = { x: 3288, y: 3795, rawWidth: 920, scale: 1.18 }; // 1086x543
// S36-S37 (Zona 7 Center): PHOTO_10 + UI_07 (959px wide, 95px gap) + VEC_07 locked-circuit
const PHOTO_10_CARD = { x: 2360, y: 1635, width: 380, height: 410, rotation: -1.6 }; // centered 2550,1840
const UI_07_LAYOUT = { x: 2835, y: 1600, rawWidth: 940, scale: 1.02 }; // 959x492 centered 3315,1846
const VEC_07_LOCKED_LAYOUT = { x: 4165, y: 1608, rawWidth: 920, scale: 1.18 }; // 1086x543 centered 4708,1880
// S38 (Upper Center): Scapegoat note (scaled to ~1036px wide)
const SCAPEGOAT_LAYOUT = { x: 2562, y: 714, rawWidth: 560, scale: 1.85 }; // 1036x333 centered 3080,880

// Polaroid-only rotated pin-head anchors
const PIN_PHOTO_09 = getEvidenceCardPinAnchor(PHOTO_09_CARD);
const PIN_PHOTO_10 = getEvidenceCardPinAnchor(PHOTO_10_CARD);

// ==================== CAMERA CONTINUITY (ENTRY 1120,2660 -> EXIT 2950,1900 ZOOM 0.42) ====================
const CAMERA_FRAMES = [
  0, 15, 75, 240, 295, 437, 505, 899, 965, 1454, 1560, 2137, 2205, 2520, 2595,
  2905, 2985, 3360, 3870, 3918,
];

const CAMERA_X_VALUES = [
  1120, 1120, 1240, 1240, 985, 985, 1100, 1100, 3457, 3457, 3077, 3077, 3315,
  3315, 4708, 4708, 3080, 3080, 2950, 2950,
];

const CAMERA_Y_VALUES = [
  2660, 2660, 1480, 1480, 2650, 2650, 4150, 4150, 4065, 4065, 1855, 1855, 1846,
  1846, 1880, 1880, 880, 880, 1900, 1900,
];

const CAMERA_ZOOM_VALUES = [
  1.06, 1.06, 1.08, 1.08, 1.24, 1.24, 1.04, 1.04, 0.92, 0.92, 1.04, 1.04, 1.24,
  1.24, 1.4, 1.4, 1.28, 1.28, 0.42, 0.42,
];

const CAMERA_ROTATE_VALUES = [
  -0.7, -0.7, 0.3, 0.3, -0.4, -0.4, -0.5, -0.5, 0.3, 0.3, -0.4, -0.4, 0.3, 0.3,
  0.2, 0.2, 0, 0, 0, 0,
];

interface BoardMountProps {
  x: number;
  y: number;
  rawWidth: number;
  scale?: number;
  rotation?: number;
  appearFrame: number;
  entrance?: "pin-drop" | "slide-in" | "none";
  zIndex?: number;
  children: React.ReactNode;
}

const BoardMount: React.FC<BoardMountProps> = ({
  x,
  y,
  rawWidth,
  scale = 1,
  rotation = 0,
  appearFrame,
  entrance = "pin-drop",
  zIndex = 6,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - appearFrame;
  if (localFrame < 0) {
    return null;
  }

  let dx = 0;
  let dy = 0;
  let dRot = 0;
  let dScale = 1;
  let opacity = 1;

  if (entrance === "pin-drop") {
    const s = spring({
      frame: localFrame,
      fps,
      config: { damping: 14, stiffness: 185, mass: 0.85 },
    });
    dy = interpolate(s, [0, 1], [-34, 0]);
    dScale = interpolate(s, [0, 1], [1.1, 1]);
    dRot = interpolate(s, [0, 1], [-3, 0]);
    opacity = interpolate(localFrame, [0, 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (entrance === "slide-in") {
    const s = spring({
      frame: localFrame,
      fps,
      config: { damping: 16, stiffness: 155, mass: 0.9 },
    });
    dx = interpolate(s, [0, 1], [110, 0]);
    dy = interpolate(s, [0, 1], [24, 0]);
    dRot = interpolate(s, [0, 1], [4, 0]);
    opacity = interpolate(localFrame, [0, 7], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const scaledWidth = rawWidth * scale;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: scaledWidth,
        zIndex,
        opacity,
        transformOrigin: "top center",
        transform: `translate(${dx}px, ${dy}px) rotate(${rotation + dRot}deg) scale(${dScale})`,
      }}
    >
      <div
        style={{
          width: rawWidth,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
};

const TapeTag: React.FC<{
  text: string;
  appearFrame: number;
  accent?: string;
}> = ({ text, appearFrame, accent = "#F59E0B" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearFrame) {
    return null;
  }

  const s = spring({
    frame: frame - appearFrame,
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#1E293B",
        border: `1.5px solid ${accent}`,
        color: "#F8FAFC",
        padding: "8px 16px",
        fontFamily: "monospace",
        fontSize: 14,
        fontWeight: 800,
        letterSpacing: "0.07em",
        boxShadow: "0 10px 22px rgba(0, 0, 0, 0.5)",
        display: "inline-block",
        transform: `scale(${interpolate(s, [0, 1], [1.08, 1])})`,
        opacity: interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      {text}
    </div>
  );
};

const ScapegoatCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [100, 115], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bullet1Spring =
    frame >= 170
      ? spring({
          frame: frame - 170,
          fps,
          config: { damping: 15, stiffness: 210, mass: 0.7 },
        })
      : 0;

  const bullet2Spring =
    frame >= 220
      ? spring({
          frame: frame - 220,
          fps,
          config: { damping: 15, stiffness: 210, mass: 0.7 },
        })
      : 0;

  const slashProgress = interpolate(frame, [275, 305], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const slashPath = "M 18 148 L 538 76";
  const evolvedSlash = evolvePath(slashProgress, slashPath);

  return (
    <div
      style={{
        position: "relative",
        width: 560,
        backgroundColor: "#0F172A",
        border: "2px solid #475569",
        borderRadius: 10,
        padding: "24px 28px 28px",
        boxShadow: "0 22px 48px rgba(0, 0, 0, 0.65)",
        color: "#F8FAFC",
        fontFamily: "monospace",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: "#F59E0B",
          marginBottom: 18,
          borderBottom: "1px solid #334155",
          paddingBottom: 10,
          opacity: headerOpacity,
        }}
      >
        THE EASY SCAPEGOAT
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: "0.04em",
        }}
      >
        <div
          style={{
            opacity: bullet1Spring * (slashProgress > 0.5 ? 0.45 : 1),
            transform: `translateX(${interpolate(bullet1Spring, [0, 1], [-16, 0])}px)`,
          }}
        >
          • ONE DISTRACTED WORKER
        </div>
        <div
          style={{
            opacity: bullet2Spring * (slashProgress > 0.5 ? 0.45 : 1),
            transform: `translateX(${interpolate(bullet2Spring, [0, 1], [-16, 0])}px)`,
          }}
        >
          • ONE CARELESS MOUSE CLICK
        </div>
      </div>

      {slashProgress > 0 && (
        <svg
          width={560}
          height={180}
          viewBox="0 0 560 180"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          <path
            d={slashPath}
            fill="none"
            stroke="#E11D48"
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray={evolvedSlash.strokeDasharray}
            strokeDashoffset={evolvedSlash.strokeDashoffset}
          />
        </svg>
      )}
    </div>
  );
};

interface StickmanOverlayProps {
  pose: StickmanPose;
  expression: StickmanExpression;
  appearFrame?: number;
  exitFrame?: number;
  isSpeaking?: boolean;
  side?: "left" | "right";
  opacity?: number;
}

const StickmanOverlay: React.FC<StickmanOverlayProps> = ({
  pose,
  expression,
  appearFrame = 0,
  exitFrame,
  isSpeaking = true,
  side = "left",
  opacity = 1,
}) => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40, opacity }}>
    <Stickman
      x={side === "left" ? 150 : 1770}
      y={1045}
      scale={0.86}
      flipX={side === "right"}
      pose={pose}
      expression={expression}
      appearFrame={appearFrame}
      exitFrame={exitFrame}
      isSpeaking={isSpeaking}
    />
  </AbsoluteFill>
);

const SAFE_SFX_CUES: Array<{ file: string; frame: number; volume?: number }> = [
  { file: "paper_slide.mp3", frame: 25 },
  { file: "stamp_slam.mp3", frame: 345 },
  { file: "paper_slide.mp3", frame: 445 },
  { file: "low_boom.mp3", frame: 1410 },
  { file: "pin_drop.mp3", frame: 1530 },
  { file: "string_pull.mp3", frame: 1545 },
  { file: "paper_slide.mp3", frame: 1760 },
  { file: "mouse_click.mp3", frame: 1875 },
  { file: "mouse_click.mp3", frame: 1995 },
  { file: "mouse_click.mp3", frame: 2285 },
  { file: "paper_slide.mp3", frame: 2525 },
  { file: "paper_slide.mp3", frame: 2945 },
  { file: "low_boom.mp3", frame: 3220 },
  { file: "string_pull.mp3", frame: 3370, volume: 0.15 },
  { file: "low_boom.mp3", frame: 3735 },
  // Optional SFX pending in public/sfx/: mechanical_clunk.mp3 @ 595, 1005, 1100, 1200, 1325, 1390, 2155, 2620, 2695, 2770
];

/**
 * Batch 5 (Local 0 -> 3919 / Global 15041 -> 18960):
 * FCC Audit, Five Dominoes, System Overhaul & Grand Finale (Scenes S33-S39).
 */
export const Batch5: React.FC = () => {
  const frame = useCurrentFrame();

  const camEase = Easing.inOut(Easing.cubic);
  const cameraX = interpolate(frame, CAMERA_FRAMES, CAMERA_X_VALUES, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: camEase,
  });
  const cameraY = interpolate(frame, CAMERA_FRAMES, CAMERA_Y_VALUES, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: camEase,
  });
  const zoom = interpolate(frame, CAMERA_FRAMES, CAMERA_ZOOM_VALUES, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: camEase,
  });
  const rotateDeg = interpolate(frame, CAMERA_FRAMES, CAMERA_ROTATE_VALUES, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: camEase,
  });

  // S39 crimson border pulse on UI_06 & UI_07 around local 3735
  const s39BorderPulse =
    frame >= 3725 && frame <= 3810
      ? interpolate(frame, [3725, 3750, 3785, 3810], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // S39 Stickman gentle exit fade over 3815 -> 3840
  const s39StickmanOpacity = interpolate(frame, [3815, 3840], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Final 30-frame outro fade-to-black curtain (3889 -> 3919)
  const outroFade = interpolate(frame, [3889, 3919], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const s38Pose: StickmanPose = frame >= 3190 ? "thinking" : "idle";

  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <CorkboardWorld
        cameraX={cameraX}
        cameraY={cameraY}
        zoom={zoom}
        rotateDeg={rotateDeg}
        handheldDrift={{ amplitudePx: 3.5, amplitudeDeg: 0.14, speed: 0.6 }}
      >
        {/* ==================== ENTRY HANDOFF ANCHORS (PERSISTENT OPACITY 1) ==================== */}
        <EvidenceCard
          {...PHOTO_09_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_9.png"
          title="PRESS BRIEFING"
          subtitle="STATE OFFICIALS SHARE SCREENSHOT"
          entrance="none"
          appearFrame={0}
        />

        <Sequence durationInFrames={BATCH5_DURATION} layout="none">
          <BoardMount
            {...UI_06_LAYOUT}
            rotation={-0.6}
            appearFrame={0}
            entrance="none"
            zIndex={8}
          >
            <div
              style={{
                position: "relative",
                boxShadow:
                  s39BorderPulse > 0
                    ? `0 0 0 4px rgba(225, 29, 72, ${s39BorderPulse}), 0 0 36px rgba(225, 29, 72, ${s39BorderPulse * 0.6})`
                    : undefined,
                borderRadius: 8,
              }}
            >
              <ViralDropdownMyth
                stampTriggerFrame={345}
                width={UI_06_LAYOUT.rawWidth}
              />
              <div
                style={{
                  position: "absolute",
                  top: -22,
                  right: 14,
                  zIndex: 20,
                }}
              >
                <TapeTag
                  text="VIRAL AROUND THE WORLD"
                  appearFrame={-20}
                  accent="#F59E0B"
                />
              </div>
            </div>
          </BoardMount>
        </Sequence>

        {/* ==================== S33 PART A (NORTH): DOC_02 COVER ==================== */}
        <Sequence from={25} durationInFrames={BATCH5_DURATION - 25} layout="none">
          <BoardMount
            {...DOC_02_COVER_LAYOUT}
            rotation={0.4}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={7}
          >
            <FccReportCover view="cover" width={DOC_02_COVER_LAYOUT.rawWidth} />
          </BoardMount>
        </Sequence>

        {/* ==================== S34 (SOUTH): UI_01 PRODUCTION WALL ==================== */}
        <Sequence from={445} durationInFrames={BATCH5_DURATION - 445} layout="none">
          <BoardMount
            {...UI_01_S34_LAYOUT}
            rotation={-0.5}
            appearFrame={0}
            entrance="slide-in"
            zIndex={7}
          >
            <div style={{ position: "relative" }}>
              <AlertPortalLinks
                showCursor={false}
                scanWallFrame={150}
                highlightPairFrame={180}
                clickFrame={99999}
                width={UI_01_S34_LAYOUT.rawWidth}
              />
              <div
                style={{
                  position: "absolute",
                  top: -26,
                  left: 14,
                  zIndex: 20,
                }}
              >
                <TapeTag
                  text="ACTUAL PRODUCTION SCREEN — WALL OF PLAIN LINKS"
                  appearFrame={0}
                  accent="#E11D48"
                />
              </div>
            </div>
          </BoardMount>
        </Sequence>

        <Sequence from={555} durationInFrames={BATCH5_DURATION - 555} layout="none">
          <BoardMount
            x={1522}
            y={4060}
            rawWidth={340}
            scale={1}
            rotation={0.5}
            appearFrame={0}
            entrance="none"
            zIndex={9}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <TapeTag
                text="DENSE WALL OF IDENTICAL TEXT LINKS"
                appearFrame={0}
                accent="#F59E0B"
              />
              <TapeTag
                text="ZERO VISUAL DISTINCTION: DRILL VS. LIVE"
                appearFrame={95}
                accent="#E11D48"
              />
            </div>
          </BoardMount>
        </Sequence>

        {/* ==================== S35 (EAST): DOC_02 FINDINGS + VEC_07 CASCADE ==================== */}
        <Sequence from={890} durationInFrames={BATCH5_DURATION - 890} layout="none">
          <BoardMount
            {...DOC_02_FINDINGS_LAYOUT}
            rotation={-0.4}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={7}
          >
            <FccReportCover
              view="findings"
              findingFrames={[100, 195, 295, 420, 485]}
              width={DOC_02_FINDINGS_LAYOUT.rawWidth}
            />
          </BoardMount>

          <BoardMount
            {...VEC_07_CASCADE_LAYOUT}
            rotation={0.4}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={7}
          >
            <FiveDominoCascade
              mode="cascade"
              triggerFrames={[115, 210, 310, 435, 500]}
              width={VEC_07_CASCADE_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* ==================== S36-S37 (ZONA 7): PHOTO_10 + UI_07 + VEC_07 LOCKED ==================== */}
        <Sequence from={1530} durationInFrames={BATCH5_DURATION - 1530} layout="none">
          <EvidenceCard
            {...PHOTO_10_CARD}
            variant="polaroid"
            assetSrc="assets/PHOTO_10.jpg"
            title="TWO-PERSON RULE"
            subtitle="MANDATORY VERIFICATION"
            entrance="pin-drop"
            appearFrame={0}
          />
        </Sequence>

        <Sequence from={1760} durationInFrames={BATCH5_DURATION - 1760} layout="none">
          <BoardMount
            {...UI_07_LAYOUT}
            rotation={0.3}
            appearFrame={0}
            entrance="slide-in"
            zIndex={8}
          >
            <div
              style={{
                position: "relative",
                boxShadow:
                  s39BorderPulse > 0
                    ? `0 0 0 4px rgba(225, 29, 72, ${s39BorderPulse}), 0 0 36px rgba(225, 29, 72, ${s39BorderPulse * 0.6})`
                    : undefined,
                borderRadius: 12,
              }}
            >
              <RedesignedDualPortal
                coSign1Frame={115}
                coSign2Frame={235}
                lockDividerFrame={395}
                retractHighlightFrame={525}
                width={UI_07_LAYOUT.rawWidth}
              />
            </div>
          </BoardMount>
        </Sequence>

        <Sequence from={2525} durationInFrames={BATCH5_DURATION - 2525} layout="none">
          <BoardMount
            {...VEC_07_LOCKED_LAYOUT}
            rotation={0.2}
            appearFrame={0}
            entrance="slide-in"
            zIndex={7}
          >
            <FiveDominoCascade
              mode="locked-circuit"
              triggerFrames={[95, 170, 245, 245, 245]}
              width={VEC_07_LOCKED_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* ==================== S38 (UPPER CENTER): SCAPEGOAT NOTE ==================== */}
        <Sequence from={2945} durationInFrames={BATCH5_DURATION - 2945} layout="none">
          <BoardMount
            {...SCAPEGOAT_LAYOUT}
            rotation={-0.4}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={9}
          >
            <ScapegoatCard />
          </BoardMount>
        </Sequence>

        {/* ==================== POLAROID-TO-POLAROID RED STRING ONLY ==================== */}
        <RedString
          from={PIN_PHOTO_09}
          to={PIN_PHOTO_10}
          startFrame={1545}
          durationInFrames={55}
          sag={95}
        />
      </CorkboardWorld>

      {/* ==================== SCENE-LOCKED STICKMAN OVERLAYS ==================== */}
      <Sequence durationInFrames={40} name="S32_Exit_Stickman_Handoff">
        <StickmanOverlay
          side="right"
          pose="explaining"
          expression="skeptical"
          appearFrame={-60}
          exitFrame={16}
          isSpeaking={false}
        />
      </Sequence>

      <Sequence from={75} durationInFrames={165} name="S33_FccTwist_Stickman">
        <StickmanOverlay
          side="left"
          pose="explaining"
          expression="knowing"
          appearFrame={0}
          exitFrame={155}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={945} durationInFrames={500} name="S35_FiveFindings_Stickman">
        <StickmanOverlay
          side="left"
          pose="pointing_right"
          expression="curious"
          appearFrame={0}
          exitFrame={490}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={1670} durationInFrames={450} name="S36_TwoPersonRule_Stickman">
        <StickmanOverlay
          side="left"
          pose="pointing_left"
          expression="curious"
          appearFrame={0}
          exitFrame={440}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={2930} durationInFrames={421} name="S38_Scapegoat_Stickman">
        <StickmanOverlay
          side="left"
          pose={s38Pose}
          expression="neutral"
          appearFrame={0}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={3351} durationInFrames={490} name="S39_GrandPullOut_Stickman">
        <StickmanOverlay
          side="left"
          pose="idle"
          expression="neutral"
          appearFrame={-30}
          isSpeaking={frame < 3815}
          opacity={s39StickmanOpacity}
        />
      </Sequence>

      {/* ==================== SAFE SFX TRACKS ==================== */}
      {SAFE_SFX_CUES.map((cue, idx) => (
        <Sequence
          key={`${cue.file}-${cue.frame}-${idx}`}
          from={cue.frame}
          durationInFrames={90}
        >
          <Audio src={staticFile(`sfx/${cue.file}`)} volume={cue.volume ?? 0.25} />
        </Sequence>
      ))}

      {/* ==================== FINAL 30-FRAME OUTRO FADE-TO-BLACK ==================== */}
      {outroFade > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#0B0A09",
            opacity: outroFade,
            pointerEvents: "none",
            zIndex: 100,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
