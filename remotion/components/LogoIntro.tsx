import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { spring, useVideoConfig } from "remotion";
import { colors, typography } from "../lib/colors";

export const LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo fades in first
  const logoOpacity = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 150 },
    from: 0.8,
    to: 1,
  });

  // Tagline fades in after logo (delay of 15 frames)
  const taglineOpacity = spring({
    frame: frame - 15,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const taglineY = spring({
    frame: frame - 15,
    fps,
    config: { damping: 20, stiffness: 200 },
    from: 20,
    to: 0,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${colors.dark} 0%, #2d2d4a 100%)`,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 40,
      }}
    >
      {/* Volterra Logo */}
      <div
        style={{
          opacity: Math.max(0, logoOpacity),
          transform: `scale(${Math.max(0.8, logoScale)})`,
        }}
      >
        <Img
          src={staticFile("volterra-logo-white.svg")}
          style={{
            width: 400,
            height: "auto",
          }}
        />
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: Math.max(0, taglineOpacity),
          transform: `translateY(${taglineY}px)`,
        }}
      >
        <p
          style={{
            color: colors.white,
            fontSize: typography.fontSize.h3,
            fontFamily: typography.fontFamily.body,
            textAlign: "center",
            margin: 0,
            letterSpacing: "0.02em",
          }}
        >
          Elbillading i borettslag og sameie
        </p>
      </div>
    </AbsoluteFill>
  );
};
