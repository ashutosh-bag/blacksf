"use client";

import { useEffect, useRef } from "react";
import { SITE_MEDIA } from "@/config/media";

interface HeroVideoStageProps {
  isPlaying: boolean;
  isMuted: boolean;
  resetSignal: number;
}

interface EditorialCue {
  start: number;
  end: number;
  mode: "studio" | "amber-sweep" | "amber-full" | "split" | "white" | "closing";
  line1?: string;
  line2?: string;
  accent?: string;
}

const LOOP_DURATION = 14;
const PAUSED_PREVIEW_TIME = 0.85;

const EDITORIAL_CUES: EditorialCue[] = [
  { start: 0, end: 1.0, mode: "studio" },
  {
    start: 1.0,
    end: 3.4,
    mode: "amber-sweep",
    line1: "What if",
    line2: "Organic Waste",
  },
  {
    start: 3.4,
    end: 6.2,
    mode: "amber-full",
    line1: "was never really",
    accent: "an ending?",
  },
  {
    start: 6.2,
    end: 9.0,
    mode: "split",
    line1: "What if it was",
    accent: "LIVING VALUE",
  },
  {
    start: 9.0,
    end: 11.4,
    mode: "white",
    accent: "waiting...",
  },
  {
    start: 11.4,
    end: 14.0,
    mode: "closing",
    line1: "waiting",
    accent: "to change form?",
  },
];

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number) {
  const clamped = clamp01(t);
  return 1 - Math.pow(1 - clamped, 3);
}

/**
 * Renders the background video behind the Black Soldier Fly SVG window.
 * Strictly remains paused on frame 0 until `isPlaying` flips true (after full SVG zoom-out).
 */
export function HeroVideoStage({
  isPlaying,
  isMuted,
  resetSignal,
}: HeroVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playbackTimeRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const startedFromZeroRef = useRef(false);
  const customVideoSrc = SITE_MEDIA.hero.videoSrc;

  // Prime a bright paused frame inside the transparent BSF cutout before zoom completes
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !customVideoSrc) return;

    const primeFirstFrame = () => {
      if (!isPlaying && !startedFromZeroRef.current) {
        video.pause();
        video.currentTime = PAUSED_PREVIEW_TIME;
      }
    };

    if (video.readyState >= 2) {
      primeFirstFrame();
    } else {
      video.addEventListener("loadeddata", primeFirstFrame, { once: true });
    }

    return () => {
      video.removeEventListener("loadeddata", primeFirstFrame);
    };
  }, [customVideoSrc, isPlaying]);

  // Real <video> play/pause & audio controller
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !customVideoSrc) return;

    video.muted = isMuted;

    if (isPlaying) {
      if (!startedFromZeroRef.current) {
        startedFromZeroRef.current = true;
        video.currentTime = 0;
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
      video.currentTime = PAUSED_PREVIEW_TIME;
    }
    playbackTimeRef.current = 0;
    lastFrameRef.current = null;
  }, [resetSignal, customVideoSrc]);

  // Built-in editorial fallback canvas when no videoSrc is configured
  useEffect(() => {
    if (customVideoSrc) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(320, Math.round(rect.width * dpr));
      const targetH = Math.max(240, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    const drawStudioSpecimen = (
      w: number,
      h: number,
      time: number,
      fadeAlpha: number
    ) => {
      if (fadeAlpha <= 0.01) return;

      ctx.save();
      ctx.globalAlpha = fadeAlpha;

      const bgGrad = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        w * 0.05,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.72
      );
      bgGrad.addColorStop(0, "#F5F6F5");
      bgGrad.addColorStop(1, "#DCDEE0");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.52;
      const cy = h * 0.5;
      const minDim = Math.min(w, h);
      const drift = time * 0.35;

      const forms = [
        { rx: 0.24, ry: 0.14, rot: -0.35 + drift * 0.08, x: -0.06, y: 0.02, c: "rgba(38, 114, 72, 0.38)" },
        { rx: 0.2, ry: 0.11, rot: 0.48 - drift * 0.06, x: 0.07, y: -0.04, c: "rgba(22, 92, 65, 0.42)" },
        { rx: 0.16, ry: 0.09, rot: 0.12 + drift * 0.04, x: 0.01, y: 0.08, c: "rgba(92, 160, 88, 0.36)" },
        { rx: 0.13, ry: 0.08, rot: -0.68, x: -0.1, y: -0.08, c: "rgba(245, 166, 0, 0.34)" },
      ];

      for (const f of forms) {
        ctx.save();
        ctx.translate(cx + f.x * minDim, cy + f.y * minDim);
        ctx.rotate(f.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, f.rx * minDim, f.ry * minDim, 0, 0, Math.PI * 2);
        ctx.fillStyle = f.c;
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      resize();
      const w = canvas.width;
      const h = canvas.height;

      if (isPlaying) {
        if (lastFrameRef.current !== null) {
          const dt = Math.min((now - lastFrameRef.current) / 1000, 0.1);
          playbackTimeRef.current =
            (playbackTimeRef.current + dt) % LOOP_DURATION;
        }
        lastFrameRef.current = now;
      } else {
        lastFrameRef.current = null;
      }

      const t = playbackTimeRef.current;
      const activeCue =
        EDITORIAL_CUES.find((c) => t >= c.start && t < c.end) ??
        EDITORIAL_CUES[0];
      const localProgress = clamp01(
        (t - activeCue.start) / Math.max(0.001, activeCue.end - activeCue.start)
      );

      drawStudioSpecimen(
        w,
        h,
        t,
        activeCue.mode === "studio" || activeCue.mode === "amber-sweep" ? 1 : 0
      );

      const minDim = Math.min(w, h);
      const displaySize = Math.max(28, Math.round(minDim * 0.088));
      const fontStack =
        '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif';

      if (activeCue.mode === "amber-full") {
        ctx.fillStyle = "#F5A600";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.font = `800 ${displaySize}px ${fontStack}`;
        ctx.fillText(activeCue.accent ?? "", w * 0.5, h * 0.5);
      } else if (activeCue.mode === "closing") {
        ctx.fillStyle = "#F5A600";
        ctx.fillRect(0, 0, w, h);
        const rise = easeOutCubic(localProgress * 1.5);
        ctx.save();
        ctx.globalAlpha = rise;
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.font = `800 ${displaySize}px ${fontStack}`;
        ctx.fillText(activeCue.accent ?? "", w * 0.5, h * 0.5);
        ctx.restore();
      }

      if (isPlaying) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, resetSignal, customVideoSrc]);

  if (customVideoSrc) {
    return (
      <video
        ref={videoRef}
        src={customVideoSrc}
        poster={SITE_MEDIA.hero.posterSrc ?? undefined}
        playsInline
        loop
        muted={isMuted}
        preload="auto"
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label="Black Soldier Fly circular organic waste bioconversion film"
      className="block h-full w-full"
    />
  );
}
