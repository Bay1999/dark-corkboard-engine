import React from "react";
import { AbsoluteFill, Audio, Composition, staticFile } from "remotion";
import { MyComposition } from "./Composition";
import { MAIN_VIDEO_DURATION, MainVideo } from "./MainVideo";
import { EnginePreview } from "./compositions/EnginePreview";
import { StickmanTest } from "./compositions/StickmanTest";
import { BATCH1_DURATION, Batch1 } from "./scenes/Batch1";
import { ModuleShowcase } from "./scenes/ModuleShowcase";

const Batch1Preview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Audio src={staticFile("audio/voiceover.mp3")} startFrom={0} />
      <Batch1 />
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
