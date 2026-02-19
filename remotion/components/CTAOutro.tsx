import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { spring, useVideoConfig } from "remotion";
import { colors, typography } from "../lib/colors";

export const CTAOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation
  const logoOpacity = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 150 },
    from: 0.9,
    to: 1,
  });

  // URL animation (delayed)
  const urlOpacity = spring({
    frame: frame - 8,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  // Tagline animation (more delayed)
  const taglineOpacity = spring({
    frame: frame - 15,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${colors.dark} 0%, #2d2d4a 100%)`,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 30,
      }}
    >
      {/* Volterra Logo */}
      <div
        style={{
          opacity: Math.max(0, logoOpacity),
          transform: `scale(${Math.max(0.9, logoScale)})`,
        }}
      >
        <Img
          src={staticFile("volterra-logo-white.svg")}
          style={{
            width: 350,
            height: "auto",
          }}
        />
      </div>

      {/* URL */}
      <div
        style={{
          opacity: Math.max(0, urlOpacity),
        }}
      >
        <p
          style={{
            fontSize: typography.fontSize.h2,
            fontWeight: 600,
            color: colors.accent,
            fontFamily: typography.fontFamily.display,
            margin: 0,
            letterSpacing: "0.02em",
          }}
        >
          volterra.example.com
        </p>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: Math.max(0, taglineOpacity),
          display: "flex",
          gap: 20,
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: typography.fontSize.body,
            color: colors.white,
            fontFamily: typography.fontFamily.body,
          }}
        >
          Enkelt
        </span>
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: colors.highlight,
          }}
        />
        <span
          style={{
            fontSize: typography.fontSize.body,
            color: colors.white,
            fontFamily: typography.fontFamily.body,
          }}
        >
          Trygt
        </span>
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: colors.highlight,
          }}
        />
        <span
          style={{
            fontSize: typography.fontSize.body,
            color: colors.white,
            fontFamily: typography.fontFamily.body,
          }}
        >
          Rettferdig
        </span>
      </div>
    </AbsoluteFill>
  );
};
