"use client";

import Image from "next/image";
import { useState } from "react";

interface HeartIconProps {
  className?: string;
  size?: number;
}

const FALLBACK_IMAGE =
  "https://cdn.sanity.io/images/your-sanity-project/production/8b1072471316d152baa9aa577dd3a808667fa739-2396x1647.svg?fit=clip&auto=format";

export function HeartIcon({ className = "", size = 96 }: HeartIconProps) {
  const [imageSrc, setImageSrc] = useState("/heart-icon.png");

  const handleImageError = () => {
    setImageSrc(FALLBACK_IMAGE);
  };

  return (
    <div
      className={`relative flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={imageSrc}
        alt="Hjerte"
        fill
        sizes={`${size}px`}
        className="object-contain"
        unoptimized={imageSrc.includes("sanity.io")}
        onError={handleImageError}
      />
    </div>
  );
}
