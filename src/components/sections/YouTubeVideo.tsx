"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface YouTubeVideoProps {
  videoId: string;
  title: string;
  thumbnailQuality?:
    | "default"
    | "medium"
    | "high"
    | "standard"
    | "maxresdefault"
    | "hqdefault";
  autoplay?: boolean;
  className?: string;
}

export function YouTubeVideo({
  videoId,
  title,
  thumbnailQuality = "maxresdefault",
  autoplay = false,
  className = "",
}: YouTubeVideoProps) {
  const [isLoaded, setIsLoaded] = useState(autoplay);
  const [thumbnailError, setThumbnailError] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/${thumbnailQuality}.jpg`;
  const fallbackThumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1${
    autoplay ? "&autoplay=1" : ""
  }`;

  const handlePlay = () => {
    setIsLoaded(true);
  };

  const handleThumbnailError = () => {
    if (!thumbnailError) {
      setThumbnailError(true);
    }
  };

  return (
    <div className={cn("relative w-full h-full", className)}>
      {!isLoaded ? (
        <button
          onClick={handlePlay}
          className="absolute inset-0 w-full h-full flex items-center justify-center group cursor-pointer rounded-2xl overflow-hidden focus-ring"
          aria-label={`Spill av video: ${title}`}
          type="button"
        >
          {/* Thumbnail */}
          <img
            src={thumbnailError ? fallbackThumbnailUrl : thumbnailUrl}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            onError={handleThumbnailError}
            aria-hidden="true"
          />

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-dark/20 group-hover:bg-dark/30 transition-colors duration-200"
            aria-hidden="true"
          />

          {/* Play Button */}
          <div className="relative z-10">
            {/* Glow effect */}
            <div
              className="absolute inset-0 bg-light/80 rounded-full blur-xl scale-150 group-hover:bg-light/90 transition-all duration-200"
              aria-hidden="true"
            />
            {/* Button */}
            <div className="relative bg-sea text-light rounded-full p-5 lg:p-6 group-hover:scale-105 transition-transform duration-200 shadow-xl">
              <Play className="w-10 h-10 lg:w-12 lg:h-12 fill-current ml-1" aria-hidden="true" />
            </div>
          </div>

          {/* Screen reader text */}
          <span className="sr-only">Spill av video: {title}</span>
        </button>
      ) : (
        <iframe
          className="absolute inset-0 w-full h-full rounded-2xl"
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      )}
    </div>
  );
}
