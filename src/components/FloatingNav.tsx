"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_LINKS = [
  { href: "#manifesto", label: "Value Recovery" },
  { href: "#process", label: "Bioconversion" },
  { href: "#impact", label: "Impact" },
  { href: "#partner", label: "Partner With Us" },
];

/**
 * Appears smoothly once the visitor scrolls past the hero SVG runway,
 * keeping the initial hero 100% minimal like renvion.com.
 */
export function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("hero");
      if (!heroEl) {
        setVisible(false);
        return;
      }
      // Show floating navbar only after scrolling completely past the hero + video runway
      const shouldShow = heroEl.getBoundingClientRect().bottom <= 64;
      setVisible(shouldShow);
      if (!shouldShow) {
        setMobileOpen(false);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
        <div className="flex w-full items-center justify-between rounded-full border border-[#10373F]/10 bg-white/90 px-5 py-2.5 shadow-[0_10px_35px_rgba(16,55,63,0.08)] backdrop-blur-md">
          <a href="#hero" className="inline-flex items-center">
            <BrandLogo variant="dark" />
          </a>

          <nav
            aria-label="Scrolled navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#1D2529]/80 md:flex"
          >
            {NAV_LINKS.slice(0, 3).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#10373F]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#hero"
              aria-label="Replay Black Soldier Fly hero"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#10373F]/15 px-3.5 py-1.5 text-xs font-semibold text-[#10373F] transition-colors hover:bg-[#10373F]/5"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Intro
            </a>
            <a
              href="#partner"
              className="inline-flex items-center rounded-full bg-[#F5A600] px-4 py-1.5 text-xs font-bold text-[#10373F] transition-colors hover:bg-[#E09500]"
            >
              Partner With Us
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#10373F] hover:bg-[#10373F]/5 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-4 mt-1 rounded-2xl border border-[#10373F]/10 bg-white/95 p-5 shadow-xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#1D2529] hover:bg-[#F5A600]/15"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#10373F]/15 py-2 text-xs font-semibold text-[#10373F]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Replay Window Intro
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
