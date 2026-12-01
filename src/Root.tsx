import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { EnginePreview } from "./compositions/EnginePreview";
import { StickmanTest } from "./compositions/StickmanTest";
import { ModuleShowcase } from "./scenes/ModuleShowcase";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
