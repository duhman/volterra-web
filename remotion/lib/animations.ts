import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Standard spring configuration for smooth animations
 */
export const springConfig = {
  damping: 20,
  stiffness: 200,
  mass: 1,
};

/**
 * Fast spring for snappy animations
 */
export const fastSpringConfig = {
  damping: 25,
  stiffness: 300,
  mass: 0.8,
};

/**
 * Slow spring for gentle animations
 */
export const slowSpringConfig = {
  damping: 15,
  stiffness: 120,
  mass: 1.2,
};

/**
 * Hook for fade-in animation
 */
export function useFadeIn(delay: number = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });

  return Math.max(0, Math.min(1, opacity));
}

/**
 * Hook for slide-up animation with fade
 */
export function useSlideUp(delay: number = 0, distance: number = 50) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });

  const clampedProgress = Math.max(0, Math.min(1, progress));

  return {
    opacity: clampedProgress,
    translateY: interpolate(clampedProgress, [0, 1], [distance, 0]),
  };
}

/**
 * Hook for scale animation
 */
export function useScale(
  delay: number = 0,
  fromScale: number = 0.8,
  toScale: number = 1,
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });

  const clampedProgress = Math.max(0, Math.min(1, progress));

  return interpolate(clampedProgress, [0, 1], [fromScale, toScale]);
}

/**
 * Hook for counting animation (animates a number from 0 to target)
 */
export function useCountUp(
  target: number,
  duration: number = 60,
  delay: number = 0,
) {
  const frame = useCurrentFrame();

  const adjustedFrame = Math.max(0, frame - delay);
  const progress = Math.min(1, adjustedFrame / duration);

  // Ease-out cubic for natural counting feel
  const eased = 1 - Math.pow(1 - progress, 3);

  return Math.round(eased * target);
}

/**
 * Format number with Norwegian locale (space as thousand separator)
 */
export function formatNumber(num: number): string {
  return num.toLocaleString("nb-NO");
}

/**
 * Hook for staggered animations in a list
 */
export function useStaggeredFadeIn(
  index: number,
  staggerDelay: number = 10,
  baseDelay: number = 0,
) {
  const totalDelay = baseDelay + index * staggerDelay;
  return useFadeIn(totalDelay);
}

/**
 * Hook for zoom effect on images
 */
export function useZoom(
  duration: number,
  fromScale: number = 1,
  toScale: number = 1.05,
) {
  const frame = useCurrentFrame();

  const progress = Math.min(1, frame / duration);

  return interpolate(progress, [0, 1], [fromScale, toScale], {
    extrapolateRight: "clamp",
  });
}

/**
 * Hook for fade-out animation
 */
export function useFadeOut(startFrame: number, duration: number = 15) {
  const frame = useCurrentFrame();

  if (frame < startFrame) return 1;

  const progress = (frame - startFrame) / duration;
  return Math.max(0, 1 - progress);
}
