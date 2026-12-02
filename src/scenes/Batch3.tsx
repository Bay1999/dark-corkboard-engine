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
  GenericConfirmPopup,
  PhoneWeaAlert,
} from "../components/ui-docs";
import {
  HawaiiIslandsRipple,
  ThirtyEightMinuteTimeline,
} from "../components/vectors";

export const BATCH3_DURATION = 3862;

// ==================== NON-OVERLAPPING BOARD LAYOUT (MIN 140PX GAP) ====================
// S20: Exact Batch 2 Exit position for UI_01
const UI_01_LAYOUT = { x: 4140, y: 2240, rawWidth: 820, scale: 1.08 }; // 886x638
const UI_02_LAYOUT = { x: 5180, y: 2390, rawWidth: 560, scale: 0.88 }; // 493x275

// S23: Phone + Archipelago Map
const UI_03_LAYOUT = { x: 4320, y: 3200, rawWidth: 410, scale: 1.08 }; // 443x700
const VEC_04_MAP_LAYOUT = { x: 4910, y: 3260, rawWidth: 920, scale: 1.06 }; // 975x572

// S24: Lower Evidence Strip + Countdown Focus
const PHOTO_07_CARD = { x: 4240, y: 4120, width: 380, height: 410, rotation: -1.8 };
const PHOTO_08_CARD = { x: 4780, y: 4160, width: 380, height: 410, rotation: 2.1 };
const VEC_04_COUNTDOWN_LAYOUT = { x: 5310, y: 4100, rawWidth: 920, scale: 0.56 }; // 515x302

// S25: Diamond Head Verification (clear below S26 viewport bottom Y=3399)
const PHOTO_03_CARD = { x: 3240, y: 3520, width: 380, height: 410, rotation: -1.6 };
const PHOTO_05_CARD = { x: 3780, y: 3480, width: 380, height: 410, rotation: 2.0 };

// S26: Zona 5 Entrance Timeline (centered dead-on at Exit Camera 3580, 2880)
const VEC_06_LAYOUT = { x: 3082, y: 2674, rawWidth: 940, scale: 1.06 }; // 996x412

// Exact rotated pin-head world coordinates strictly for Polaroid photo cards
const PIN_PHOTO_07 = getEvidenceCardPinAnchor(PHOTO_07_CARD);
const PIN_PHOTO_08 = getEvidenceCardPinAnchor(PHOTO_08_CARD);
const PIN_PHOTO_03 = getEvidenceCardPinAnchor(PHOTO_03_CARD);
const PIN_PHOTO_05 = getEvidenceCardPinAnchor(PHOTO_05_CARD);

// ==================== CAMERA CONTINUITY (ENTRY 4680,2560 -> EXIT 3580,2880) ====================
const CAMERA_FRAMES = [
  0, 190, 275, 590, 660, 1213, 1280, 1811, 1885, 2265, 2340, 2840, 2920, 3375,
  3455, 3861,
];

const CAMERA_X_VALUES = [
  4680, 4680, 5280, 5280, 5660, 5660, 5420, 5420, 5102, 5102, 4980, 4980, 3700,
  3700, 3580, 3580,
];

const CAMERA_Y_VALUES = [
  2560, 2560, 2560, 2560, 2560, 2560, 2680, 2680, 3550, 3550, 4330, 4330, 3740,
  3740, 2880, 2880,
];

const CAMERA_ZOOM_VALUES = [
  1.12, 1.12, 1.08, 1.08, 1.06, 1.06, 1.02, 1.02, 0.96, 0.96, 0.96, 0.96, 1.04,
  1.04, 1.04, 1.04,
];

