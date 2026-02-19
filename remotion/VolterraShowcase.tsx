import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  CTAOutro,
  FeatureGrid,
  HeroSection,
  LogoIntro,
  PortalMap,
  StatsCounter,
} from "./components";

/**
 * VolterraShowcase - 10-second promotional video
 *
 * Shot breakdown:
 * 1. Logo Intro (0-44 frames, 1.5s) - Logo + tagline fade in
 * 2. Hero Section (45-104 frames, 2.0s) - Website hero with zoom
 * 3. Stats Counter (105-164 frames, 2.0s) - Animated numbers
 * 4. Feature Grid (165-224 frames, 2.0s) - Bento grid reveal
 * 5. Portal Map (225-269 frames, 1.5s) - Interactive map
 * 6. CTA Outro (270-299 frames, 1.0s) - Logo + URL + tagline
 *
 * Total: 300 frames at 30fps = 10 seconds
 */
export const VolterraShowcase: React.FC = () => {
  // Transition timing configuration
  const transitionDuration = 15; // frames for transitions

  return (
    <TransitionSeries>
      {/* Shot 1: Logo Intro */}
      <TransitionSeries.Sequence durationInFrames={45}>
        <LogoIntro />
      </TransitionSeries.Sequence>

      {/* Transition: Slide from right */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: transitionDuration })}
      />

      {/* Shot 2: Hero Section */}
      <TransitionSeries.Sequence durationInFrames={60}>
        <HeroSection />
      </TransitionSeries.Sequence>

      {/* Transition: Fade */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: transitionDuration })}
      />

      {/* Shot 3: Stats Counter */}
      <TransitionSeries.Sequence durationInFrames={60}>
        <StatsCounter />
      </TransitionSeries.Sequence>

      {/* Transition: Wipe */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={linearTiming({ durationInFrames: transitionDuration })}
      />

      {/* Shot 4: Feature Grid */}
      <TransitionSeries.Sequence durationInFrames={60}>
        <FeatureGrid />
      </TransitionSeries.Sequence>

      {/* Transition: Slide from bottom */}
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: transitionDuration })}
      />

      {/* Shot 5: Portal Map */}
      <TransitionSeries.Sequence durationInFrames={45}>
        <PortalMap />
      </TransitionSeries.Sequence>

      {/* Transition: Fade */}
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: transitionDuration })}
      />

      {/* Shot 6: CTA Outro */}
      <TransitionSeries.Sequence durationInFrames={30}>
        <CTAOutro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
