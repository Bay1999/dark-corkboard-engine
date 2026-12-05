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
import { AlertPortalLinks, PhoneWeaAlert, ShiftScriptDoc } from "../components/ui-docs";
import {
  CognitiveThreatFilter,
  HollywoodVsRealityGate,
  WeaBroadcastArchitecture,
} from "../components/vectors";

export const BATCH2_DURATION = 3780;

// ==================== BATCH 1 EXIT CARRYOVER (SEAMLESS HANDOFF AT FRAME 0) ====================
const ZONA2_VEC_01_EXIT = { x: 2260, y: 100, rawWidth: 920, scale: 1.05 };
const ZONA2_PHOTO_04_EXIT = { x: 3380, y: 160, width: 380, height: 410, rotation: 2.6 };
const ZONA2_UI_03_EXIT = { x: 3880, y: 30, rawWidth: 410, scale: 1.08 };
const ZONA2_PHOTO_02_EXIT = { x: 2260, y: 840, width: 380, height: 410, rotation: -2.0 };
const ZONA2_PHOTO_01_EXIT = { x: 2260, y: 1390, width: 380, height: 410, rotation: 1.8 };
const ZONA2_PHOTO_03_EXIT = { x: 2780, y: 1440, width: 380, height: 410, rotation: -2.2 };
const ZONA2_VEC_02_EXIT = { x: 2940, y: 800, rawWidth: 920, scale: 1.0 };
const ZONA2_UI_01_MINI_EXIT = { x: 4000, y: 880, rawWidth: 820, scale: 0.53 };

// ==================== NON-OVERLAPPING BOARD LAYOUT (MIN 140PX GAP) ====================
const PHOTO_03_CARD = { x: 4600, y: 840, width: 380, height: 410, rotation: -1.8 };
const PHOTO_05_CARD = { x: 5130, y: 840, width: 380, height: 410, rotation: 2.0 };
const DOC_01_LAYOUT = { x: 5670, y: 880, rawWidth: 720, scale: 1.18 }; // 850x575
const PHOTO_06_CARD = { x: 6680, y: 980, width: 380, height: 410, rotation: 1.6 };
const VEC_03_LAYOUT = { x: 4600, y: 1520, rawWidth: 920, scale: 1.12 }; // 1030x560
const UI_01_Z4_LAYOUT = { x: 4140, y: 2240, rawWidth: 820, scale: 1.08 }; // 886x638

// Exact rotated pin-head world coordinates strictly for Polaroid photo cards
const PIN_PHOTO_03 = getEvidenceCardPinAnchor(PHOTO_03_CARD);
const PIN_PHOTO_05 = getEvidenceCardPinAnchor(PHOTO_05_CARD);
const PIN_PHOTO_06 = getEvidenceCardPinAnchor(PHOTO_06_CARD);

// ==================== CAMERA CONTINUITY (ENTRY 3620,1050 -> EXIT 4680,2560) ====================
const CAMERA_FRAMES = [
  0, 95, 434, 505, 986, 1050, 1375, 1435, 1595, 1660, 1795, 1865, 2419, 2525,
  2630, 3041, 3120, 3540, 3600, 3735, 3779,
];

const CAMERA_X_VALUES = [
  3620, 4790, 4790, 5160, 5160, 6095, 6095, 6095, 6095, 6870, 6870, 5115, 5115,
  4860, 4583, 4583, 4583, 4583, 4763, 4763, 4680,
];

const CAMERA_Y_VALUES = [
  1050, 1020, 1020, 1100, 1100, 1140, 1140, 1165, 1165, 1185, 1185, 1800, 1800,
  2180, 2560, 2560, 2560, 2560, 2560, 2560, 2560,
];

const CAMERA_ZOOM_VALUES = [
  1.05, 1.58, 1.58, 1.48, 1.48, 1.24, 1.24, 1.32, 1.32, 1.85, 1.85, 1.34, 1.34,
  0.88, 1.24, 1.24, 1.24, 1.24, 1.14, 1.14, 1.12,
];

