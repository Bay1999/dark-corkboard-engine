import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CorkboardWorld,
  EvidenceCard,
  RedString,
  Stickman,
  getEvidenceCardPinAnchor,
} from "../components/core";

const CARD_1 = {
  x: 1650,
  y: 1380,
  width: 430,
  height: 500,
  rotation: -2.5,
};

const CARD_2 = {
  x: 2420,
  y: 1280,
  width: 380,
  height: 440,
  rotation: 3.5,
};

const CARD_3 = {
  x: 2980,
  y: 1620,
  width: 480,
  height: 470,
  rotation: -1.8,
};

const pin1 = getEvidenceCardPinAnchor(CARD_1);
const pin2 = getEvidenceCardPinAnchor(CARD_2);
const pin3 = getEvidenceCardPinAnchor(CARD_3);

export const EnginePreview: React.FC = () => {
  const frame = useCurrentFrame();

  // Smooth deterministic camera choreography across the 300-frame timeline
  const cameraX = interpolate(
    frame,
    [0, 85, 185, 255, 300],
    [1760, 1760, 2520, 2580, 2580],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const cameraY = interpolate(
    frame,
    [0, 85, 185, 255, 300],
    [1620, 1620, 1520, 1640, 1640],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const zoom = interpolate(
    frame,
    [0, 85, 185, 255, 300],
    [1.15, 1.15, 1.08, 0.78, 0.78],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const rotateDeg = interpolate(
    frame,
    [0, 85, 185, 255, 300],
    [-0.6, -0.6, 0.7, 0, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  return (
    <CorkboardWorld
      cameraX={cameraX}
      cameraY={cameraY}
      zoom={zoom}
      rotateDeg={rotateDeg}
      handheldDrift={{ amplitudePx: 4.5, amplitudeDeg: 0.18, speed: 0.65 }}
    >
      {/* Card 1: Document with amber highlighter sweep (Frames 0-100) */}
      <EvidenceCard
        {...CARD_1}
        variant="document"
        subtitle="CASE #409-B // LEDGER"
        title="SERVER ACCESS ANOMALY"
        body="Audit trail confirms unauthorized keycard entry preceding the midnight data exfiltration."
        highlightText={{
          text: "TRANSFER LOGS MATCH TERMINAL 04",
          startFrame: 30,
          durationInFrames: 34,
        }}
        stamp={{
          text: "CONFIDENTIAL",
          appearFrame: 56,
          color: "#DC2626",
          rotation: -14,
          position: "bottom-right",
        }}
        entrance="none"
        appearFrame={0}
      />

      {/* Card 2: Polaroid dropping in with pin-drop (Frames 90-190) */}
      <EvidenceCard
        {...CARD_2}
        variant="polaroid"
        title="CAM 04 // EAST CORRIDOR"
        subtitle="02:11:44 UTC — FRAME 8812"
        entrance="pin-drop"
        appearFrame={92}
      />

      {/* Card 3: Blueprint with redacted reveal (Frames 180-300) */}
      <EvidenceCard
        {...CARD_3}
        variant="blueprint"
        subtitle="SUB-LEVEL B // SCHEMATIC"
        title="VAULT CONDUIT ROUTING"
        body="Bypass junction isolated behind north maintenance shaft."
        redactedReveal={{
          text: "VAULT ACCESS: 02:14 UTC",
          startFrame: 215,
          durationInFrames: 32,
        }}
        stamp={{
          text: "VERIFIED",
          appearFrame: 242,
          color: "#38BDF8",
          rotation: -12,
          position: "top-right",
        }}
        entrance="slide-in"
        appearFrame={175}
      />

      {/* RedString 1: Card 1 -> Card 2 */}
      <RedString
        from={pin1}
        to={pin2}
        startFrame={90}
        durationInFrames={68}
        sag={58}
      />

      {/* RedString 2: Card 2 -> Card 3 */}
      <RedString
        from={pin2}
        to={pin3}
        startFrame={180}
        durationInFrames={58}
        sag={52}
      />

      {/* Stickman 1: Explaining Card 1 (Frames 0-145) */}
      <Stickman
        x={1485}
        y={1840}
        scale={1.08}
        pose="explaining"
        expression="curious"
        appearFrame={0}
        exitFrame={140}
      />

      {/* Stickman 2: Pointing left & alarmed as the full conspiracy connects (Frames 195-300) */}
      <Stickman
        x={3595}
        y={2040}
        scale={1.15}
        pose="pointing_left"
        expression="alarmed"
        appearFrame={195}
      />
    </CorkboardWorld>
  );
};
