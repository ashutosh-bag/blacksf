"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowDown, Volume2, VolumeX } from "lucide-react";
import {
  BSF_REST_CENTER_X,
  BSF_REST_CENTER_Y,
  BSF_SOLID_CORE_RADIUS,
  BSF_UNIFIED_PATH,
  BSF_VIEWBOX_SIZE,
  BSF_ZOOM_CENTER_X,
  BSF_ZOOM_CENTER_Y,
} from "@/components/BlackSoldierFlySvg";
import { BrandLogo } from "@/components/BrandLogo";
import { HeroVideoStage } from "@/components/HeroVideoStage";
import { SITE_MEDIA } from "@/config/media";

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

const CUTOUT_PATH_D = `M-20000 -20000 H20240 V20240 H-20000 Z ${BSF_UNIFIED_PATH}`;

/**
 * Deep-teal hero with a clean, full-transparent spread-wing Black Soldier Fly
 * SVG window cutout rendered via fillRule="evenodd" for reliable iPhone Safari
 * compositing. The underlying video stays strictly paused until zoom completes.
 */
export function HeroWindowZoom() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cutoutGroupRef = useRef<SVGGElement | null>(null);
  const headerRowRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const scrollPromptRef = useRef<HTMLButtonElement | null>(null);

  const [viewport, setViewport] = useState({ width: 1440, height: 900 });
  const [isZoomComplete, setIsZoomComplete] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const zoomCompleteRef = useRef(false);
  const hasPlayedRef = useRef(false);

  const applyTransform = useCallback(() => {
    const section = sectionRef.current;
    const cutoutGroup = cutoutGroupRef.current;
    if (!section || !cutoutGroup) return;

    const rect = section.getBoundingClientRect();
    const vw = viewport.width;
    const vh = viewport.height;
    const maxScroll = Math.max(1, rect.height - vh);
    const rawProgress = clamp01(-rect.top / maxScroll);

    // First 58% of the sticky runway zooms the BSF SVG open; remaining 42% holds playback
    const zoomProgress = clamp01(rawProgress / 0.58);

    const baseFlyPx = Math.min(vw * 0.78, vh * 0.46, 430);
    const baseScale = baseFlyPx / BSF_VIEWBOX_SIZE;
    const minSolidRadiusPx = baseScale * BSF_SOLID_CORE_RADIUS;
    const halfDiagonal = Math.hypot(vw * 0.5, vh * 0.5);
    const maxFactor = Math.max(32, (halfDiagonal / minSolidRadiusPx) * 1.2);

    const currentScale = baseScale * Math.pow(maxFactor, zoomProgress);

    // Glide pivot from visual center (120, 105) to thorax core (120, 80) as zoom progresses
    const pivotGlide = clamp01(zoomProgress / 0.42);
    const pivotX =
      BSF_REST_CENTER_X + (BSF_ZOOM_CENTER_X - BSF_REST_CENTER_X) * pivotGlide;
    const pivotY =
      BSF_REST_CENTER_Y + (BSF_ZOOM_CENTER_Y - BSF_REST_CENTER_Y) * pivotGlide;

    const screenCenterGlide = clamp01(zoomProgress / 0.36);
    const centerX = vw * 0.5;
    const centerY = vh * (0.42 + 0.08 * screenCenterGlide);

    const transformString = `translate(${centerX.toFixed(2)}, ${centerY.toFixed(2)}) scale(${currentScale.toFixed(4)}) translate(${-pivotX.toFixed(2)}, ${-pivotY.toFixed(2)})`;

    cutoutGroup.setAttribute("transform", transformString);

    if (headerRowRef.current) {
      const headerOpacity = clamp01(1 - zoomProgress / 0.22);
      const headerShift = -zoomProgress * 20;
      headerRowRef.current.style.opacity = headerOpacity.toFixed(3);
      headerRowRef.current.style.transform = `translate3d(0, ${headerShift.toFixed(1)}px, 0)`;
      headerRowRef.current.style.pointerEvents =
        headerOpacity > 0.1 ? "auto" : "none";
      headerRowRef.current.style.visibility =
        headerOpacity > 0.01 ? "visible" : "hidden";
    }

    if (heroCopyRef.current) {
      const copyOpacity = clamp01(1 - zoomProgress / 0.22);
      const copyLift = zoomProgress * 36;
      heroCopyRef.current.style.opacity = copyOpacity.toFixed(3);
      heroCopyRef.current.style.transform = `translate3d(0, ${copyLift.toFixed(1)}px, 0)`;
      heroCopyRef.current.style.pointerEvents =
        copyOpacity > 0.1 ? "auto" : "none";
    }

    if (scrollPromptRef.current) {
      scrollPromptRef.current.style.opacity = clamp01(
        1 - zoomProgress / 0.18
      ).toFixed(3);
    }

    // Strict hysteresis boundary: video stays paused until SVG finishes zooming out
    if (!zoomCompleteRef.current && zoomProgress >= 0.985) {
      zoomCompleteRef.current = true;
      hasPlayedRef.current = true;
      setIsZoomComplete(true);
    } else if (zoomCompleteRef.current && zoomProgress < 0.95) {
      zoomCompleteRef.current = false;
      setIsZoomComplete(false);
    }

    // Reset video back to paused preview when user scrolls back to the top
    if (hasPlayedRef.current && zoomProgress < 0.05) {
      hasPlayedRef.current = false;
      setResetSignal((n) => n + 1);
    }
  }, [viewport]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateSize = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewport({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    applyTransform();
  }, [applyTransform]);

  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(applyTransform);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [applyTransform]);

  const handleJumpToPlay = () => {
    const section = sectionRef.current;
    if (!section) return;
    const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetY = sectionTop + maxScroll * 0.62;
    setIsMuted(false);
    window.dispatchEvent(
      new CustomEvent("bsf:scrollTo", { detail: { top: targetY } })
    );
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero Black Soldier Fly window showcase"
      className="relative h-[300svh] bg-[#10373F]"
    >
      <div
        ref={stageRef}
        style={{ isolation: "isolate" }}
        className="sticky top-0 h-dvh w-full overflow-hidden bg-[#10373F]"
      >
        {/* Layer 1: Underlying video + guaranteed static preview frame before zoom completes */}
        <div className="absolute inset-0 z-0">
          <HeroVideoStage
            isPlaying={isZoomComplete}
            isMuted={isMuted}
            resetSignal={resetSignal}
          />
        </div>

        {/* Layer 2: Deep-teal backdrop with pure evenodd Black Soldier Fly cutout window */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${viewport.width} ${viewport.height}`}
          style={{ transform: "translate3d(0, 0, 0)" }}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        >
          <g ref={cutoutGroupRef}>
            <path
              d={CUTOUT_PATH_D}
              fill="#10373F"
              fillRule="evenodd"
              clipRule="evenodd"
            />
          </g>
        </svg>

        {/* Layer 3: Top-left logo + bottom hero display headline */}
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between px-5 py-5 sm:px-10 sm:py-8 lg:px-14">
          <div
            ref={headerRowRef}
            className="pointer-events-auto flex items-center justify-between gap-4"
          >
            <a
              href="#hero"
              className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A600]"
            >
              <BrandLogo variant="light" />
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 text-sm font-medium text-white/85 md:flex"
            >
              <a
                href="#manifesto"
                className="transition-colors hover:text-white"
              >
                Value Recovery
              </a>
              <a href="#process" className="transition-colors hover:text-white">
                Bioconversion
              </a>
              <a href="#impact" className="transition-colors hover:text-white">
                Impact
              </a>
              <a
                href="#partner"
                className="rounded-full border border-white/25 px-4 py-1.5 text-white transition-colors hover:border-[#F5A600] hover:bg-[#F5A600] hover:text-[#10373F]"
              >
                Partner With Us
              </a>
            </nav>
          </div>

          <div
            ref={heroCopyRef}
            className="mx-auto flex w-full max-w-2xl flex-col items-center pb-4 text-center sm:pb-8"
          >
            <h1 className="text-[2.2rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[3.25rem] md:text-[3.8rem]">
              {SITE_MEDIA.hero.headlineLine1}
              <br />
              {SITE_MEDIA.hero.headlineLine2}
            </h1>

            <button
              ref={scrollPromptRef}
              type="button"
              onClick={handleJumpToPlay}
              className="pointer-events-auto mt-6 inline-flex flex-col items-center gap-2 text-xs font-medium tracking-[0.06em] text-white/75 transition-colors hover:text-white sm:text-sm"
            >
              <span>{SITE_MEDIA.hero.scrollHint}</span>
              <ArrowDown className="h-4 w-4 animate-bounce text-[#F5A600]" />
            </button>
          </div>
        </div>

        {/* Layer 4: Audio toggle + explore cue once video opens (below 16:9 frame in portrait) */}
        <div
          className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-end gap-3 pb-[calc(1.75rem+env(safe-area-inset-bottom))] transition-opacity duration-500 landscape:justify-center landscape:pb-0 ${
            isZoomComplete ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2.5 landscape:gap-3">
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
              className={`flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md ring-1 ring-white/35 transition-all hover:scale-105 hover:bg-black/70 landscape:h-13 landscape:w-13 ${
                isZoomComplete ? "pointer-events-auto" : "pointer-events-none"
              } ${!isMuted ? "opacity-65 hover:opacity-100" : "opacity-100"}`}
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5 text-[#F5A600]" />
              )}
            </button>

            {isMuted && (
              <span className="rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium tracking-wide text-white/95 backdrop-blur-sm">
                Tap to unmute audio
              </span>
            )}
          </div>

          <a
            href="#manifesto"
            className={`mt-1 flex items-center gap-2 rounded-full bg-[#10373F]/90 px-4 py-1.5 text-xs font-medium tracking-wide text-white/95 backdrop-blur-md ring-1 ring-white/20 transition-colors hover:bg-[#10373F] landscape:absolute landscape:bottom-7 landscape:left-1/2 landscape:mt-0 landscape:-translate-x-1/2 ${
              isZoomComplete ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <span>Keep scrolling to explore</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#F5A600]" />
          </a>
        </div>
      </div>
    </section>
  );
}
