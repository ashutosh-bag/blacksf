"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BlackSoldierFlyMark } from "@/components/BlackSoldierFlySvg";
import { SITE_MEDIA, type PillarMediaItem } from "@/config/media";

const THEME_STYLES: Record<
  PillarMediaItem["theme"],
  {
    card: string;
    badge: string;
    text: string;
    sub: string;
    artStroke: string;
    topBlend: string;
  }
> = {
  amber: {
    card: "bg-gradient-to-b from-[#F7AA00] via-[#F09E00] to-[#DF8900]",
    badge: "bg-white/20 text-white",
    text: "text-white",
    sub: "text-white/90",
    artStroke: "rgba(16, 55, 63, 0.42)",
    topBlend: "from-[#DF8900] via-[#DF8900]/45 to-transparent",
  },
  teal: {
    card: "bg-gradient-to-b from-[#10373F] via-[#0E3138] to-[#082228]",
    badge: "bg-[#F5A600]/20 text-[#FFD060]",
    text: "text-white",
    sub: "text-white/80",
    artStroke: "rgba(245, 166, 0, 0.42)",
    topBlend: "from-[#082228] via-[#082228]/50 to-transparent",
  },
  gold: {
    card: "bg-gradient-to-b from-[#EAA000] via-[#DE9200] to-[#C67B00]",
    badge: "bg-white/20 text-white",
    text: "text-white",
    sub: "text-white/90",
    artStroke: "rgba(16, 55, 63, 0.38)",
    topBlend: "from-[#C67B00] via-[#C67B00]/45 to-transparent",
  },
  slate: {
    card: "bg-gradient-to-b from-[#1E272B] via-[#171F23] to-[#101619]",
    badge: "bg-white/15 text-[#F5A600]",
    text: "text-white",
    sub: "text-white/80",
    artStroke: "rgba(245, 166, 0, 0.35)",
    topBlend: "from-[#101619] via-[#101619]/50 to-transparent",
  },
};

