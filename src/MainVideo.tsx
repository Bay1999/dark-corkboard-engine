import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BATCH1_DURATION, Batch1 } from "./scenes/Batch1";
import { BATCH2_DURATION, Batch2 } from "./scenes/Batch2";
import { BATCH3_DURATION, Batch3 } from "./scenes/Batch3";
import { BATCH4_DURATION, Batch4 } from "./scenes/Batch4";
import { BATCH5_DURATION, Batch5 } from "./scenes/Batch5";

export const MAIN_VIDEO_DURATION = 18960;

/**
 * Full 10m32s investigative documentary master timeline (18,960 frames @ 30fps).
 * Carries a single continuous master voiceover track across all batches.
 */
export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#141210",
        translate: "2px 0px"
      }}
    >
      <Audio src={staticFile("audio/voiceover.mp3")} startFrom={0} />

      <Sequence durationInFrames={BATCH1_DURATION + 45} name="Batch1">
        <Batch1 />
      </Sequence>

      <Sequence
        from={BATCH1_DURATION}
        durationInFrames={BATCH2_DURATION + 40}
        name="Batch2"
      >
        <Batch2 />
      </Sequence>

      <Sequence
        from={BATCH1_DURATION + BATCH2_DURATION}
        durationInFrames={BATCH3_DURATION + 40}
        name="Batch3"
      >
        <Batch3 />
      </Sequence>

      <Sequence
        from={BATCH1_DURATION + BATCH2_DURATION + BATCH3_DURATION}
        durationInFrames={BATCH4_DURATION + 40}
        name="Batch4"
      >
        <Batch4 />
      </Sequence>

      <Sequence
        from={
          BATCH1_DURATION + BATCH2_DURATION + BATCH3_DURATION + BATCH4_DURATION
        }
        durationInFrames={BATCH5_DURATION}
        name="Batch5"
      >
        <Batch5 />
      </Sequence>
    </AbsoluteFill>
  );
};
