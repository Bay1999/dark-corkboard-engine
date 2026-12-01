import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BATCH1_DURATION, Batch1 } from "./scenes/Batch1";

export const MAIN_VIDEO_DURATION = 18960;

/**
 * Full 10m32s investigative documentary master timeline (18,960 frames @ 30fps).
 * Carries a single continuous master voiceover track across all batches.
 */
export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Audio src={staticFile("audio/voiceover.mp3")} startFrom={0} />

      <Sequence durationInFrames={BATCH1_DURATION} name="Batch1">
        <Batch1 />
      </Sequence>
    </AbsoluteFill>
  );
};
