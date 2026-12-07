import Image from "next/image";
import { SITE_MEDIA } from "@/config/media";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Renders the uploaded A4Conserv Wealth Out of Waste logo clearly across both
 * dark-teal sections (crisp white badge) and the light scrolled navbar.
 * Excess outer white margin in the source 2000x1545 PNG is trimmed visually so
 * the circular seal and wordmark read sharply at any viewport size.
 */
export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const rawSrc =
    variant === "dark"
      ? (SITE_MEDIA.brand.logoDarkSrc ?? SITE_MEDIA.brand.logoSrc)
      : SITE_MEDIA.brand.logoSrc;

  if (rawSrc) {
    const safeSrc = encodeURI(rawSrc);

    if (variant === "light") {
      return (
        <span
          className={`inline-flex items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.28)] ring-1 ring-white/50 ${className}`}
        >
          <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white sm:h-16 sm:w-16">
            <Image
              src={safeSrc}
              alt={SITE_MEDIA.brand.logoAlt}
              width={2000}
              height={1545}
              unoptimized
              priority
              className="h-full w-full scale-[1.42] object-contain"
            />
          </span>
          <span className="border-l border-[#10373F]/15 pl-3 pr-1 text-left">
            <span className="block text-sm font-extrabold tracking-[-0.02em] text-[#10373F] sm:text-base">
              {SITE_MEDIA.brand.name}
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-[#177A3B]">
              Wealth Out of Waste
            </span>
          </span>
        </span>
      );
    }

    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white sm:h-12 sm:w-12">
          <Image
            src={safeSrc}
            alt={SITE_MEDIA.brand.logoAlt}
            width={2000}
            height={1545}
            unoptimized
            priority
            className="h-full w-full scale-[1.42] object-contain"
          />
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-extrabold tracking-[-0.02em] text-[#10373F]">
            {SITE_MEDIA.brand.name}
          </span>
          <span className="block text-[10px] font-semibold text-[#177A3B]">
            Conserve to Preserve
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${
        variant === "light" ? "text-white" : "text-[#10373F]"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F5A600]/15 ring-1 ring-[#F5A600]/45"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#F5A600]" />
      </span>
      <span className="text-[1.45rem] font-bold tracking-[-0.04em] leading-none">
        {SITE_MEDIA.brand.name}
      </span>
    </span>
  );
}
