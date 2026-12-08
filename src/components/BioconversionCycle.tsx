"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_MEDIA, type ProcessStageItem } from "@/config/media";

function StageSchematicArtwork({ step }: { step: string }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#10373F] via-[#0C2B32] to-[#081F25] p-8 text-white">
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-[#F5A600]/40 bg-[#F5A600]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#F5A600] uppercase">
          Stage {step} Preview
        </span>
        <span className="font-mono text-xs text-white/50">
          Hermetia illucens
        </span>
      </div>

      <svg
        viewBox="0 0 400 220"
        aria-hidden="true"
        className="mx-auto my-4 h-44 w-full max-w-md"
      >
        <defs>
          <linearGradient id={`grad-${step}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5A600" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F5A600" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="110"
          r="82"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeDasharray="6 6"
        />
        <circle
          cx="200"
          cy="110"
          r="54"
          fill={`url(#grad-${step})`}
          opacity="0.22"
        />
        {step === "01" && (
          <g stroke="#F5A600" strokeWidth="2.5" fill="none">
            <rect x="92" y="74" width="66" height="72" rx="10" />
            <path d="M168 110 L232 110 M218 96 L232 110 L218 124" />
            <circle cx="278" cy="110" r="34" fill="rgba(245,166,0,0.18)" />
          </g>
        )}
        {step === "02" && (
          <g stroke="#F5A600" strokeWidth="2.4" fill="none">
            <rect x="115" y="54" width="170" height="24" rx="6" />
            <rect x="115" y="98" width="170" height="24" rx="6" fill="rgba(245,166,0,0.22)" />
            <rect x="115" y="142" width="170" height="24" rx="6" />
          </g>
        )}
        {step === "03" && (
          <g stroke="#F5A600" strokeWidth="2.4" fill="none">
            <path d="M100 76 L300 76 L246 124 L154 124 Z" fill="rgba(245,166,0,0.15)" />
            <line x1="168" y1="138" x2="168" y2="176" />
            <line x1="232" y1="138" x2="232" y2="176" />
            <circle cx="168" cy="184" r="10" fill="#F5A600" />
            <circle cx="232" cy="184" r="10" stroke="white" />
          </g>
        )}
        {step === "04" && (
          <g stroke="#F5A600" strokeWidth="2.4" fill="none">
            <circle cx="130" cy="110" r="28" fill="rgba(245,166,0,0.22)" />
            <circle cx="200" cy="110" r="28" fill="rgba(255,255,255,0.12)" />
            <circle cx="270" cy="110" r="28" fill="rgba(245,166,0,0.35)" />
          </g>
        )}
      </svg>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/65">
        <span>Zero Chemicals • Zero Burning</span>
        <span className="font-mono text-[#F5A600]">A4WooW Circular System</span>
      </div>
    </div>
  );
}

/**
 * Interactive 4-stage Black Soldier Fly organic waste treatment walkthrough
 * plus clear mass-balance recovery breakdown.
 */
export function BioconversionCycle() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stages: readonly ProcessStageItem[] = SITE_MEDIA.stages;
  const activeStage = stages[activeIndex];

  return (
    <section
      id="process"
      className="relative bg-[#F5F6F7] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#F5A600] uppercase">
              Closed-Loop Treatment
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#1D2529] sm:text-5xl">
              How Black Soldier Flies
              <br />
              engineer circular recovery.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#56636B] sm:text-base">
            From municipal food scraps and agro-residues to high-grade protein,
            clean lipids, and living soil—completed in just 14 days without
            incineration or landfill methane.
          </p>
        </div>

        {/* Interactive Stage Selector + Preview Frame */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-start gap-4 rounded-sm border p-5 text-left transition-all ${
                    isSelected
                      ? "border-[#10373F] bg-[#10373F] text-white shadow-lg"
                      : "border-[#10373F]/10 bg-white text-[#1D2529] hover:border-[#F5A600]/60"
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-bold ${
                      isSelected ? "text-[#F5A600]" : "text-[#F5A600]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold tracking-[-0.01em] sm:text-lg">
                        {stage.title}
                      </h3>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isSelected
                            ? "translate-x-0.5 text-[#F5A600]"
                            : "text-[#56636B] group-hover:translate-x-0.5"
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm ${
                        isSelected ? "text-white/75" : "text-[#56636B]"
                      }`}
                    >
                      {stage.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col overflow-hidden rounded-sm border border-[#10373F]/10 bg-white shadow-[0_20px_50px_rgba(16,55,63,0.08)] lg:col-span-7">
            <div className="relative h-64 w-full overflow-hidden bg-[#10373F] sm:h-88">
              {stages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={stage.step}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0"
                    }`}
                  >
                    {stage.imageSrc ? (
                      <>
                        <Image
                          src={stage.imageSrc}
                          alt={stage.imageAlt}
                          fill
                          unoptimized
                          sizes="(max-width: 1024px) 100vw, 720px"
                          className={`object-cover ${
                            stage.imagePosition ?? "object-center"
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-[#10373F]/85 px-3 py-1 font-mono text-xs font-bold text-[#F5A600] backdrop-blur-sm ring-1 ring-white/15">
                          Stage {stage.step}
                        </span>
                      </>
                    ) : (
                      <StageSchematicArtwork step={stage.step} />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold tracking-[0.18em] text-[#F5A600] uppercase">
                    Phase {activeStage.step} — {activeStage.subtitle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10373F]/5 px-3 py-1 text-xs font-semibold text-[#10373F]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#F5A600]" />
                    {activeStage.statLabel}: {activeStage.statValue}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#1D2529] sm:text-3xl">
                  {activeStage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#56636B] sm:text-base">
                  {activeStage.description}
                </p>
              </div>

              {/* Per-Tonne Mass Balance Bar */}
              <div className="mt-8 border-t border-[#10373F]/10 pt-6">
                <div className="flex items-center justify-between text-xs font-semibold text-[#1D2529]">
                  <span>1,000 kg Wet Organic Waste Input</span>
                  <span className="text-[#F5A600]">Zero Landfill Residual</span>
                </div>
                <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-[#E9ECEE]">
                  <div
                    className="h-full bg-[#F5A600]"
                    style={{ width: "22%" }}
                    title="220 kg Fresh Larval Biomass (Protein + Oil)"
                  />
                  <div
                    className="h-full bg-[#10373F]"
                    style={{ width: "28%" }}
                    title="280 kg Living Organic Frass"
                  />
                  <div
                    className="h-full bg-[#9AA7AE]"
                    style={{ width: "50%" }}
                    title="500 kg Moisture Evaporation & Natural Respiration"
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[11px] text-[#56636B]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#F5A600]" />
                    220 kg Larval Biomass
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#10373F]" />
                    280 kg Organic Frass
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#9AA7AE]" />
                    500 kg Moisture & Biogenic Respiration
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
