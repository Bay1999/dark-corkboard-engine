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
  OneWayDashboard,
  PhoneWeaAlert,
} from "../components/ui-docs";
import {
  HawaiiIslandsRipple,
  HollywoodVsRealityGate,
  WeaBroadcastArchitecture,
} from "../components/vectors";

export const BATCH1_DURATION = 3684;

// ==================== NON-OVERLAPPING BOARD LAYOUT (MIN 140PX GAP) ====================
const UI_01_LAYOUT = { x: 760, y: 700, rawWidth: 820, scale: 0.78 }; // 640x460
const UI_03_S01_LAYOUT = { x: 1550, y: 440, rawWidth: 410, scale: 1.08 }; // 443x725
const VEC_04_LAYOUT = { x: 1220, y: 1320, rawWidth: 920, scale: 0.96 }; // 883x518
const UI_02_LAYOUT = { x: 560, y: 1320, rawWidth: 560, scale: 0.9 }; // 504x310
const UI_04_LAYOUT = { x: 520, y: 1780, rawWidth: 820, scale: 0.85 }; // 697x390

const VEC_01_LAYOUT = { x: 2260, y: 100, rawWidth: 920, scale: 1.05 }; // 966x546
const PHOTO_04_CARD = { x: 3380, y: 160, width: 380, height: 410, rotation: 2.6 };
const UI_03_S08_LAYOUT = { x: 3880, y: 30, rawWidth: 410, scale: 1.08 }; // 443x700
const PHOTO_02_CARD = { x: 2260, y: 840, width: 380, height: 410, rotation: -2.0 };
const PHOTO_01_CARD = { x: 2260, y: 1390, width: 380, height: 410, rotation: 1.8 };
const PHOTO_03_CARD = { x: 2780, y: 1440, width: 380, height: 410, rotation: -2.2 };
const VEC_02_LAYOUT = { x: 2940, y: 800, rawWidth: 920, scale: 1.0 }; // 920x500
const UI_01_MINI_LAYOUT = { x: 4000, y: 880, rawWidth: 820, scale: 0.53 }; // 435x315

// Pushpin anchors strictly for Polaroid photo cards (PHOTO_XX)
const PIN_PHOTO_04 = getEvidenceCardPinAnchor(PHOTO_04_CARD);
const PIN_PHOTO_02 = getEvidenceCardPinAnchor(PHOTO_02_CARD);
const PIN_PHOTO_01 = getEvidenceCardPinAnchor(PHOTO_01_CARD);
const PIN_PHOTO_03 = getEvidenceCardPinAnchor(PHOTO_03_CARD);

// ==================== CAMERA CONTINUITY (SAFE MARGINS >= 100PX, ENTRY 0 -> EXIT 3683) ====================
const CAMERA_FRAMES = [
  0, 185, 240, 292, 355, 585, 645, 710, 765, 881, 938, 1027, 1110, 1200, 1427,
  1492, 1708, 1772, 1976, 2038, 2231, 2305, 2651, 2722, 3072, 3145, 3491, 3565,
  3683,
];

const CAMERA_X_VALUES = [
  1100, 1100, 1380, 1380, 1662, 1662, 1080, 1080, 812, 812, 868, 868, 1820,
  2743, 2743, 3010, 3010, 2743, 2743, 3852, 3852, 2450, 2450, 2710, 2710, 3400,
  3400, 3620, 3620,
];

const CAMERA_Y_VALUES = [
  950, 950, 810, 810, 1722, 1722, 930, 930, 1475, 1475, 1975, 1975, 1180, 373,
  373, 373, 373, 373, 373, 380, 380, 1045, 1045, 1620, 1620, 1050, 1050, 1050,
  1050,
];

const CAMERA_ZOOM_VALUES = [
  1.15, 1.08, 0.95, 0.95, 0.85, 0.85, 1.38, 1.38, 1.25, 1.25, 1.05, 1.05, 0.72,
  1.05, 1.05, 0.92, 0.92, 1.15, 1.15, 0.92, 0.92, 1.08, 1.08, 1.05, 1.05, 1.08,
  1.08, 1.05, 1.05,
];

