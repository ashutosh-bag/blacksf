import type { SVGProps } from "react";

/**
 * Dorsal spread-wing Black Soldier Fly (Hermetia illucens) silhouette matching
 * the uploaded anatomical reference.
 *
 * Geometric visual center sits at (120, 105); zoom pivot glides smoothly to
 * thorax heart (120, 78) where solid interior radius >= 22 units in all directions.
 */
export const BSF_VIEWBOX_SIZE = 240;
export const BSF_REST_CENTER_X = 120;
export const BSF_REST_CENTER_Y = 105;
export const BSF_ZOOM_CENTER_X = 120;
export const BSF_ZOOM_CENTER_Y = 80;
export const BSF_SOLID_CORE_RADIUS = 16;

export const BSF_SILHOUETTE_PATHS = [
  // Two forward-diverging, slightly clubbed Hermetia illucens antennae
  "M118.4 39.5 C115.6 32.5 112.4 25.5 108.5 17.5 C107.7 15.8 109.6 14.8 110.8 16.4 C114.8 24.4 117.7 31.6 119.6 39.2 Z",
  "M121.6 39.5 C124.4 32.5 127.6 25.5 131.5 17.5 C132.3 15.8 130.4 14.8 129.2 16.4 C125.2 24.4 122.3 31.6 120.4 39.2 Z",
  // Transverse head with prominent rounded lateral compound eyes
  "M104 47.5 C103.5 41.5 110.5 38 120 38 C129.5 38 136.5 41.5 136 47.5 C135.4 52.8 128.5 55.2 120 55.2 C111.5 55.2 104.6 52.8 104 47.5 Z",
  // Sculpted thorax shield tapering cleanly through the waist into the segmented bullet abdomen
  "M106 54.5 C101.5 58 100 66.5 100.5 78 C101 88.5 104 95.5 109 98.8 C103.5 105.5 99 118.5 99 136 C99 157.5 107.5 179.5 117.5 190.5 C119 192.2 121 192.2 122.5 190.5 C132.5 179.5 141 157.5 141 136 C141 118.5 136.5 105.5 131 98.8 C136 95.5 139 88.5 139.5 78 C140 66.5 138.5 58 134 54.5 C129.5 53 125 52.5 120 52.5 C115 52.5 110.5 53 106 54.5 Z",
  // Left outstretched wing (broad costal arch, rounded tip, scalloped anal lobe)
  "M102 74 C82 70.5 52 67.5 28 70.5 C14.5 72.2 6.5 77 6.5 83.2 C6.5 89.8 14.8 97.2 28.5 102.2 C44 107.8 63 109.2 76.5 106.5 C86.5 104.5 94 98.8 102.5 92.2 Z",
  // Right outstretched wing (symmetrical mirror)
  "M138 74 C158 70.5 188 67.5 212 70.5 C225.5 72.2 233.5 77 233.5 83.2 C233.5 89.8 225.2 97.2 211.5 102.2 C196 107.8 177 109.2 163.5 106.5 C153.5 104.5 146 98.8 137.5 92.2 Z",
  // Forelegs (angled forward beside head & eyes)
  "M103 63.5 L94.8 59.5 L86.4 45.2 L83.8 43.2 L86.2 41.8 L88.8 44.5 L97.2 58.2 L104.5 61.5 Z",
  "M137 63.5 L145.2 59.5 L153.6 45.2 L156.2 43.2 L153.8 41.8 L151.2 44.5 L142.8 58.2 L135.5 61.5 Z",
  // Midlegs (angled outward & down behind the spread wings)
  "M102.5 93 L89.5 104.5 L75.2 130.5 L73 132.4 L75 134 L77.8 131.2 L91.8 106 L104.5 95 Z",
  "M137.5 93 L150.5 104.5 L164.8 130.5 L167 132.4 L165 134 L162.2 131.2 L148.2 106 L135.5 95 Z",
  // Hindlegs (long slender legs extending alongside the abdomen)
  "M107.5 98 L90.8 128.5 L76.8 171.2 L74.4 174 L76.8 175.4 L79.4 172 L93.6 129.6 L110 99.6 Z",
  "M132.5 98 L149.2 128.5 L163.2 171.2 L165.6 174 L163.2 175.4 L160.6 172 L146.4 129.6 L130 99.6 Z",
] as const;

export const BSF_ANATOMY_DETAILS = [
  // Head vertex & compound eye inner rims
  "M120 39 L120 53",
  "M110 42 C112 47 112 51 109 53",
  "M130 42 C128 47 128 51 131 53",
  // Thorax pronotum & scutellum suture arcs
  "M104 65 Q120 71 136 65",
  "M103 82 Q120 89 137 82",
  "M109 98 Q120 101 131 98",
  // Abdomen tergite segment bands
  "M101 116 Q120 121 139 116",
  "M99.5 133 Q120 138 140.5 133",
  "M101.5 150 Q120 155 138.5 150",
  "M106 167 Q120 171 134 167",
  // Left wing venation (costal, radial, discal cell, medial veins)
  "M101 77 C72 73 40 73 12 79",
  "M101 80 C74 79 44 82 14 88",
  "M101 84 C78 88 52 94 26 97",
  "M101 88 C84 95 66 101 46 104",
  "M68 78 L61 91 M47 80 L41 94 M81 80 L76 96",
  // Right wing venation (symmetrical mirror)
  "M139 77 C168 73 200 73 228 79",
  "M139 80 C166 79 196 82 226 88",
  "M139 84 C162 88 188 94 214 97",
  "M139 88 C156 95 174 101 194 104",
  "M172 78 L179 91 M193 80 L199 94 M159 80 L164 96",
] as const;

interface BlackSoldierFlyMarkProps extends SVGProps<SVGSVGElement> {
  showDetails?: boolean;
  detailStroke?: string;
}

/**
 * Standalone vector mark used for the editorial watermark and decorative emblems.
 */
export function BlackSoldierFlyMark({
  showDetails = false,
  detailStroke = "rgba(255, 255, 255, 0.25)",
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
      {BSF_SILHOUETTE_PATHS.map((d, index) => (
        <path key={index} d={d} />
      ))}
      {showDetails && (
        <g
          fill="none"
          stroke={detailStroke}
          strokeWidth={1.15}
          strokeLinecap="round"
        >
          {BSF_ANATOMY_DETAILS.map((d, index) => (
            <path key={index} d={d} />
          ))}
        </g>
      )}
    </svg>
  );
}
