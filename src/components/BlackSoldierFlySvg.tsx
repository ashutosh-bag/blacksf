import type { SVGProps } from "react";

/**
 * Dorsal spread-wing Black Soldier Fly (Hermetia illucens) silhouette matching
 * the uploaded anatomical reference.
 *
 * Geometric visual center sits at (120, 105); zoom pivot glides smoothly to
 * thorax core (120, 80) where solid interior radius >= 20 units in all directions.
 */
export const BSF_VIEWBOX_SIZE = 240;
export const BSF_REST_CENTER_X = 120;
export const BSF_REST_CENTER_Y = 105;
export const BSF_ZOOM_CENTER_X = 120;
export const BSF_ZOOM_CENTER_Y = 80;
export const BSF_SOLID_CORE_RADIUS = 16;

/**
 * Single closed, non-self-intersecting outer silhouette contour.
 * Used with fillRule="evenodd" inside an oversized backdrop rectangle so iOS Safari
 * and desktop browsers render a pure, full-transparent window without <mask> quirks.
 */
export const BSF_UNIFIED_PATH = [
  "M120 38.5",
  // Right antenna
  "C122.2 31.8 125.4 24.5 129.2 16.4",
  "C130.1 14.8 132.2 15.6 131.5 17.5",
  "C127.6 25.5 124.8 32.5 123.6 38.9",
  // Right head & compound eye
  "C131.4 39.4 136.4 42.6 136 47.6",
  "C135.6 51.6 131.6 53.9 128.8 54.4",
  "C131.8 54.6 133.4 55.1 135.2 57.2",
  // Right foreleg
  "L142.8 58.2 L151.2 44.5 L153.8 41.8 L156.2 43.2 L153.6 45.2 L145.2 59.5 L138.8 63.6",
  // Right thorax shoulder
  "C139.4 66.8 139.6 70.2 139.4 73.6",
  // Right outstretched wing
  "C159 70.4 188.5 67.6 212 70.5",
  "C225.5 72.2 233.5 77 233.5 83.2",
  "C233.5 89.8 225.2 97.2 211.5 102.2",
  "C196 107.8 177 109.2 163.5 106.5",
  "C154 104.6 146.5 99.6 138.2 92.2",
  // Right midleg
  "L150.5 104.5 L164.8 130.5 L167 132.4 L165 134 L162.2 131.2 L148.2 106 L134.8 96.2",
  // Right waist & hindleg
  "C133.8 97.1 133.1 97.7 132.6 98.2",
  "L149.2 128.5 L163.2 171.2 L165.6 174 L163.2 175.4 L160.6 172 L146.4 129.6 L131.2 100.8",
  // Right abdomen & tail apex
  "C136.8 107.8 141 120.5 141 136",
  "C141 157.5 132.5 179.5 122.5 190.5",
  "C121 192.2 119 192.2 117.5 190.5",
  // Left abdomen
  "C107.5 179.5 99 157.5 99 136",
  "C99 120.5 103.2 107.8 108.8 100.8",
  // Left hindleg & waist
  "L93.6 129.6 L79.4 172 L76.8 175.4 L74.4 174 L76.8 171.2 L90.8 128.5 L107.4 98.2",
  "C106.9 97.7 106.2 97.1 105.2 96.2",
  // Left midleg
  "L91.8 106 L77.8 131.2 L75 134 L73 132.4 L75.2 130.5 L89.5 104.5 L101.8 92.2",
  // Left outstretched wing
  "C93.5 99.6 86 104.6 76.5 106.5",
  "C63 109.2 44 107.8 28.5 102.2",
  "C14.8 97.2 6.5 89.8 6.5 83.2",
  "C6.5 77 14.5 72.2 28 70.5",
  "C51.5 67.6 81 70.4 100.6 73.6",
  // Left thorax shoulder
  "C100.4 70.2 100.6 66.8 101.2 63.6",
  // Left foreleg
  "L94.8 59.5 L86.4 45.2 L83.8 43.2 L86.2 41.8 L88.8 44.5 L97.2 58.2 L104.8 57.2",
  // Left head & compound eye
  "C106.6 55.1 108.2 54.6 111.2 54.4",
  "C108.4 53.9 104.4 51.6 104 47.6",
  "C103.6 42.6 108.6 39.4 116.4 38.9",
  // Left antenna back to start
  "C115.2 32.5 112.4 25.5 108.5 17.5",
  "C107.8 15.6 109.9 14.8 110.8 16.4",
  "C114.6 24.5 117.8 31.8 120 38.5 Z",
].join(" ");

interface BlackSoldierFlyMarkProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

/**
 * Standalone vector mark used for the editorial watermark and footer icon.
 */
export function BlackSoldierFlyMark({
  className = "",
  ...props
}: BlackSoldierFlyMarkProps) {
  return (
    <svg
      viewBox={`0 0 ${BSF_VIEWBOX_SIZE} ${BSF_VIEWBOX_SIZE}`}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d={BSF_UNIFIED_PATH} />
    </svg>
  );
}