const CAMERA_ROTATE_VALUES = [
  1.0, -0.6, -0.6, 0.7, 0.7, -0.5, -0.5, 0, 0, 0, 0, -0.8, -0.8, -0.2, 0.5, 0.5,
  0.2, 0.2, -0.3, -0.3, -0.8,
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
  underlineFrame?: number;
}> = ({ text, appearFrame, accent = "#F59E0B", underlineFrame }) => {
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

  const lineProgress =
    underlineFrame !== undefined
      ? interpolate(frame, [underlineFrame, underlineFrame + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const linePath = "M 0 3 L 440 3";
  const evolvedLine = evolvePath(lineProgress, linePath);

  return (
    <div
      style={{
        backgroundColor: "#1E293B",
        border: `1.5px solid ${accent}`,
        color: "#F8FAFC",
        padding: "7px 15px",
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
      <div>{text}</div>
      {underlineFrame !== undefined && lineProgress > 0 && (
        <svg
          width="100%"
          height={6}
          viewBox="0 0 440 6"
          preserveAspectRatio="none"
          style={{ display: "block", marginTop: 4 }}
        >
          <path
            d={linePath}
            fill="none"
            stroke="#E11D48"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={evolvedLine.strokeDasharray}
            strokeDashoffset={evolvedLine.strokeDashoffset}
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
  x?: number;
  scale?: number;
}

const StickmanOverlay: React.FC<StickmanOverlayProps> = ({
  pose,
  expression,
  appearFrame = 0,
  exitFrame,
  isSpeaking = true,
  x = 150,
  scale = 0.86,
}) => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
    <Stickman
      x={x}
      y={1045}
      scale={scale}
      pose={pose}
      expression={expression}
      appearFrame={appearFrame}
      exitFrame={exitFrame}
      isSpeaking={isSpeaking}
    />
  </AbsoluteFill>
);

const SAFE_SFX_CUES: Array<{ file: string; frame: number; volume?: number }> = [
  { file: "pin_drop.mp3", frame: 20 },
  { file: "paper_slide.mp3", frame: 450 },
  { file: "pin_drop.mp3", frame: 455 },
  { file: "string_pull.mp3", frame: 470 },
  { file: "pin_drop.mp3", frame: 970 },
  { file: "paper_slide.mp3", frame: 1180 },
  { file: "low_boom.mp3", frame: 1325 },
  { file: "paper_slide.mp3", frame: 1545 },
  { file: "pin_drop.mp3", frame: 1605 },
  { file: "string_pull.mp3", frame: 1625 },
  { file: "pin_drop.mp3", frame: 1780 },
  // Optional SFX pending in public/sfx/: mechanical_clunk.mp3 @ frame 2040
  { file: "low_boom.mp3", frame: 2150 },
  { file: "pin_drop.mp3", frame: 2520 },
  { file: "paper_slide.mp3", frame: 3594 },
  // Optional SFX pending in public/sfx/: mechanical_clunk.mp3 @ frame 3729
];

/**
 * Batch 2 (Local 0 -> 3780 / Global 3684 -> 7464):
 * Shift-Change Fracture, Contradictory Script & Identical Links (Scenes S13-S19).
 */
export const Batch2: React.FC = () => {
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

  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <CorkboardWorld
        cameraX={cameraX}
        cameraY={cameraY}
        zoom={zoom}
        rotateDeg={rotateDeg}
        handheldDrift={{ amplitudePx: 3.5, amplitudeDeg: 0.14, speed: 0.6 }}
      >
        {/* ==================== BATCH 1 ZONA 2 EXIT CARRYOVER ==================== */}
        <BoardMount
          {...ZONA2_VEC_01_EXIT}
          rotation={-0.6}
          appearFrame={0}
          entrance="none"
          zIndex={4}
        >
          <WeaBroadcastArchitecture
            activePhase="all"
            broadcastTriggerFrame={-100}
            width={ZONA2_VEC_01_EXIT.rawWidth}
          />
        </BoardMount>

        <EvidenceCard
          {...ZONA2_PHOTO_04_EXIT}
          variant="polaroid"
          assetSrc="assets/PHOTO_4.jpg"
          title="CELLULAR TOWER"
          subtitle="WEA SECTOR ANTENNA"
          entrance="none"
          appearFrame={0}
        />

        <BoardMount
          {...ZONA2_UI_03_EXIT}
          rotation={-1.8}
          appearFrame={0}
          entrance="none"
          zIndex={4}
        >
          <PhoneWeaAlert
            mode="missile"
            highlightLinesStartFrame={-100}
            showSilentOverrideBadge={true}
            width={ZONA2_UI_03_EXIT.rawWidth}
          />
        </BoardMount>

        <EvidenceCard
          {...ZONA2_PHOTO_02_EXIT}
          variant="polaroid"
          assetSrc="assets/PHOTO_2.jpg"
          title="NUCLEAR SIREN TESTS"
          subtitle="RESUMED DEC 2017 // HAWAII"
          entrance="none"
          appearFrame={0}
        />

        <EvidenceCard
          {...ZONA2_PHOTO_01_EXIT}
          variant="polaroid"
          assetSrc="assets/PHOTO_1.jpg"
          title="DIAMOND HEAD CRATER"
          subtitle="HONOLULU UNDERGROUND BUNKER"
          entrance="none"
          appearFrame={0}
        />

        <EvidenceCard
          {...ZONA2_PHOTO_03_EXIT}
          variant="polaroid"
          assetSrc="assets/PHOTO_3.jpg"
          title="HI-EMA NERVE CENTER"
          subtitle="STATE WARNING POINT EOC"
          entrance="none"
          appearFrame={0}
        />

        <RedString
          from={getEvidenceCardPinAnchor(ZONA2_PHOTO_04_EXIT)}
          to={getEvidenceCardPinAnchor(ZONA2_PHOTO_02_EXIT)}
          startFrame={-100}
          durationInFrames={10}
          sag={90}
        />
        <RedString
          from={getEvidenceCardPinAnchor(ZONA2_PHOTO_02_EXIT)}
          to={getEvidenceCardPinAnchor(ZONA2_PHOTO_01_EXIT)}
          startFrame={-100}
          durationInFrames={10}
          sag={36}
        />
        <RedString
          from={getEvidenceCardPinAnchor(ZONA2_PHOTO_01_EXIT)}
          to={getEvidenceCardPinAnchor(ZONA2_PHOTO_03_EXIT)}
          startFrame={-100}
          durationInFrames={10}
          sag={44}
        />

        <BoardMount
          {...ZONA2_VEC_02_EXIT}
          rotation={0.5}
          appearFrame={0}
          entrance="none"
          zIndex={5}
        >
          <HollywoodVsRealityGate
            gateFrames={[-100, -100, -100, -100]}
            collapseStartFrame={-100}
            width={ZONA2_VEC_02_EXIT.rawWidth}
          />
        </BoardMount>

        <BoardMount
          {...ZONA2_UI_01_MINI_EXIT}
          rotation={2.2}
          appearFrame={0}
          entrance="none"
          zIndex={5}
        >
          <AlertPortalLinks
            clickFrame={99999}
            highlightPairFrame={-20}
            scanWallFrame={99999}
            showCursor={false}
            width={ZONA2_UI_01_MINI_EXIT.rawWidth}
          />
        </BoardMount>

        {/* ==================== ZONA 3 CLUSTER ==================== */}
        {/* S13: Tape label above PHOTO_03 (no pin) */}
        <BoardMount
          x={4640}
          y={760}
          rawWidth={320}
          scale={1}
          rotation={-1.0}
          appearFrame={20}
          entrance="pin-drop"
          zIndex={10}
        >
          <TapeTag text="08:05 AM — SHIFT HANDOVER" appearFrame={20} />
        </BoardMount>

        {/* S13: PHOTO_03 HI-EMA State Warning Point Polaroid */}
        <EvidenceCard
          {...PHOTO_03_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_3.jpg"
          title="HI-EMA STATE WARNING POINT"
          subtitle="SHIFT HANDOVER // 08:05 AM"
          entrance="slide-in"
          appearFrame={25}
        />

        {/* S14: PHOTO_05 Simulated PACOM Phone Call Polaroid */}
        <EvidenceCard
          {...PHOTO_05_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_5.jpg"
          title="SIMULATED PACOM CALL"
          subtitle="OUTGOING SUPERVISOR LINE"
          entrance="pin-drop"
          appearFrame={455}
        />

        {/* S14: Non-pinned note label below PHOTO_03 / PHOTO_05 */}
        <BoardMount
          x={4800}
          y={1320}
          rawWidth={500}
          scale={1}
          rotation={-0.6}
          appearFrame={450}
          entrance="slide-in"
          zIndex={10}
        >
          <TapeTag
            text="NO COORDINATION WITH INCOMING SUPERVISOR"
            appearFrame={450}
            accent="#E11D48"
            underlineFrame={520}
          />
        </BoardMount>

        {/* S15-S16: DOC_01 ShiftScriptDoc inside local-frame Sequence (from=970) */}
        <Sequence from={970} layout="none">
          <BoardMount
            {...DOC_01_LAYOUT}
            rotation={0.8}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={8}
          >
            <ShiftScriptDoc
              frameDimStartFrame={210}
              redHighlightStartFrame={575}
              width={DOC_01_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* S15: Non-pinned FRACTURE #1 tag above DOC_01 */}
        <BoardMount
          x={5670}
          y={815}
          rawWidth={220}
          scale={1}
          rotation={-1.2}
          appearFrame={1320}
          entrance="pin-drop"
          zIndex={11}
        >
          <TapeTag text="FRACTURE #1" appearFrame={1320} accent="#E11D48" />
        </BoardMount>

        {/* S16: PHOTO_06 Flight Simulator Analogy Polaroid */}
        <EvidenceCard
          {...PHOTO_06_CARD}
          variant="polaroid"
          assetSrc="assets/PHOTO_6.jpg"
          title="FLIGHT SIMULATOR ANALOGY"
          subtitle="LEFT ENGINE FIRE DRILL"
          entrance="slide-in"
          appearFrame={1605}
        />

        {/* S17: VEC_03 CognitiveThreatFilter inside local-frame Sequence (from=1780) */}
        <Sequence from={1780} layout="none">
          <BoardMount
            {...VEC_03_LAYOUT}
            rotation={-0.6}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={8}
          >
            <CognitiveThreatFilter
              stressStartFrame={140}
              width={VEC_03_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* ==================== ZONA 4 CLUSTER ==================== */}
        {/* S18-S19: UI_01 AlertPortalLinks inside local-frame Sequence (from=2520) */}
        <Sequence from={2520} layout="none">
          <BoardMount
            {...UI_01_Z4_LAYOUT}
            rotation={-0.5}
            appearFrame={0}
            entrance="pin-drop"
            zIndex={8}
          >
            <AlertPortalLinks
              showCursor={false}
              scanWallFrame={18}
              highlightPairFrame={620}
              clickFrame={9999}
              width={UI_01_Z4_LAYOUT.rawWidth}
            />
          </BoardMount>
        </Sequence>

        {/* S19: 3 Non-Pinned Dark Note Badges synced to voiceover.srt */}
        <BoardMount
          x={5126}
          y={2440}
          rawWidth={260}
          scale={1}
          rotation={0.6}
          appearFrame={3594}
          entrance="none"
          zIndex={11}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <TapeTag
              text="SAME FONT"
              appearFrame={3594}
              accent="#E11D48"
              underlineFrame={3604}
            />
            <TapeTag
              text="NO RED BORDER"
              appearFrame={3675}
              accent="#E11D48"
              underlineFrame={3685}
            />
            <TapeTag
              text="NO SAFETY GATE"
              appearFrame={3729}
              accent="#E11D48"
              underlineFrame={3739}
            />
          </div>
        </BoardMount>

        {/* ==================== POLAROID-TO-POLAROID RED STRINGS ONLY ==================== */}
        {/* RedString #1: PHOTO_03 -> PHOTO_05 */}
        <RedString
          from={PIN_PHOTO_03}
          to={PIN_PHOTO_05}
          startFrame={470}
          durationInFrames={32}
          sag={46}
        />

        {/* RedString #2: PHOTO_05 -> PHOTO_06 */}
        <RedString
          from={PIN_PHOTO_05}
          to={PIN_PHOTO_06}
          startFrame={1625}
          durationInFrames={36}
          sag={86}
        />
      </CorkboardWorld>

      {/* ==================== SCENE-LOCKED STICKMAN OVERLAYS ==================== */}
      <Sequence durationInFrames={45} name="S12_Exit_Stickman_Handoff">
        <StickmanOverlay
          x={165}
          scale={0.92}
          pose="thinking"
          expression="skeptical"
          appearFrame={-60}
          exitFrame={16}
          isSpeaking={false}
        />
      </Sequence>

      <Sequence from={110} durationInFrames={324} name="S13_ShiftHandover_Stickman">
        <StickmanOverlay
          pose="thinking"
          expression="curious"
          appearFrame={0}
          exitFrame={316}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={1040} durationInFrames={335} name="S15_DrillFraming_Stickman">
        <StickmanOverlay
          pose="pointing_right"
          expression="skeptical"
          appearFrame={0}
          exitFrame={327}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={1870} durationInFrames={540} name="S17_CognitiveStress_Stickman">
        <StickmanOverlay
          pose="shocked"
          expression="alarmed"
          appearFrame={0}
          exitFrame={530}
          isSpeaking={true}
        />
      </Sequence>

      <Sequence from={2560} durationInFrames={420} name="S18_InterfaceTrap_Stickman">
        <StickmanOverlay
          pose="explaining"
          expression="curious"
          appearFrame={0}
          exitFrame={410}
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