const CAMERA_ROTATE_VALUES = [
  -1.5, 0, 0, 0, 1.2, 1.2, -0.8, -0.8, -0.3, -0.3, 0, 0, -0.5, -1.0, -1.0, 0.8,
  0.8, 0, 0, -1.4, -1.4, 1.5, 1.5, -0.9, -0.9, 0.5, 0.5, 1.0, 1.0,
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

interface TapeDenialProps {
  label: string;
  appearFrame: number;
  strikeFrame: number;
}

const TapeDenialLabel: React.FC<TapeDenialProps> = ({
  label,
  appearFrame,
  strikeFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearFrame) {
    return null;
  }

  const drop = spring({
    frame: frame - appearFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const strikeProgress = interpolate(
    frame,
    [strikeFrame, strikeFrame + 16],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const strikePath = "M 8 18 L 232 18";
  const evolvedStrike = evolvePath(strikeProgress, strikePath);

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#1E293B",
        border: "1.5px solid #475569",
        color: "#E2E8F0",
        padding: "8px 18px",
        fontFamily: "monospace",
        fontSize: 16,
        fontWeight: 800,
        letterSpacing: "0.08em",
        boxShadow: "0 10px 22px rgba(0, 0, 0, 0.5)",
        transform: `scale(${interpolate(drop, [0, 1], [1.14, 1])})`,
        opacity: interpolate(drop, [0, 0.3], [0, 1], {
          extrapolateRight: "clamp",
        }),
      }}
    >
      <span style={{ opacity: strikeProgress > 0.5 ? 0.45 : 1 }}>{label}</span>
      {strikeProgress > 0 && (
        <svg
          width={240}
          height={36}
          viewBox="0 0 240 36"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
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
  side: "left" | "right";
  pose: StickmanPose;
  expression: StickmanExpression;
  appearFrame?: number;
  exitFrame?: number;
  isSpeaking?: boolean;
}

const StickmanOverlay: React.FC<StickmanOverlayProps> = ({
  side,
  pose,
  expression,
  appearFrame = 0,
  exitFrame,
  isSpeaking = true,
}) => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
    <Stickman
      x={side === "left" ? 165 : 1755}
      y={1045}
      scale={0.92}
      flipX={side === "right"}
      pose={pose}
      expression={expression}
      appearFrame={appearFrame}
      exitFrame={exitFrame}
      isSpeaking={isSpeaking}
    />
  </AbsoluteFill>
);

const SirenAcousticRings: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const elapsed = frame - startFrame;
  if (elapsed < 0) {
    return null;
  }

  return (
    <svg
      width={240}
      height={240}
      viewBox="0 0 240 240"
      style={{
        position: "absolute",
        left: PHOTO_02_CARD.x + PHOTO_02_CARD.width / 2 - 120,
        top: PHOTO_02_CARD.y + 145 - 120,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      {[0, 16, 32].map((offset) => {
        const cycle = ((elapsed + offset) % 48) / 48;
        const r = interpolate(cycle, [0, 1], [16, 106]);
        const op = interpolate(cycle, [0, 0.2, 1], [0.85, 0.55, 0]);
        return (
          <circle
            key={offset}
            cx={120}
            cy={120}
            r={r}
            fill="none"
            stroke="#F59E0B"
            strokeWidth={2.4}
            opacity={op}
          />
        );
      })}
    </svg>
  );
};

const SAFE_SFX_CUES: Array<{ file: string; frame: number; volume?: number }> = [
  { file: "pin_drop.mp3", frame: 5 },
  { file: "mouse_click.mp3", frame: 105 },
  { file: "phone_buzz_muted.mp3", frame: 198 },
  { file: "low_boom.mp3", frame: 292 },
  { file: "paper_slide.mp3", frame: 355 },
  { file: "ui_popup_ding.mp3", frame: 725 },
  { file: "mouse_click.mp3", frame: 765 },
  { file: "pin_drop.mp3", frame: 895 },
  { file: "low_boom.mp3", frame: 950 },
  { file: "string_pull.mp3", frame: 1030 },
  { file: "paper_slide.mp3", frame: 1215 },
  // Optional SFX pending in public/sfx/: mechanical_clunk.mp3 @ frame 1490
  { file: "pin_drop.mp3", frame: 1470 },
  { file: "mouse_click.mp3", frame: 1745 },
  { file: "phone_buzz_muted.mp3", frame: 1835 },
  { file: "phone_buzz_muted.mp3", frame: 2050 },
  { file: "string_pull.mp3", frame: 2250 },
  { file: "pin_drop.mp3", frame: 2285 },
  { file: "pin_drop.mp3", frame: 2700 },
  { file: "paper_slide.mp3", frame: 2710 },
  { file: "paper_slide.mp3", frame: 3090 },
  // Optional SFX pending in public/sfx/: mechanical_clunk.mp3 @ frame 3240
  { file: "pin_drop.mp3", frame: 3595 },
  { file: "low_boom.mp3", frame: 3625 },
];

/**
 * Batch 1 (Frames 0 -> 3684): Hook, WEA Mechanics & Diamond Head Illusion (Scenes S01-S12).
 */
export const Batch1: React.FC = () => {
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

  const s02Pose: StickmanPose = frame >= 470 ? "pointing_right" : "shocked";
  const s02Expr: StickmanExpression = frame >= 470 ? "neutral" : "alarmed";

  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <CorkboardWorld
        cameraX={cameraX}
        cameraY={cameraY}
        zoom={zoom}
        rotateDeg={rotateDeg}
        handheldDrift={{ amplitudePx: 3.5, amplitudeDeg: 0.14, speed: 0.6 }}
      >
        {/* ==================== ZONA 1 (NO PINS / NO RED STRINGS ON UI & VECTORS) ==================== */}
        {/* S01: UI_01 AlertPortalLinks */}
        <BoardMount
          {...UI_01_LAYOUT}
          rotation={-1.2}
          appearFrame={5}
          entrance="pin-drop"
          zIndex={6}
        >
          <AlertPortalLinks
            clickFrame={105}
            highlightPairFrame={605}
            scanWallFrame={18}
            showCursor={true}
            width={UI_01_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* S01: UI_03 PhoneWeaAlert (missile) */}
        <BoardMount
          {...UI_03_S01_LAYOUT}
          rotation={1.8}
          appearFrame={195}
          entrance="slide-in"
          zIndex={8}
        >
          <PhoneWeaAlert
            mode="missile"
            highlightLinesStartFrame={210}
            showSilentOverrideBadge={false}
            width={UI_03_S01_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* S02: VEC_04 HawaiiIslandsRipple (counter-preview) */}
        <BoardMount
          {...VEC_04_LAYOUT}
          rotation={-0.8}
          appearFrame={292}
          entrance="pin-drop"
          zIndex={7}
        >
          <HawaiiIslandsRipple
            mode="counter-preview"
            rippleStartFrame={295}
            width={VEC_04_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* S02: 3 Dark Tape Denial Labels below VEC_04 */}
        <BoardMount
          x={1520}
          y={1980}
          rawWidth={280}
          scale={1}
          rotation={-1}
          appearFrame={320}
          entrance="none"
          zIndex={10}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TapeDenialLabel label="NO WARHEAD" appearFrame={325} strikeFrame={355} />
            <TapeDenialLabel label="NO ATTACK" appearFrame={340} strikeFrame={405} />
            <TapeDenialLabel
              label="NO CYBER INTRUSION"
              appearFrame={355}
              strikeFrame={455}
            />
          </div>
        </BoardMount>

        {/* S03: UI_02 GenericConfirmPopup */}
        <BoardMount
          {...UI_02_LAYOUT}
          rotation={1.2}
          appearFrame={725}
          entrance="pin-drop"
          zIndex={12}
        >
          <GenericConfirmPopup
            appearFrame={725}
            ghostClicksStartFrame={755}
            finalClickFrame={845}
            showDrillCounter={true}
            showSentStamp={true}
            width={UI_02_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* S04: UI_04 OneWayDashboard */}
        <BoardMount
          {...UI_04_LAYOUT}
          rotation={-1.5}
          appearFrame={895}
          entrance="pin-drop"
          zIndex={9}
        >
          <OneWayDashboard
            activateTemplatesStartFrame={905}
            switchOffFrame={965}
            focusEmptySlot={true}
            width={UI_04_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* ==================== ZONA 2 (POLAROIDS + VECTORS/UI) ==================== */}
        {/* S05-S07: VEC_01 WeaBroadcastArchitecture */}
        <BoardMount
          {...VEC_01_LAYOUT}
          rotation={-0.6}
          appearFrame={1150}
          entrance="pin-drop"
          zIndex={7}
        >
          <WeaBroadcastArchitecture
            activePhase={frame < 1490 ? "sms" : "all"}
            broadcastTriggerFrame={1490}
            width={VEC_01_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* S06: PHOTO_04 Cell Tower Polaroid (lands BEFORE camera settles at f1492) */}
        <EvidenceCard
          {...PHOTO_04_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_4.jpg"
          title="CELLULAR TOWER"
          subtitle="WEA SECTOR ANTENNA"
          entrance="pin-drop"
          appearFrame={1470}
        />

        {/* S08: UI_03 PhoneWeaAlert (missile + silent override badge) */}
        <BoardMount
          {...UI_03_S08_LAYOUT}
          rotation={-1.8}
          appearFrame={1980}
          entrance="slide-in"
          zIndex={9}
        >
          <PhoneWeaAlert
            mode="missile"
            highlightLinesStartFrame={2045}
            showSilentOverrideBadge={true}
            width={UI_03_S08_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* S09: PHOTO_02 Warning Siren Polaroid (lands BEFORE camera settles at f2305) */}
        <EvidenceCard
          {...PHOTO_02_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_2.jpg"
          title="NUCLEAR SIREN TESTS"
          subtitle="RESUMED DEC 2017 // HAWAII"
          entrance="pin-drop"
          appearFrame={2285}
        />
        <SirenAcousticRings startFrame={2350} />

        {/* S10: PHOTO_01 Diamond Head Crater (lands BEFORE camera settles at f2722) */}
        <EvidenceCard
          {...PHOTO_01_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_1.jpg"
          title="DIAMOND HEAD CRATER"
          subtitle="HONOLULU UNDERGROUND BUNKER"
          entrance="pin-drop"
          appearFrame={2700}
        />

        {/* S10: PHOTO_03 HI-EMA EOC (lands BEFORE camera settles at f2722) */}
        <EvidenceCard
          {...PHOTO_03_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_3.jpg"
          title="HI-EMA NERVE CENTER"
          subtitle="STATE WARNING POINT EOC"
          entrance="slide-in"
          appearFrame={2710}
        />

        {/* S11-S12: VEC_02 HollywoodVsRealityGate (local frame starts at 0 on f3090) */}
        <Sequence from={3090} layout="none">
          <BoardMount
            {...VEC_02_LAYOUT}
            rotation={0.5}
            appearFrame={0}
            entrance="slide-in"
            zIndex={8}
          >
            <HollywoodVsRealityGate
              gateFrames={[195, 232, 270, 305]}
              collapseStartFrame={345}
              width={VEC_02_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* S12: Miniature UI_01 */}
        <BoardMount
          {...UI_01_MINI_LAYOUT}
          rotation={2.2}
          appearFrame={3595}
          entrance="pin-drop"
          zIndex={11}
        >
          <AlertPortalLinks
            clickFrame={3635}
            highlightPairFrame={3605}
            scanWallFrame={3595}
            showCursor={false}
            width={UI_01_MINI_LAYOUT.rawWidth}
          />
        </BoardMount>

        {/* ==================== POLAROID-TO-POLAROID RED STRINGS ONLY ==================== */}
        {/* 1. PHOTO_04 -> PHOTO_02 (finishes as PHOTO_02 lands before camera arrives) */}
        <RedString
          from={PIN_PHOTO_04}
          to={PIN_PHOTO_02}
          startFrame={2250}
          durationInFrames={42}
          sag={90}
        />

        {/* 2. PHOTO_02 -> PHOTO_01 */}
        <RedString
          from={PIN_PHOTO_02}
          to={PIN_PHOTO_01}
          startFrame={2670}
          durationInFrames={36}
          sag={36}
        />

        {/* 3. PHOTO_01 -> PHOTO_03 */}
        <RedString
          from={PIN_PHOTO_01}
          to={PIN_PHOTO_03}
          startFrame={2715}
          durationInFrames={32}
          sag={44}
        />
      </CorkboardWorld>

      {/* ==================== SCENE-LOCKED STICKMAN OVERLAYS ==================== */}
      <Sequence durationInFrames={292} name="S01_Hook_SingleClick" />

      <Sequence from={292} durationInFrames={293} name="S02_Million_ZeroWarhead">
        <StickmanOverlay
          side="left"
          pose={s02Pose}
          expression={s02Expr}
          appearFrame={8}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={585} durationInFrames={296} name="S03_IdenticalLinks_Popup" />

      <Sequence from={881} durationInFrames={146} name="S04_NoWayBack">
        <StickmanOverlay
          side="left"
          pose="explaining"
          expression="skeptical"
          appearFrame={29}
          exitFrame={144}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={1027} durationInFrames={400} name="S05_GlideToZona2_SMS">
        <StickmanOverlay
          side="left"
          pose="pointing_right"
          expression="curious"
          appearFrame={103}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={1427} durationInFrames={281} name="S06_MasterFireAlarm" />
      <Sequence from={1708} durationInFrames={268} name="S07_SimultaneousRadio" />

      <Sequence from={1976} durationInFrames={255} name="S08_SilentOverride">
        <StickmanOverlay
          side="left"
          pose="shocked"
          expression="alarmed"
          appearFrame={44}
          exitFrame={249}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={2231} durationInFrames={420} name="S09_ColdWarSirens">
        <StickmanOverlay
          side="right"
          pose="idle"
          expression="neutral"
          appearFrame={29}
          exitFrame={409}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={2651} durationInFrames={421} name="S10_DiamondHeadBunker">
        <StickmanOverlay
          side="left"
          pose="explaining"
          expression="knowing"
          appearFrame={244}
          exitFrame={414}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={3072} durationInFrames={419} name="S11_HollywoodIllusion" />

      <Sequence from={3491} durationInFrames={193} name="S12_OneOfficerOneWebpage">
        <StickmanOverlay
          side="left"
          pose="thinking"
          expression="skeptical"
          appearFrame={19}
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
