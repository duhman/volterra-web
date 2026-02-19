"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroButton {
  text: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface ImmersiveHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  buttons?: HeroButton[];
  imageSrc: string;
  imageAlt: string;
  theme?: "dark" | "light";
}

export function ImmersiveHero({
  title,
  subtitle,
  description,
  buttons = [],
  imageSrc,
  imageAlt,
  theme = "light",
}: ImmersiveHeroProps) {
  const isDark = theme === "dark";
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Scroll-linked animations (desktop only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth spring physics for animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Parallax transforms (only apply on desktop + no reduced motion)
  const shouldAnimate = !prefersReducedMotion && !isMobile;
  const imageY = useTransform(
    smoothProgress,
    [0, 1],
    shouldAnimate ? ["0%", "10%"] : ["0%", "0%"]
  );
  const imageScale = useTransform(
    smoothProgress,
    [0, 1],
    shouldAnimate ? [1, 1.05] : [1, 1]
  );
  const textY = useTransform(
    smoothProgress,
    [0, 1],
    shouldAnimate ? ["0%", "-5%"] : ["0%", "0%"]
  );
  const heroOpacity = useTransform(
    smoothProgress,
    [0, 0.7],
    shouldAnimate ? [1, 0] : [1, 1]
  );

  // Hide scroll indicator on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollIndicator(false);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setShowScrollIndicator(true);
      }, 5000);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Animation variants based on motion preferences
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1 }
      : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const imageVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, scale: 1 }
      : { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const bgClass = isDark ? "bg-dark" : "bg-light";
  const textClass = isDark ? "text-light" : "text-dark";

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: shouldAnimate ? heroOpacity : 1 }}
      className={cn(
        "relative flex items-center overflow-hidden",
        // Mobile: use svh for better mobile viewport handling
        "min-h-[100svh] lg:min-h-[90vh]",
        // Reduce padding on mobile to show CTA faster
        "pt-8 lg:pt-0",
        bgClass,
        textClass
      )}
    >
      {/* Background Decorative Elements */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {/* Gradient blobs - simplified on mobile */}
        <div
          className={cn(
            "absolute -top-[20%] -left-[15%] w-[60%] h-[60%] rounded-full blur-[100px] lg:blur-[120px]",
            isDark ? "bg-sea/15" : "bg-sea/20"
          )}
        />
        <div
          className={cn(
            "absolute top-[50%] -right-[15%] w-[50%] h-[50%] rounded-full blur-[100px] lg:blur-[120px]",
            isDark ? "bg-highlight/10" : "bg-highlight/15"
          )}
        />
      </div>

      <div className="container-marketing relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            style={{ y: shouldAnimate ? textY : 0 }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col space-y-6 lg:space-y-8 max-w-2xl order-1 lg:order-1"
          >
            {/* Subtitle Badge */}
            {subtitle && (
              <motion.div variants={itemVariants}>
                <div
                  className={cn(
                    "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border w-fit",
                    isDark
                      ? "border-alabaster/20 bg-light/5"
                      : "border-daintree/15 bg-dark/5"
                  )}
                >
                  <span
                    className="w-2 h-2 rounded-full bg-sea animate-pulse-subtle"
                    aria-hidden="true"
                  />
                  {subtitle}
                </div>
              </motion.div>
            )}

            {/* Title */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight"
            >
              {title}
            </motion.h1>

            {/* Description */}
            {description && (
              <motion.p
                variants={itemVariants}
                className={cn(
                  "text-xl lg:text-2xl leading-relaxed max-w-lg",
                  isDark ? "text-light/75" : "text-dark/70"
                )}
              >
                {description}
              </motion.p>
            )}

            {/* Buttons */}
            {buttons.length > 0 && (
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2"
              >
                {buttons.map((button, index) => (
                  <Link
                    key={index}
                    href={button.href}
                    className={cn(
                      "group inline-flex items-center justify-center gap-2 px-6 py-3.5 lg:px-8 lg:py-4 rounded-xl font-semibold text-base lg:text-lg transition-all min-tap-target focus-ring",
                      button.variant === "secondary"
                        ? isDark
                          ? "bg-transparent border-2 border-alabaster/30 hover:bg-light hover:text-dark hover:border-alabaster"
                          : "bg-transparent border-2 border-daintree/20 hover:bg-dark hover:text-light hover:border-daintree"
                        : isDark
                        ? "bg-light text-dark hover:bg-sea hover:text-light shadow-lg shadow-alabaster/10"
                        : "bg-sea text-light hover:bg-dark shadow-lg shadow-sea/20"
                    )}
                  >
                    {button.text}
                    <ArrowRight
                      size={18}
                      className={cn(
                        "transition-transform group-hover:translate-x-0.5",
                        prefersReducedMotion && "group-hover:translate-x-0"
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </motion.div>
            )}
          </motion.div>

          {/* Hero Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative order-2 lg:order-2"
          >
            <div className="relative h-[350px] sm:h-[450px] lg:h-[600px] xl:h-[650px] w-full">
              {/* Image Container */}
              <motion.div
                style={{
                  y: shouldAnimate ? imageY : 0,
                  scale: shouldAnimate ? imageScale : 1,
                }}
                className="absolute inset-0 rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl lg:rotate-1"
              >
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />

                {/* Overlay Gradient */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Floating Cards - Desktop only */}
              {!isMobile && !prefersReducedMotion && (
                <>
                  {/* Stats Card */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="absolute bottom-6 -left-4 lg:bottom-12 lg:-left-8 p-5 glass-panel rounded-2xl max-w-[240px]"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-sea flex items-center justify-center text-light font-bold text-sm">
                        98%
                      </div>
                      <div className="text-sm font-medium text-dark">
                        Kundetilfredshet
                      </div>
                    </div>
                    <div className="h-2 bg-dark/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "98%" }}
                        transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
                        className="h-full bg-sea rounded-full"
                      />
                    </div>
                  </motion.div>

                  {/* Status Badge */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1 }}
                    className="absolute top-8 -right-2 lg:top-16 lg:-right-6 p-3 px-4 glass-panel rounded-xl"
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-dark">
                      <span
                        className="w-2.5 h-2.5 bg-accent rounded-full animate-pulse-subtle"
                        aria-hidden="true"
                      />
                      Klar for fremtiden
                    </span>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - Desktop only */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: showScrollIndicator ? 0.6 : 0,
            y: showScrollIndicator ? 0 : 10,
          }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { y: [0, 6, 0] }
            }
            transition={
              prefersReducedMotion
                ? {}
                : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            }
            className={cn(
              "w-6 h-10 rounded-full border-2 flex items-start justify-center p-1.5",
              isDark ? "border-alabaster/40" : "border-daintree/30"
            )}
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? {}
                  : { y: [0, 10, 0] }
              }
              transition={
                prefersReducedMotion
                  ? {}
                  : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
              }
              className={cn(
                "w-1 h-2.5 rounded-full",
                isDark ? "bg-light/60" : "bg-dark/50"
              )}
            />
          </motion.div>
        </motion.div>
      )}
    </motion.section>
  );
}
