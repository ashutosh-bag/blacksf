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
 *
 * - While paused / zooming (`!isPlaying`), displays `hero-preview.jpg` at `object-cover`
 *   so the Black Soldier Fly silhouette stays filled edge-to-edge on all devices.
 * - Once the SVG finishes zooming out (`isPlaying`), switches seamlessly to `object-contain`
 *   over an ambient blurred backdrop (unless a dedicated `mobileVideoSrc` is active),
 *   ensuring zero horizontal text/chart cropping on portrait phones, tablets, and ultrawides.
 */
export function HeroVideoStage({
  isPlaying,
  isMuted,
  resetSignal,
}: HeroVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const startedFromZeroRef = useRef(false);
  const [hasActiveVideoFrame, setHasActiveVideoFrame] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  const desktopVideoSrc = SITE_MEDIA.hero.videoSrc;
  const mobileVideoSrc = SITE_MEDIA.hero.mobileVideoSrc;
  const desktopPosterSrc = SITE_MEDIA.hero.posterSrc;
  const mobilePosterSrc = SITE_MEDIA.hero.mobilePosterSrc;

  useEffect(() => {
    const mql = window.matchMedia("(orientation: portrait)");
    const syncOrientation = () => setIsPortrait(mql.matches);
    const rafId = window.requestAnimationFrame(syncOrientation);
    mql.addEventListener("change", syncOrientation);
    return () => {
      window.cancelAnimationFrame(rafId);
      mql.removeEventListener("change", syncOrientation);
    };
  }, []);

  const usingDedicatedMobileVideo = Boolean(isPortrait && mobileVideoSrc);
  const activeVideoSrc = usingDedicatedMobileVideo
    ? mobileVideoSrc
    : desktopVideoSrc;
  const activePosterSrc =
    isPortrait && mobilePosterSrc ? mobilePosterSrc : desktopPosterSrc;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVideoSrc) return;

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
  }, [isPlaying, isMuted, activeVideoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    startedFromZeroRef.current = false;

    if (video && activeVideoSrc) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata
      }
    }
  }, [resetSignal, activeVideoSrc]);

  if (!activeVideoSrc) {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#D7D9D8] via-[#E8E9E7] to-[#C8CBC9]" />
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#10373F]">
      {/* Ambient blurred backdrop so letterboxed areas on portrait/ultrawide screens blend smoothly */}
      {activePosterSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={activePosterSrc}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl brightness-50"
        />
      )}

      {/* Active responsive video: full-frame object-contain by default so no text/charts clip on mobile */}
      <video
        ref={videoRef}
        src={activeVideoSrc}
        poster={activePosterSrc ?? undefined}
        playsInline
        loop
        muted={isMuted}
        preload="auto"
        onPlaying={() => setHasActiveVideoFrame(true)}
        onPause={() => setHasActiveVideoFrame(false)}
        className={`relative z-10 h-full w-full ${
          usingDedicatedMobileVideo ? "object-cover" : "object-contain"
        }`}
      />

      {/* Full-bleed paused preview inside the closed/zooming BSF SVG window before playback starts */}
      {activePosterSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={activePosterSrc}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-20 h-full w-full object-cover transition-opacity duration-300 ${
            isPlaying && hasActiveVideoFrame ? "opacity-0" : "opacity-100"
          }`}
        />
      )}
    </div>
  );
}
