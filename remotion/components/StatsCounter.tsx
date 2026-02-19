import { AbsoluteFill, useCurrentFrame } from "remotion";
import { spring, useVideoConfig } from "remotion";
import { colors, typography } from "../lib/colors";

interface StatCardProps {
  value: number;
  label: string;
  suffix?: string;
  delay: number;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({
  value,
  label,
  suffix = "",
  delay,
  color,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Card entrance animation
  const cardOpacity = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const cardScale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 150 },
    from: 0.8,
    to: 1,
  });

  // Number counting animation
  const countDuration = 50;
  const adjustedFrame = Math.max(0, frame - delay);
  const countProgress = Math.min(1, adjustedFrame / countDuration);
  const eased = 1 - Math.pow(1 - countProgress, 3);
  const displayValue = Math.round(eased * value);

  // Format with Norwegian locale (space as thousand separator)
  const formattedValue = displayValue.toLocaleString("nb-NO");

  return (
    <div
      style={{
        opacity: Math.max(0, cardOpacity),
        transform: `scale(${Math.max(0.8, cardScale)})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        padding: "40px 60px",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        borderRadius: 20,
        border: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <span
        style={{
          fontSize: typography.fontSize.hero,
          fontWeight: 700,
          color: color,
          fontFamily: typography.fontFamily.display,
          lineHeight: 1,
        }}
      >
        {formattedValue}
        {suffix}
      </span>
      <span
        style={{
          fontSize: typography.fontSize.body,
          color: colors.white,
          opacity: 0.8,
          fontFamily: typography.fontFamily.body,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const StatsCounter: React.FC = () => {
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
        gap: 60,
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
        Norge stoler på Volterra
      </h2>

      {/* Stats Grid */}
      <div
        style={{
          display: "flex",
          gap: 60,
          justifyContent: "center",
        }}
      >
        <StatCard
          value={1800}
          label="Ladere"
          suffix="+"
          delay={10}
          color={colors.accent}
        />
        <StatCard
          value={190000}
          label="Parkeringsplasser"
          delay={20}
          color={colors.highlight}
        />
        <StatCard
          value={30000}
          label="Brukere"
          suffix="+"
          delay={30}
          color={colors.accent}
        />
      </div>
    </AbsoluteFill>
  );
};
