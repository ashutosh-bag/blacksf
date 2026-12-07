"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

/**
 * Mirrors renvion.com's deep-teal closing section ("We Are Engineers of Recovery")
 * paired with an interactive organic waste conversion calculator and partner inquiry form.
 */
export function EngineersClosing() {
  const [tonnesPerDay, setTonnesPerDay] = useState(10);
  const [submitted, setSubmitted] = useState(false);
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [wasteStream, setWasteStream] = useState("Municipal Food Organics");

  // Based on A4Conserv 10 TPD turnkey IoT bioconversion modules
  const unitCount = Math.max(1, Math.round(tonnesPerDay / 10));
  const dryProteinKg = Math.round(tonnesPerDay * 72);
  const frassKg = Math.round(tonnesPerDay * 280);
  const localLivelihoods = unitCount * 10;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!orgName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="partner"
      className="relative bg-[#10373F] py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left editorial statement + live waste conversion estimator */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.22em] text-[#F5A600] uppercase">
              Operational Scale
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.8rem]">
              We Are Engineers
              <br />
              of Bioconversion.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Giving recovered value a living form—from city organic streams and
              food-processing waste into traceable protein, clean oils, and
              regenerative agricultural inputs.
            </p>

            {/* Interactive Tonnage Estimator */}
            <div className="mt-10 rounded-sm border border-white/15 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="tonnage-slider"
                  className="text-xs font-bold tracking-[0.14em] text-[#F5A600] uppercase"
                >
                  Estimate Daily Organic Feedstock
                </label>
                <span className="font-mono text-2xl font-bold text-white">
                  {tonnesPerDay}{" "}
                  <span className="text-sm font-normal text-white/65">
                    tonnes / day
                  </span>
                </span>
              </div>

              <input
                id="tonnage-slider"
                type="range"
                min={10}
                max={150}
                step={10}
                value={tonnesPerDay}
                onChange={(e) => setTonnesPerDay(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#F5A600]"
              />

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-white/60">10 TPD IoT Units</p>
                  <p className="mt-1 text-xl font-bold text-white">
                    {unitCount} {unitCount === 1 ? "Unit" : "Units"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Bio-Protein / Day</p>
                  <p className="mt-1 text-xl font-bold text-[#F5A600]">
                    {dryProteinKg.toLocaleString()} kg
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Organic Frass / Day</p>
                  <p className="mt-1 text-xl font-bold text-white">
                    {frassKg.toLocaleString()} kg
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Rural Livelihoods</p>
                  <p className="mt-1 text-xl font-bold text-white">
                    {localLivelihoods} Jobs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Partner Inquiry Form */}
          <div className="rounded-sm bg-white p-7 text-[#1D2529] shadow-2xl sm:p-9 lg:col-span-5">
            {submitted ? (
              <div className="flex min-h-[340px] flex-col items-start justify-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5A600]/20 text-[#10373F]">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em]">
                  Audit Request Prepared
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#56636B]">
                  Thank you, <strong className="text-[#1D2529]">{orgName}</strong>.
                  Your {tonnesPerDay} t/day{" "}
                  <strong className="text-[#1D2529]">{wasteStream}</strong>{" "}
                  bioconversion brief is captured in this preview. Connect your
                  API route or CRM webhook here before going live.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setOrgName("");
                    setEmail("");
                  }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#10373F] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0B282F]"
                >
                  Submit Another Estimate
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#F5A600] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Deploy Bioconversion
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#1D2529]">
                  Partner With Us
                </h3>
                <p className="text-xs leading-relaxed text-[#56636B] sm:text-sm">
                  Share your organic feedstock profile to model facility sizing,
                  gate-fee savings, and product off-take.
                </p>

                <div className="pt-2">
                  <label
                    htmlFor="org-name"
                    className="block text-xs font-semibold text-[#1D2529]"
                  >
                    Organization / Municipality
                  </label>
                  <input
                    id="org-name"
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. GreenHarvest Foods Ltd."
                    className="mt-1.5 w-full rounded-sm border border-[#10373F]/20 bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#1D2529] outline-none transition-colors focus:border-[#F5A600] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#1D2529]"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sustainability@company.com"
                    className="mt-1.5 w-full rounded-sm border border-[#10373F]/20 bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#1D2529] outline-none transition-colors focus:border-[#F5A600] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="waste-stream"
                    className="block text-xs font-semibold text-[#1D2529]"
                  >
                    Primary Organic Stream
                  </label>
                  <select
                    id="waste-stream"
                    value={wasteStream}
                    onChange={(e) => setWasteStream(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#10373F]/20 bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#1D2529] outline-none transition-colors focus:border-[#F5A600] focus:bg-white"
                  >
                    <option>Municipal Food Organics</option>
                    <option>Food &amp; Beverage Processing</option>
                    <option>Fruit &amp; Produce Markets</option>
                    <option>Brewery / Distillery Grain</option>
                    <option>Agro-Industrial Residues</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#F5A600] px-5 py-3.5 text-sm font-bold text-[#10373F] transition-colors hover:bg-[#E09500]"
                >
                  Request Bioconversion Assessment
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
