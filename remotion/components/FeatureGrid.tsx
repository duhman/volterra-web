import { AbsoluteFill, useCurrentFrame } from "remotion";
import { spring, useVideoConfig } from "remotion";
import { colors, typography } from "../lib/colors";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
  accentColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  delay,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 180 },
  });

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 150 },
    from: 0.9,
    to: 1,
  });

  const translateY = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 180 },
    from: 30,
    to: 0,
  });

  return (
    <div
      style={{
        opacity: Math.max(0, opacity),
        transform: `scale(${Math.max(0.9, scale)}) translateY(${translateY}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        padding: 40,
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        borderRadius: 24,
        border: "1px solid rgba(255, 255, 255, 0.08)",
        flex: 1,
        minWidth: 380,
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          backgroundColor: accentColor,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 32,
        }}
      >
        {icon}
      </div>

      {/* Title */}
      <h3
        style={{
          fontSize: typography.fontSize.h3,
          fontWeight: 600,
          color: colors.white,
          fontFamily: typography.fontFamily.display,
          margin: 0,
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: typography.fontSize.body,
          color: colors.white,
          opacity: 0.7,
          fontFamily: typography.fontFamily.body,
          margin: 0,
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>
    </div>
  );
};

const features = [
  {
    icon: "🏠",
    title: "Eie eller leie",
    description: "Velg modellen som passer din situasjon",
    accentColor: colors.accent,
  },
  {
    icon: "🔒",
    title: "Sikkerhet",
    description: "Trygg og autorisert tilgang for alle",
    accentColor: colors.highlight,
  },
  {
    icon: "📊",
    title: "Administrasjon",
    description: "Full oversikt og kontroll i portalen",
    accentColor: colors.accent,
  },
  {
    icon: "⚡",
    title: "Smart lading",
    description: "Automatisk lastbalansering og optimering",
    accentColor: colors.highlight,
  },
];

export const FeatureGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleOpacity = spring({
    frame,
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
        gap: 50,
        padding: 80,
      }}
    >
      {/* Section Title */}
      <h2
        style={{
          opacity: Math.max(0, titleOpacity),
          fontSize: typography.fontSize.h2,
          fontWeight: 600,
          color: colors.white,
          fontFamily: typography.fontFamily.display,
          margin: 0,
          textAlign: "center",
        }}
      >
        Alt du trenger
      </h2>

      {/* Feature Grid - 2x2 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 30,
          maxWidth: 1000,
        }}
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            delay={10 + index * 10}
            accentColor={feature.accentColor}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
