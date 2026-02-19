import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { spring, useVideoConfig } from "remotion";
import { colors, typography } from "../lib/colors";

interface MapPinProps {
  x: number;
  y: number;
  delay: number;
  status: "available" | "charging" | "offline";
}

const MapPin: React.FC<MapPinProps> = ({ x, y, delay, status }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 300 },
    from: 0,
    to: 1,
  });

  const opacity = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const statusColors = {
    available: colors.accent,
    charging: "#3b82f6",
    offline: "#6b7280",
  };

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -100%) scale(${Math.max(0, scale)})`,
        opacity: Math.max(0, opacity),
      }}
    >
      {/* Pin */}
      <div
        style={{
          width: 24,
          height: 32,
          backgroundColor: statusColors[status],
          borderRadius: "50% 50% 50% 0",
          transform: "rotate(-45deg)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          border: "2px solid white",
        }}
      />
      {/* Pulse effect for available */}
      {status === "available" && (
        <div
          style={{
            position: "absolute",
            top: -4,
            left: -4,
            width: 32,
            height: 32,
            borderRadius: "50%",
            backgroundColor: statusColors[status],
            opacity: 0.3,
          }}
        />
      )}
    </div>
  );
};

// Mock pin positions (relative to image)
const pins: Array<{
  x: number;
  y: number;
  status: "available" | "charging" | "offline";
}> = [
  { x: 25, y: 40, status: "available" },
  { x: 35, y: 55, status: "charging" },
  { x: 45, y: 35, status: "available" },
  { x: 55, y: 60, status: "available" },
  { x: 65, y: 45, status: "offline" },
  { x: 75, y: 50, status: "charging" },
];

export const PortalMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleOpacity = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  // Map zoom effect
  const mapScale = interpolate(frame, [0, 45], [1.05, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.dark,
        overflow: "hidden",
      }}
    >
      {/* Background gradient overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 200,
          background: `linear-gradient(180deg, ${colors.dark} 0%, transparent 100%)`,
          zIndex: 10,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          zIndex: 20,
          textAlign: "center",
        }}
      >
        <h2
          style={{
            opacity: Math.max(0, titleOpacity),
            fontSize: typography.fontSize.h2,
            fontWeight: 600,
            color: colors.white,
            fontFamily: typography.fontFamily.display,
            margin: 0,
            textShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          Interaktivt anleggskart
        </h2>
      </div>

      {/* Map Container */}
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${mapScale})`,
        }}
      >
        {/* Map Image */}
        <div
          style={{
            position: "relative",
            width: "90%",
            height: "80%",
            marginTop: 80,
          }}
        >
          <Img
            src={staticFile("remotion/portal-map.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: 24,
              boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
            }}
          />

          {/* Animated Pins */}
          {pins.map((pin, index) => (
            <MapPin
              key={index}
              x={pin.x}
              y={pin.y}
              status={pin.status}
              delay={15 + index * 5}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          zIndex: 20,
        }}
      >
        {[
          { color: colors.accent, label: "Available" },
          { color: "#3b82f6", label: "Charging" },
          { color: "#6b7280", label: "Offline" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              opacity: frame > 20 ? 1 : 0,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: item.color,
              }}
            />
            <span
              style={{
                color: colors.white,
                fontSize: typography.fontSize.small,
                fontFamily: typography.fontFamily.body,
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
