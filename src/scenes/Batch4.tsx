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
import {
  CorkboardWorld,
  EvidenceCard,
  Stickman,
  type StickmanExpression,
  type StickmanPose,
} from "../components/core";
import {
  OneWayDashboard,
  PhoneWeaAlert,
  SocialMediaPost,
  ViralDropdownMyth,
} from "../components/ui-docs";
import {
  HydrantOneWayFlow,
  ThirtyEightMinuteTimeline,
} from "../components/vectors";

export const BATCH4_DURATION = 3715;

// ==================== BATCH 3 EXIT CARRYOVER (SEAMLESS HANDOFF AT FRAME 0) ====================
const ZONA5_VEC_06_CARRYOVER = { x: 2931, y: 2595, rawWidth: 940, scale: 1.38 };

// ==================== NON-OVERLAPPING PERSISTENT BOARD LAYOUT (MIN 180PX GAP) ====================
const UI_04_LAYOUT = { x: 1860, y: 2540, rawWidth: 820, scale: 1.2 }; // 984x595
const VEC_05_LAYOUT = { x: 1900, y: 3340, rawWidth: 920, scale: 1.16 }; // 1067x580
const VEC_06_S29_LAYOUT = { x: 1880, y: 4470, rawWidth: 940, scale: 1.12 }; // 1053x435
const UI_05_LAYOUT = { x: 260, y: 3420, rawWidth: 700, scale: 1.38 }; // 966x625
const UI_03_S31_LAYOUT = { x: 640, y: 1420, rawWidth: 410, scale: 1.08 }; // 443x700
const VEC_06_S31_LAYOUT = { x: 1240, y: 1560, rawWidth: 940, scale: 1.08 }; // 1015x419
const UI_06_LAYOUT = { x: 420, y: 2420, rawWidth: 640, scale: 1.04 }; // 666x480
const PHOTO_09_CARD = { x: 1170, y: 2450, width: 380, height: 410, rotation: 2.0 };

// ==================== CAMERA CONTINUITY (ENTRY 3580,2880 -> EXIT 1120,2660) ====================
const CAMERA_FRAMES = [
  0, 85, 674, 860, 945, 1318, 1390, 1874, 1955, 2576, 2655, 3168, 3260, 3714,
];

const CAMERA_X_VALUES = [
  3580, 2152, 2152, 2152, 2433, 2433, 2480, 2480, 1000, 1000, 1448, 1448, 1120,
  1120,
];

const CAMERA_Y_VALUES = [
  2880, 2840, 2840, 2840, 3630, 3630, 4490, 4490, 3720, 3720, 1770, 1770, 2660,
  2660,
];

const CAMERA_ZOOM_VALUES = [
  1.04, 1.04, 1.04, 1.04, 1.32, 1.32, 0.96, 0.96, 0.96, 0.96, 0.94, 0.94, 1.06,
  1.06,
];

const CAMERA_ROTATE_VALUES = [
  0.6, -0.5, -0.5, -0.5, 0.7, 0.7, -0.4, -0.4, 0.6, 0.6, 0, 0, -0.7, -0.7,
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

interface StickmanOverlayProps {
  side?: "left" | "right";
  pose: StickmanPose;
  expression: StickmanExpression;
  appearFrame?: number;
  exitFrame?: number;
  isSpeaking?: boolean;
}

const StickmanOverlay: React.FC<StickmanOverlayProps> = ({
  side = "left",
  pose,
  expression,
  appearFrame = 0,
  exitFrame,
  isSpeaking = true,
}) => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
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
  { file: "paper_slide.mp3", frame: 15 },
  { file: "paper_slide.mp3", frame: 890 },
  { file: "low_boom.mp3", frame: 1170 },
  { file: "paper_slide.mp3", frame: 1495 },
  { file: "paper_slide.mp3", frame: 1590 },
  { file: "paper_slide.mp3", frame: 1735 },
  { file: "clock_tick_loop.mp3", frame: 1735, volume: 0.15 },
  { file: "paper_slide.mp3", frame: 2020 },
  { file: "low_boom.mp3", frame: 2455 },
  { file: "phone_buzz_muted.mp3", frame: 2775 },
  { file: "pin_drop.mp3", frame: 3240 },
  { file: "paper_slide.mp3", frame: 3305 },
  // Optional SFX pending in public/sfx/: mechanical_clunk.mp3 @ 755, 1020, 2625
];