function PillarBuiltInArtwork({
  id,
  strokeColor,
}: {
  id: string;
  strokeColor: string;
}) {
  if (id === "bio-protein") {
    return (
      <svg
        viewBox="0 0 320 220"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M0 190 Q90 150 180 176 T320 155 L320 220 L0 220 Z"
          fill="rgba(16, 55, 63, 0.22)"
        />
        <g stroke={strokeColor} strokeWidth="2" fill="none">
          <circle cx="160" cy="128" r="56" />
          <circle cx="160" cy="128" r="36" strokeDasharray="5 5" />
          <path d="M160 52 L160 204 M84 128 L236 128" opacity="0.5" />
          <circle cx="122" cy="96" r="9" fill="rgba(255,255,255,0.22)" />
          <circle cx="198" cy="158" r="12" fill="rgba(255,255,255,0.18)" />
          <circle cx="204" cy="98" r="7" fill="rgba(16,55,63,0.28)" />
        </g>
      </svg>
    );
  }

  if (id === "daily-reset") {
    return (
      <svg
        viewBox="0 0 320 220"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M0 178 L42 178 L42 122 L88 122 L88 158 L134 158 L134 94 L184 94 L184 148 L232 148 L232 112 L278 112 L278 178 L320 178 L320 220 L0 220 Z"
          fill="rgba(245, 166, 0, 0.16)"
        />
        <path
          d="M36 92 A92 92 0 0 1 284 92"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeDasharray="6 6"
        />
        <circle cx="160" cy="92" r="22" fill="rgba(245,166,0,0.28)" />
      </svg>
    );
  }

  if (id === "living-frass") {
    return (
      <svg
        viewBox="0 0 320 220"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M0 175 C70 152 135 190 215 162 C265 144 295 156 320 170 L320 220 L0 220 Z"
          fill="rgba(16, 55, 63, 0.22)"
        />
        <g stroke={strokeColor} strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path d="M160 185 L160 88" />
          <path d="M160 132 C132 124 118 100 120 74 C146 78 160 102 160 132 Z" fill="rgba(255,255,255,0.16)" />
          <path d="M160 116 C188 108 202 84 200 58 C174 62 160 86 160 116 Z" fill="rgba(255,255,255,0.2)" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
      <g stroke={strokeColor} strokeWidth="2" fill="none">
        <path
          d="M160 44 C196 96 218 128 218 160 C218 192 192 214 160 214 C128 214 102 192 102 160 C102 128 124 96 160 44 Z"
          fill="rgba(245, 166, 0, 0.16)"
        />
        <path d="M134 156 C134 176 146 190 164 192" stroke="rgba(255,255,255,0.35)" />
      </g>
    </svg>
  );
}

function PillarCard({
  item,
  offsetClass,
}: {
  item: PillarMediaItem;
  offsetClass: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const theme = THEME_STYLES[item.theme];

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.16 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className={`group relative overflow-hidden rounded-sm shadow-[0_24px_60px_rgba(16,55,63,0.12)] transition-all duration-700 ${
        theme.card
      } ${offsetClass} ${
        inView
          ? "translate-y-0 opacity-100 blur-0"
          : "translate-y-8 opacity-0 blur-[3px]"
      }`}
    >
      <div className="relative z-10 flex min-h-[420px] flex-col justify-between sm:min-h-[460px]">
        <div className={`p-7 sm:p-8 ${theme.card}`}>
          <div className="flex items-center justify-between gap-3">
            <h3
              className={`text-3xl font-bold tracking-[-0.02em] sm:text-[2.1rem] ${theme.text}`}
            >
              {item.title}
            </h3>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase ${theme.badge}`}
            >
              {item.metric}
            </span>
          </div>

          <p
            className={`mt-3 text-base font-medium leading-snug sm:text-lg ${theme.sub}`}
          >
            {item.tagline}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
            {item.description}
          </p>
        </div>

        {/* Bottom visual frame matching renvion.com's integrated card imagery */}
        <div className="relative h-56 w-full overflow-hidden sm:h-60">
          {item.imageSrc ? (
            <>
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b ${theme.topBlend}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/25 to-transparent"
              />
            </>
          ) : (
            <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
              <PillarBuiltInArtwork id={item.id} strokeColor={theme.artStroke} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * Replicates renvion.com's white manifesto section featuring a giant subtle brand watermark
 * behind "Value Never Ends. It Simply Changes Form." and asymmetric floating pillar cards.
 */
export function ManifestoPillars() {
  const leftCards = [SITE_MEDIA.pillars[0], SITE_MEDIA.pillars[2]];
  const rightCards = [SITE_MEDIA.pillars[1], SITE_MEDIA.pillars[3]];

  return (
    <section
      id="manifesto"
      className="relative bg-white py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Mobile & Tablet layout: centered statement then 2-col card grid */}
        <div className="lg:hidden">
          <div className="relative mx-auto max-w-xl py-8 text-center">
            <BlackSoldierFlyMark className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 text-[#F1F3F4]" />
            <div className="relative z-10">
              <p className="text-xs font-bold tracking-[0.2em] text-[#F5A600] uppercase">
                Circular Bioconversion
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#1D2529] sm:text-5xl">
                Value
                <br />
                Never Ends.
                <br />
                It Simply
                <br />
                Changes Form.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#56636B] sm:text-base">
                Through Black Soldier Fly organic waste treatment, discarded
                biomass becomes high-grade protein, clean lipids, and living
                soil.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {SITE_MEDIA.pillars.map((pillar) => (
              <PillarCard key={pillar.id} item={pillar} offsetClass="" />
            ))}
          </div>
        </div>

        {/* Desktop layout: sticky central statement + giant faint BSF watermark + flanking pillar cards */}
        <div className="relative hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left column cards */}
          <div className="col-span-4 flex flex-col gap-36 pt-12">
            {leftCards.map((pillar) => (
              <PillarCard key={pillar.id} item={pillar} offsetClass="" />
            ))}
          </div>

          {/* Center sticky editorial manifesto matching frame 00:14-00:15 */}
          <div className="sticky top-24 col-span-4 flex min-h-[70vh] flex-col items-center justify-center px-2 text-center">
            <BlackSoldierFlyMark className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 text-[#F1F3F4]" />
            <div className="relative z-10">
              <p className="text-xs font-bold tracking-[0.22em] text-[#F5A600] uppercase">
                Circular Bioconversion
              </p>
              <h2 className="mt-4 text-[3.1rem] font-bold leading-[1.05] tracking-[-0.035em] text-[#1D2529] xl:text-[3.5rem]">
                Value
                <br />
                Never Ends.
                <br />
                It Simply
                <br />
                Changes Form.
              </h2>
              <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed text-[#56636B]">
                Black Soldier Fly larvae transform wet organic waste in 14
                days—recovering protein, lipids, and regenerative soil
                nutrients before methane ever forms.
              </p>
            </div>
          </div>

          {/* Right column cards staggered lower */}
          <div className="col-span-4 flex flex-col gap-36 pt-56">
            {rightCards.map((pillar) => (
              <PillarCard key={pillar.id} item={pillar} offsetClass="" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
