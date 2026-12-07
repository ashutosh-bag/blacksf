"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Provides inertial smooth scrolling via Lenis across desktop and mobile
 * while respecting the user's reduced-motion OS preference.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const handleDirectScroll = (event: Event) => {
        const customEvent = event as CustomEvent<{ top: number }>;
        if (typeof customEvent.detail?.top === "number") {
          window.scrollTo({ top: customEvent.detail.top });
        }
      };
      window.addEventListener("bsf:scrollTo", handleDirectScroll);
      return () => window.removeEventListener("bsf:scrollTo", handleDirectScroll);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleCustomScroll = (event: Event) => {
      const customEvent = event as CustomEvent<{ top: number }>;
      if (typeof customEvent.detail?.top === "number") {
        lenis.scrollTo(customEvent.detail.top, { duration: 1.35 });
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const destination = document.querySelector(hash);
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination as HTMLElement, { duration: 1.15 });
    };

    window.addEventListener("bsf:scrollTo", handleCustomScroll);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("bsf:scrollTo", handleCustomScroll);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
