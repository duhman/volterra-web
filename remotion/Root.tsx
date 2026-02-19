import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { VolterraShowcase } from "./VolterraShowcase";

export const RemotionRoot = () => {
  return (
    <>
      {/* Main 10-second showcase video */}
      <Composition
        id="VolterraShowcase"
        component={VolterraShowcase}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Original test composition */}
      <Composition
        id="MyComposition"
        component={MyComposition}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
