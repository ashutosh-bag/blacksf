import { BlackSoldierFlyMark } from "@/components/BlackSoldierFlySvg";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_MEDIA } from "@/config/media";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0B282F] py-14 text-white/75">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-12">
        <div>
          <BrandLogo variant="light" />
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/60">
            {SITE_MEDIA.brand.legalName} — Transforming urban and industrial
            organic waste through scalable Black Soldier Fly bioconversion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium sm:gap-8">
          <a href="#hero" className="transition-colors hover:text-white">
            Overview
          </a>
          <a href="#manifesto" className="transition-colors hover:text-white">
            Value Recovery
          </a>
          <a href="#process" className="transition-colors hover:text-white">
            14-Day Cycle
          </a>
          <a href="#impact" className="transition-colors hover:text-white">
            Impact
          </a>
          <a href="#partner" className="transition-colors hover:text-white">
            Partner
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 px-6 pt-6 text-[11px] text-white/45 sm:flex-row sm:items-center sm:px-10 lg:px-12">
        <p className="inline-flex items-center gap-2">
          <BlackSoldierFlyMark className="h-4 w-4 text-[#F5A600]" />
          <span>© 2026 {SITE_MEDIA.brand.legalName}. All rights reserved.</span>
        </p>
        <p className="text-white/60">
          {SITE_MEDIA.brand.tagline}
        </p>
      </div>
    </footer>
  );
}
