import type { IconSvgElement } from "@hugeicons/react";

/*
 * Custom bird icons in the Hugeicons stroke style (24×24 grid, 1.5 stroke,
 * round caps) for the Burung sub-programs, which Hugeicons does not cover.
 */

const stroke = {
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Stork (bangau): tall wading bird with long neck, straight bill and long legs. */
export const StorkIcon = [
  [
    "path",
    {
      d: "M4.5 12.5C6 10 9.5 9.3 12.8 10.3C13.9 10.6 14.5 11.4 14.2 12.4C13.6 14.3 10.6 15.1 8 14.6C6.4 14.3 5.2 13.6 4.5 12.5Z",
      ...stroke,
      key: "0",
    },
  ],
  ["path", { d: "M13.6 10.6C14.6 8.8 14.1 7 14.7 5.5", ...stroke, key: "1" }],
  ["circle", { cx: "15.7", cy: "4.6", r: "1.2", ...stroke, key: "2" }],
  ["path", { d: "M16.9 4.9L21.5 7.2", ...stroke, key: "3" }],
  ["path", { d: "M9.3 14.8V21M11.3 14.6L12.3 21", ...stroke, key: "4" }],
  ["path", { d: "M7.8 21H13.8", ...stroke, key: "5" }],
] as unknown as IconSvgElement;

/** Migratory shorebird: small wader with a long down-curved bill under a flight path arrow. */
export const MigratoryShorebirdIcon = [
  [
    "path",
    {
      d: "M3.5 15.8C5 13.4 8.5 12.8 11.6 13.5C13 13.8 13.8 14.8 13.4 15.8C12.8 17.3 10.6 17.9 8.2 17.7C6.1 17.5 4.5 16.9 3.5 15.8Z",
      ...stroke,
      key: "0",
    },
  ],
  ["circle", { cx: "14.6", cy: "12.6", r: "1.4", ...stroke, key: "1" }],
  ["path", { d: "M16 13C18 13.4 19.6 14.6 20.6 16.3", ...stroke, key: "2" }],
  ["path", { d: "M8.3 17.8L7.8 20.5M10.5 17.8L11 20.5", ...stroke, key: "3" }],
  ["path", { d: "M6.5 20.5H12.5", ...stroke, key: "4" }],
  ["path", { d: "M3.5 9.5C7 4.8 13.5 3.8 19 6.5", ...stroke, key: "5" }],
  ["path", { d: "M16.6 4.9L19 6.5L17.5 8.9", ...stroke, key: "6" }],
] as unknown as IconSvgElement;

/** Hornbill (rangkong): head with a large down-curved bill topped by a casque. */
export const HornbillIcon = [
  ["path", { d: "M4 21V13C4 9.7 6.2 7.5 9.5 7.5H10.5", ...stroke, key: "0" }],
  [
    "path",
    {
      d: "M10.5 7.5C14.5 7.5 18.5 9.5 21 14C18 12.5 14.5 11.5 10.5 11.5",
      ...stroke,
      key: "1",
    },
  ],
  [
    "path",
    {
      d: "M10 7.5C10.3 5.5 12.2 4.3 14.6 4.6C16.6 4.9 17.8 6.6 17.6 8.9",
      ...stroke,
      key: "2",
    },
  ],
  ["path", { d: "M10.5 11.5C9.2 12.8 8.8 15.5 8.8 21", ...stroke, key: "3" }],
  ["circle", { cx: "7.4", cy: "10.6", r: "0.6", ...stroke, key: "4" }],
  ["path", { d: "M11 9.6C14 9.8 17 10.8 19.6 12.6", ...stroke, key: "5" }],
] as unknown as IconSvgElement;
