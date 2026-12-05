import React from "react";
import { AbsoluteFill, Audio, Composition, staticFile } from "remotion";
import { MyComposition } from "./Composition";
import { MAIN_VIDEO_DURATION, MainVideo } from "./MainVideo";
import { EnginePreview } from "./compositions/EnginePreview";
import { StickmanTest } from "./compositions/StickmanTest";
import { BATCH1_DURATION, Batch1 } from "./scenes/Batch1";
import { BATCH2_DURATION, Batch2 } from "./scenes/Batch2";
import { BATCH3_DURATION, Batch3 } from "./scenes/Batch3";
import { BATCH4_DURATION, Batch4 } from "./scenes/Batch4";
import { BATCH5_DURATION, Batch5 } from "./scenes/Batch5";
import { ModuleShowcase } from "./scenes/ModuleShowcase";

const Batch1Preview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Audio src={staticFile("audio/voiceover.mp3")} startFrom={0} />
      <Batch1 />
    </AbsoluteFill>
  );
};

const Batch2Preview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Audio src={staticFile("audio/voiceover.mp3")} startFrom={BATCH1_DURATION} />
      <Batch2 />
    </AbsoluteFill>
  );
};

const Batch3Preview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Audio
        src={staticFile("audio/voiceover.mp3")}
        startFrom={BATCH1_DURATION + BATCH2_DURATION}
      />
      <Batch3 />
    </AbsoluteFill>
  );
};

const Batch4Preview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Audio
        src={staticFile("audio/voiceover.mp3")}
        startFrom={BATCH1_DURATION + BATCH2_DURATION + BATCH3_DURATION}
      />
      <Batch4 />
    </AbsoluteFill>
  );
};

const Batch5Preview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Audio
        src={staticFile("audio/voiceover.mp3")}
        startFrom={
          BATCH1_DURATION + BATCH2_DURATION + BATCH3_DURATION + BATCH4_DURATION
        }
      />
      <Batch5 />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={MainVideo}
        durationInFrames={MAIN_VIDEO_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Batch1Preview"
        component={Batch1Preview}
        durationInFrames={BATCH1_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Batch2Preview"
        component={Batch2Preview}
        durationInFrames={BATCH2_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Batch3Preview"
        component={Batch3Preview}
        durationInFrames={BATCH3_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Batch4Preview"
        component={Batch4Preview}
        durationInFrames={BATCH4_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Batch5Preview"
        component={Batch5Preview}
        durationInFrames={BATCH5_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EnginePreview"
        component={EnginePreview}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="StickmanTest"
        component={StickmanTest}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ModuleShowcase"
        component={ModuleShowcase}
        durationInFrames={2400}
        fps={30}
        width={1920}
        height={1080}
      />
      <MyComposition />
    </>
  );
};
