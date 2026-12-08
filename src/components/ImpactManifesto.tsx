"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE_MEDIA } from "@/config/media";

interface ImpactMetric {
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

const IMPACT_METRICS: ImpactMetric[] = [
  {
    target: 80,
    suffix: "%",
    label: "Mass Reduction",
    detail: "Wet municipal and agro-organic residue rapidly stabilized within two weeks.",
  },
  {
    target: 14,
    suffix: " Days",
    label: "Bioconversion Cycle",
    detail: "Over 6x faster than conventional windrow composting with minimal land footprint.",
  },
  {
    target: 85,
    suffix: "%",
    label: "Lower Emissions",
    detail: "Prevents anaerobic methane generation caused by decomposing food waste in landfills.",
  },
  {
    target: 100,
    suffix: "%",
    label: "Circular Recovery",
    detail: "Every gram of intake outputs either bio-protein, bio-lipids, or organic soil frass.",
  },
];

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 1100;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

/**
 * Replicates renvion.com's "Recovering Value Today..." manifesto & measurable environmental
 * impact grid, layered cleanly over the Guardian Black Soldier Fly background artwork.
 */
export function ImpactManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const bgSrc = SITE_MEDIA.impact.backgroundSrc;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.16 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="relative overflow-hidden bg-[#0B252B] py-24 text-white sm:py-32 lg:py-36"
    >
      {/* Background visual: Guardian Fly_ From Waste to Wealth */}
      {bgSrc && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={encodeURI(bgSrc)}
            alt={SITE_MEDIA.impact.backgroundAlt}
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B252B]/65 via-[#0B252B]/35 to-[#0B252B]/70" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold tracking-[0.22em] text-[#F5A600] uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)]">
            Recovering Value Today
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.75)] sm:text-5xl lg:text-[3.6rem]">
            Every tonne recovered creates{" "}
            <span className="text-[#F5A600]">new possibilities.</span>
            <br className="hidden sm:inline" /> Every possibility{" "}
            <span className="underline decoration-[#F5A600]/80 decoration-2 underline-offset-8">
              restores a living system.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-base">
            Landfills lock organic nutrients away while releasing potent
            greenhouse gases. By harnessing Black Soldier Fly biology at
            industrial scale, we keep carbon cycling inside food and soil.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="group rounded-sm border border-white/10 border-t-2 border-t-[#F5A600]/75 bg-[#081C21]/65 p-6 backdrop-blur-md transition-all hover:border-t-[#F5A600] hover:bg-[#081C21]/80"
            >
              <div className="text-4xl font-bold tracking-[-0.03em] text-[#F5A600] sm:text-5xl">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  active={visible}
                />
              </div>
              <h3 className="mt-3 text-base font-bold text-white">
                {metric.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
