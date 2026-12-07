"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_MEDIA } from "@/config/media";

interface HeroVideoStageProps {
  isPlaying: boolean;
  isMuted: boolean;
  resetSignal: number;
}

/**
 * Renders the background video behind the Black Soldier Fly SVG window.
 * Uses an always-painted static preview frame (`hero-preview.jpg`) so iOS Safari
 * immediately reveals crisp imagery through the SVG cutout at initial load—even
 * before WebKit decodes video frames—while strictly keeping the video paused
 * until `isPlaying` flips true after full SVG zoom-out.
 */
export function HeroVideoStage({
  isPlaying,
  isMuted,
  resetSignal,
}: HeroVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const startedFromZeroRef = useRef(false);
  const [hasActiveVideoFrame, setHasActiveVideoFrame] = useState(false);

  const customVideoSrc = SITE_MEDIA.hero.videoSrc;
  const posterSrc = SITE_MEDIA.hero.posterSrc;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !customVideoSrc) return;

    video.muted = isMuted;

    if (isPlaying) {
      if (!startedFromZeroRef.current) {
        startedFromZeroRef.current = true;
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek errors if metadata is still loading on slow connections
        }
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
      }
    } else {
      video.pause();
    }
  }, [isPlaying, isMuted, customVideoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    startedFromZeroRef.current = false;

    if (video && customVideoSrc) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata
      }
    }
  }, [resetSignal, customVideoSrc]);

  if (!customVideoSrc) {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#D7D9D8] via-[#E8E9E7] to-[#C8CBC9]" />
    );
  }

  return (
    <div className="relative h-full w-full bg-[#1C1B18]">
      {/* Real HTML5 video kept strictly paused until SVG completely zooms out */}
      <video
        ref={videoRef}
        src={customVideoSrc}
        poster={posterSrc ?? undefined}
        playsInline
        loop
        muted={isMuted}
        preload="auto"
        onPlaying={() => setHasActiveVideoFrame(true)}
        onPause={() => setHasActiveVideoFrame(false)}
        className="h-full w-full object-cover"
      />

      {/* Guaranteed iPhone/iOS first-paint preview frame while video stays paused */}
      {posterSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isPlaying && hasActiveVideoFrame ? "opacity-0" : "opacity-100"
          }`}
        />
      )}
    </div>
  );
}