const CAMERA_ROTATE_VALUES = [
  -0.8, -0.8, 0, 0, 0.9, 0.9, -0.7, -0.7, 0.4, 0.4, -1.0, -1.0, 0.5, 0.5, 0.6,
  0.6,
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
  opacity?: number;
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
  opacity: opacityOverride = 1,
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
        opacity: opacity * opacityOverride,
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
  strikeFrame?: number;
}> = ({ text, appearFrame, accent = "#F59E0B", strikeFrame }) => {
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

  const strikeProgress =
    strikeFrame !== undefined
      ? interpolate(frame, [strikeFrame, strikeFrame + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const strikePath = "M 0 18 L 360 18";
  const evolvedStrike = evolvePath(strikeProgress, strikePath);

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#1E293B",
        border: `1.5px solid ${accent}`,
        color: "#F8FAFC",
        padding: "8px 16px",
        fontFamily: "monospace",
        fontSize: 14.5,
        fontWeight: 800,
        letterSpacing: "0.07em",
        boxShadow: "0 10px 22px rgba(0, 0, 0, 0.5)",
        display: "inline-block",
        transform: `scale(${interpolate(s, [0, 1], [1.08, 1])})`,
        opacity: interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      <span style={{ opacity: strikeProgress > 0.5 ? 0.45 : 1 }}>{text}</span>
      {strikeFrame !== undefined && strikeProgress > 0 && (
        <svg
          width="100%"
          height={36}
          viewBox="0 0 360 36"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          <path
            d={strikePath}
            fill="none"
            stroke="#E11D48"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray={evolvedStrike.strokeDasharray}
            strokeDashoffset={evolvedStrike.strokeDashoffset}
          />
        </svg>
      )}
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
  { file: "mouse_click.mp3", frame: 126 },
  { file: "ui_popup_ding.mp3", frame: 230 },
  { file: "mouse_click.mp3", frame: 815 },
  { file: "mouse_click.mp3", frame: 845 },
  { file: "mouse_click.mp3", frame: 875 },
  { file: "paper_slide.mp3", frame: 1011 },
  { file: "pin_drop.mp3", frame: 1395 },
  { file: "mouse_click.mp3", frame: 1602 },
  { file: "low_boom.mp3", frame: 1615 },
  { file: "phone_buzz_muted.mp3", frame: 1825 },
  { file: "low_boom.mp3", frame: 2120 },
  { file: "pin_drop.mp3", frame: 2250 },
  { file: "pin_drop.mp3", frame: 2390 },
  { file: "string_pull.mp3", frame: 2405 },
  { file: "clock_tick_loop.mp3", frame: 2742, volume: 0.15 },
  { file: "pin_drop.mp3", frame: 2825 },
  { file: "string_pull.mp3", frame: 2845 },
  { file: "pin_drop.mp3", frame: 2990 },
  { file: "string_pull.mp3", frame: 3015 },
  { file: "paper_slide.mp3", frame: 3180 },
  { file: "clock_tick_loop.mp3", frame: 3591, volume: 0.15 },
  { file: "low_boom.mp3", frame: 3813 },
];

/**
 * Batch 3 (Local 0 -> 3862 / Global 7464 -> 11326):
 * Muscle Memory Click, Statewide Panic & 38-Minute Mystery (Scenes S20-S26).
 */
export const Batch3: React.FC = () => {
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

  // Fade out S19 carryover badges before UI_02 pops in
  const s19BadgesOpacity = interpolate(frame, [180, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out earlier Zona 4 UI/Map clusters cleanly once camera moves into S25/S26
  const zona4ClusterOpacity = interpolate(frame, [2840, 2900], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // S20 subtle amber highlight around [Yes] & [No]
  const yesNoGlow =
    frame >= 440 && frame <= 540
      ? interpolate(frame, [440, 470, 515, 540], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const s21Pose: StickmanPose = frame >= 940 ? "pointing_right" : "thinking";
  const s21Expr: StickmanExpression = frame >= 940 ? "curious" : "skeptical";
  const s24Expr: StickmanExpression = frame >= 2660 ? "neutral" : "alarmed";

  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <CorkboardWorld
        cameraX={cameraX}
        cameraY={cameraY}
        zoom={zoom}
        rotateDeg={rotateDeg}
        handheldDrift={{ amplitudePx: 3.5, amplitudeDeg: 0.14, speed: 0.6 }}
      >
        {/* ==================== S20-S22: ZONA 4 CLICK & POPUP ==================== */}
        {/* S20: UI_01 already mounted at local 0 matching Batch 2 Exit */}
        {zona4ClusterOpacity > 0 && (
          <Sequence layout="none">
            <BoardMount
              {...UI_01_LAYOUT}
              rotation={-0.5}
              appearFrame={0}
              entrance="none"
              opacity={zona4ClusterOpacity}
              zIndex={6}
            >
              <AlertPortalLinks
                showCursor={true}
                clickFrame={126}
                highlightPairFrame={-20}
                scanWallFrame={99999}
                width={UI_01_LAYOUT.rawWidth}
              />
            </BoardMount>
          </Sequence>
        )}

        {/* S19 carryover badges (fade cleanly before UI_02 enters) */}
        {s19BadgesOpacity > 0 && (
          <BoardMount
            x={5126}
            y={2440}
            rawWidth={260}
            scale={1}
            rotation={0.6}
            appearFrame={0}
            entrance="none"
            opacity={s19BadgesOpacity}
            zIndex={7}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <TapeTag text="SAME FONT" appearFrame={0} accent="#E11D48" />
              <TapeTag text="NO RED BORDER" appearFrame={0} accent="#E11D48" />
              <TapeTag text="NO SAFETY GATE" appearFrame={0} accent="#E11D48" />
            </div>
          </BoardMount>
        )}

        {/* S20-S22: UI_02 GenericConfirmPopup cleanly to the right of UI_01 (>= 150px gap) */}
        {zona4ClusterOpacity > 0 && (
          <Sequence from={215} layout="none">
            <BoardMount
              {...UI_02_LAYOUT}
              rotation={0.8}
              appearFrame={0}
              entrance="none"
              opacity={zona4ClusterOpacity}
              zIndex={9}
            >
              <GenericConfirmPopup
                appearFrame={15}
                ghostClicksStartFrame={600}
                finalClickFrame={1387}
                showDrillCounter={frame >= 860}
                showSentStamp={frame >= 1602}
                highlightButtonsOpacity={yesNoGlow}
                width={UI_02_LAYOUT.rawWidth}
              />
            </BoardMount>
          </Sequence>
        )}

        {/* S21: SRT-Synced Callouts >= 120px right of UI_02 */}
        <BoardMount
          x={5800}
          y={2440}
          rawWidth={380}
          scale={1}
          rotation={-0.6}
          appearFrame={1011}
          entrance="none"
          zIndex={10}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <TapeTag
              text="PURE MUSCLE MEMORY"
              appearFrame={1011}
              accent="#F59E0B"
            />
            <TapeTag
              text="TERMS-OF-SERVICE REFLEX — TEXT IGNORED"
              appearFrame={1125}
              accent="#E11D48"
            />
          </div>
        </BoardMount>

        {/* S22: SRT-Synced Verification Strip List below UI_02 */}
        <BoardMount
          x={5180}
          y={2780}
          rawWidth={480}
          scale={1}
          rotation={-0.5}
          appearFrame={1395}
          entrance="none"
          zIndex={10}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <TapeTag
              text="NO CO-SIGN REQUIREMENT"
              appearFrame={1395}
              accent="#E11D48"
              strikeFrame={1410}
            />
            <TapeTag
              text="NO SUPERVISOR OVERRIDE"
              appearFrame={1452}
              accent="#E11D48"
              strikeFrame={1467}
            />
            <TapeTag
              text="NO SECONDARY PASSCODE"
              appearFrame={1503}
              accent="#E11D48"
              strikeFrame={1518}
            />
          </div>
        </BoardMount>

        {/* ==================== S23: PHONE + HAWAII ARCHIPELAGO MAP ==================== */}
        {zona4ClusterOpacity > 0 && (
          <Sequence from={1795} layout="none">
            <BoardMount
              {...UI_03_LAYOUT}
              rotation={-1.2}
              appearFrame={0}
              entrance="slide-in"
              opacity={zona4ClusterOpacity}
              zIndex={8}
            >
              <PhoneWeaAlert
                mode="missile"
                highlightLinesStartFrame={227}
                showSilentOverrideBadge={true}
                width={UI_03_LAYOUT.rawWidth}
              />
            </BoardMount>

            <BoardMount
              {...VEC_04_MAP_LAYOUT}
              rotation={0.6}
              appearFrame={0}
              entrance="pin-drop"
              opacity={zona4ClusterOpacity}
              zIndex={7}
            >
              <HawaiiIslandsRipple
                mode="full-map"
                rippleStartFrame={65}
                width={VEC_04_MAP_LAYOUT.rawWidth}
              />
            </BoardMount>
          </Sequence>
        )}

        {/* S23: SRT-Synced Island Highlight Strip below VEC_04 */}
        <BoardMount
          x={4910}
          y={3855}
          rawWidth={975}
          scale={1}
          rotation={0}
          appearFrame={2196}
          entrance="none"
          zIndex={10}
        >
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <TapeTag text="HONOLULU" appearFrame={2196} accent="#E11D48" />
            <TapeTag text="MAUI" appearFrame={2223} accent="#E11D48" />
            <TapeTag text="KAUAI" appearFrame={2241} accent="#E11D48" />
            <TapeTag text="BIG ISLAND" appearFrame={2259} accent="#E11D48" />
          </div>
        </BoardMount>

        {/* ==================== S24: POLAROIDS + < 15 MIN COUNTDOWN ==================== */}
        <EvidenceCard
          {...PHOTO_07_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_7.jpg"
          title="HIGHWAY TUNNELS"
          subtitle="CARS ABANDONED ON H-3"
          entrance="pin-drop"
          appearFrame={2250}
        />

        <EvidenceCard
          {...PHOTO_08_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_8.jpg"
          title="STORM DRAINS"
          subtitle="CONCRETE & WINDOWLESS SHELTERS"
          entrance="pin-drop"
          appearFrame={2390}
        />

        <Sequence from={2690} layout="none">
          <BoardMount
            {...VEC_04_COUNTDOWN_LAYOUT}
            rotation={-0.6}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={8}
          >
            <HawaiiIslandsRipple
              mode="countdown-focus"
              rippleStartFrame={42}
              width={VEC_04_COUNTDOWN_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* ==================== S25: DIAMOND HEAD VERIFICATION ==================== */}
        <EvidenceCard
          {...PHOTO_03_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_3.jpg"
          title="08:10 AM (+3 MIN)"
          subtitle="DIAMOND HEAD BUNKER EOC"
          entrance="slide-in"
          appearFrame={2825}
        />

        <EvidenceCard
          {...PHOTO_05_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_5.jpg"
          title="PACOM VERIFICATION CALL"
          subtitle="NO MISSILE LAUNCHED"
          entrance="pin-drop"
          appearFrame={2990}
        />

        <BoardMount
          x={3780}
          y={3940}
          rawWidth={480}
          scale={1}
          rotation={-0.5}
          appearFrame={3180}
          entrance="pin-drop"
          zIndex={10}
        >
          <TapeTag
            text="08:10 AM — PACOM CONFIRMED: NO MISSILE LAUNCHED"
            appearFrame={3180}
            accent="#10B981"
          />
        </BoardMount>

        {/* ==================== S26: ZONA 5 ENTRANCE TIMELINE ==================== */}
        <Sequence from={3360} layout="none">
          <BoardMount
            {...VEC_06_LAYOUT}
            rotation={0.5}
            appearFrame={0}
            entrance="slide-in"
            zIndex={8}
          >
            <ThirtyEightMinuteTimeline
              mode="teaser"
              width={VEC_06_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        <BoardMount
          x={3320}
          y={3120}
          rawWidth={520}
          scale={1}
          rotation={0}
          appearFrame={3813}
          entrance="pin-drop"
          zIndex={11}
        >
          <TapeTag
            text="WHY DID PANIC LAST 38 MINUTES?"
            appearFrame={3813}
            accent="#E11D48"
          />
        </BoardMount>

        {/* ==================== POLAROID-TO-POLAROID RED STRINGS ONLY ==================== */}
        {/* RedString #1: PHOTO_07 -> PHOTO_08 */}
        <RedString
          from={PIN_PHOTO_07}
          to={PIN_PHOTO_08}
          startFrame={2405}
          durationInFrames={32}
          sag={44}
        />

        {/* RedString #2: PHOTO_08 -> PHOTO_03 */}
        <RedString
          from={PIN_PHOTO_08}
          to={PIN_PHOTO_03}
          startFrame={2845}
          durationInFrames={42}
          sag={88}
        />

        {/* RedString #3: PHOTO_03 -> PHOTO_05 */}
        <RedString
          from={PIN_PHOTO_03}
          to={PIN_PHOTO_05}
          startFrame={3015}
          durationInFrames={30}
          sag={38}
        />
      </CorkboardWorld>

      {/* ==================== SCENE-LOCKED STICKMAN OVERLAYS ==================== */}
      <Sequence from={615} durationInFrames={590} name="S21_MuscleMemory_Stickman">
        <StickmanOverlay
          side="left"
          pose={s21Pose}
          expression={s21Expr}
          appearFrame={0}
          exitFrame={580}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={2360} durationInFrames={470} name="S24_PanicImpact_Stickman">
        <StickmanOverlay
          side="left"
          pose="shocked"
          expression={s24Expr}
          appearFrame={0}
          exitFrame={460}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={3480} durationInFrames={382} name="S26_Paradox_Stickman">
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
