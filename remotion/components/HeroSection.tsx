import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { colors } from "../lib/colors";

export const HeroSection: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle zoom effect: scale 1.0 → 1.05 over 60 frames
  const scale = interpolate(frame, [0, 60], [1, 1.05], {
    extrapolateRight: "clamp",
  });

  // Slight pan effect
  const translateY = interpolate(frame, [0, 60], [0, -10], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.dark,
        overflow: "hidden",
      }}
    >
      {/* Hero Screenshot with zoom effect */}
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      >
        <Img
          src={staticFile("remotion/hero.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Subtle vignette overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(ellipse at center, transparent 60%, rgba(26, 26, 46, 0.3) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