/**
 * Batch 4 (Local 0 -> 3715 / Global 11326 -> 15041):
 * One-Way Workflow, Hydrant Analogy & Viral Dropdown Myth (Scenes S27-S32).
 */
export const Batch4: React.FC = () => {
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

  const s27Pose: StickmanPose = frame >= 435 ? "explaining" : "pointing_right";
  const s27Expr: StickmanExpression = frame >= 435 ? "skeptical" : "curious";

  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <CorkboardWorld
        cameraX={cameraX}
        cameraY={cameraY}
        zoom={zoom}
        rotateDeg={rotateDeg}
        handheldDrift={{ amplitudePx: 3.5, amplitudeDeg: 0.14, speed: 0.6 }}
      >
        {/* ==================== BATCH 3 EXIT CARRYOVER (PERSISTENT AT OPACITY 1) ==================== */}
        <BoardMount
          {...ZONA5_VEC_06_CARRYOVER}
          rotation={0.5}
          appearFrame={0}
          entrance="none"
          zIndex={5}
        >
          <ThirtyEightMinuteTimeline
            mode="teaser"
            revealUpToMinute={5}
            animateStartFrame={-100}
            animateDuration={10}
            teaserBracketFrame={-100}
            width={ZONA5_VEC_06_CARRYOVER.rawWidth}
          />
        </BoardMount>

        {/* ==================== S27-S28: UI_04 ONE-WAY DASHBOARD (SCALED UP) ==================== */}
        <Sequence from={15} layout="none">
          <BoardMount
            {...UI_04_LAYOUT}
            rotation={-0.5}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={7}
          >
            <OneWayDashboard
              activateTemplatesStartFrame={265}
              switchOffFrame={740}
              focusEmptySlot={frame >= 415}
              width={UI_04_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        <BoardMount
          x={1460}
          y={2620}
          rawWidth={320}
          scale={1}
          rotation={-0.6}
          appearFrame={412}
          entrance="none"
          zIndex={9}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <TapeTag text="NO BUTTON" appearFrame={412} accent="#E11D48" />
            <TapeTag text="NO TEMPLATE" appearFrame={445} accent="#E11D48" />
            <TapeTag
              text="NO RETRACTION PROCEDURE"
              appearFrame={480}
              accent="#E11D48"
            />
          </div>
        </BoardMount>

        {/* ==================== S28: VEC_05 HYDRANT ONE-WAY FLOW ==================== */}
        <Sequence from={890} layout="none">
          <BoardMount
            {...VEC_05_LAYOUT}
            rotation={0.5}
            appearFrame={0}
            entrance="slide-in"
            zIndex={7}
          >
            <HydrantOneWayFlow
              shutoffFrame={130}
              width={VEC_05_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* ==================== S29: BUREAUCRACY + VEC_06 PROGRESSIVE ==================== */}
        <BoardMount
          x={1780}
          y={4080}
          rawWidth={1360}
          scale={1}
          rotation={0}
          appearFrame={1495}
          entrance="none"
          zIndex={9}
        >
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <TapeTag
              text="STEP 1: DRAFT CUSTOM TEXT FROM SCRATCH"
              appearFrame={1495}
              accent="#F59E0B"
            />
            <TapeTag
              text="STEP 2: COORDINATE AUTHORIZATION WITH FEMA"
              appearFrame={1590}
              accent="#F59E0B"
            />
            <TapeTag
              text="BOTTLENECK: NO PRE-APPROVED SCRIPT — WORDING HESITATION"
              appearFrame={1735}
              accent="#E11D48"
            />
          </div>
        </BoardMount>

        <Sequence from={1305} layout="none">
          <BoardMount
            {...VEC_06_S29_LAYOUT}
            rotation={-0.4}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={7}
          >
            <ThirtyEightMinuteTimeline
              mode="progressive"
              revealUpToMinute={14}
              width={VEC_06_S29_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* ==================== S30: UI_05 SOCIAL MEDIA POST (SCALED UP) ==================== */}
        <Sequence from={1890} layout="none">
          <BoardMount
            {...UI_05_LAYOUT}
            rotation={0.5}
            appearFrame={0}
            entrance="slide-in"
            zIndex={7}
          >
            <SocialMediaPost
              barsStartFrame={265}
              width={UI_05_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        <BoardMount
          x={1360}
          y={3560}
          rawWidth={380}
          scale={1}
          rotation={-0.6}
          appearFrame={2325}
          entrance="none"
          zIndex={9}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <TapeTag
              text="ELDERLY CITIZENS — UNREACHED"
              appearFrame={2325}
              accent="#E11D48"
            />
            <TapeTag
              text="TOURISTS WITHOUT ROAMING DATA"
              appearFrame={2370}
              accent="#E11D48"
            />
            <TapeTag
              text="FAMILIES IN CONCRETE BASEMENTS"
              appearFrame={2455}
              accent="#E11D48"
            />
          </div>
        </BoardMount>

        {/* ==================== S31: UI_03 RETRACT + VEC_06 FULL ==================== */}
        <Sequence from={2730} layout="none">
          <BoardMount
            {...UI_03_S31_LAYOUT}
            rotation={-1.0}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={8}
          >
            <PhoneWeaAlert
              mode="retract"
              highlightLinesStartFrame={180}
              width={UI_03_S31_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        <Sequence from={2562} layout="none">
          <BoardMount
            {...VEC_06_S31_LAYOUT}
            rotation={0.4}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={7}
          >
            <ThirtyEightMinuteTimeline
              mode="full"
              width={VEC_06_S31_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* ==================== S32: ZONA 6 VIRAL DROPDOWN & PHOTO_09 ==================== */}
        <EvidenceCard
          {...PHOTO_09_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_9.png"
          title="PRESS BRIEFING"
          subtitle="STATE OFFICIALS SHARE SCREENSHOT"
          entrance="pin-drop"
          appearFrame={3240}
        />

        <Sequence from={3305} layout="none">
          <BoardMount
            {...UI_06_LAYOUT}
            rotation={-0.6}
            appearFrame={0}
            entrance="slide-in"
            zIndex={8}
          >
            <div style={{ position: "relative" }}>
              <ViralDropdownMyth
                stampTriggerFrame={-1}
                width={UI_06_LAYOUT.rawWidth}
              />
              {frame >= 3520 && (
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
                    appearFrame={3520}
                    accent="#F59E0B"
                  />
                </div>
              )}
            </div>
          </BoardMount>
        </Sequence>
      </CorkboardWorld>

      {/* ==================== SCENE-LOCKED STICKMAN OVERLAYS ==================== */}
      <Sequence durationInFrames={40} name="S26_Exit_Stickman_Handoff">
        <StickmanOverlay
          side="right"
          pose="explaining"
          expression="skeptical"
          appearFrame={-60}
          exitFrame={16}
          isSpeaking={false}
        />
      </Sequence>

      <Sequence from={95} durationInFrames={565} name="S27_OneWayWorkflow_Stickman">
        <StickmanOverlay
          side="left"
          pose={s27Pose}
          expression={s27Expr}
          appearFrame={0}
          exitFrame={555}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={1410} durationInFrames={450} name="S29_Bureaucracy_Stickman">
        <StickmanOverlay
          side="right"
          pose="thinking"
          expression="alarmed"
          appearFrame={0}
          exitFrame={440}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={2120} durationInFrames={440} name="S30_SocialBlindSpot_Stickman">
        <StickmanOverlay
          side="left"
          pose="shocked"
          expression="neutral"
          appearFrame={0}
          exitFrame={430}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={3390} durationInFrames={325} name="S32_ViralDropdown_Stickman">
        <StickmanOverlay
          side="right"
          pose="explaining"
          expression="skeptical"
          appearFrame={0}
          isSpeaking={true}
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
    </AbsoluteFill>
  );
};
