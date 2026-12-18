import type { IconSvgElement } from "@hugeicons/react";

/*
 * Custom icons in the Hugeicons stroke style (24×24 grid, 1.5 stroke, round
 * caps) for field technology that Hugeicons does not cover. Drawn from
 * reference photos of a camera trap strapped to a tree and a
 * satellite backpack transmitter.
 */

const stroke = {
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Camera trap: housing strapped to a tree, lens, infrared panel, motion sensor. */
export const CameraTrapIcon = [
  [
    "path",
    {
      d: "M9 3H15C16.8856 3 17.8284 3 18.4142 3.58579C19 4.17157 19 5.11438 19 7V17C19 18.8856 19 19.8284 18.4142 20.4142C17.8284 21 16.8856 21 15 21H9C7.11438 21 6.17157 21 5.58579 20.4142C5 19.8284 5 18.8856 5 17V7C5 5.11438 5 4.17157 5.58579 3.58579C6.17157 3 7.11438 3 9 3Z",
      ...stroke,
      key: "0",
    },
  ],
  ["circle", { cx: "12", cy: "8", r: "2.25", ...stroke, key: "1" }],
  [
    "rect",
    {
      x: "8.5",
      y: "12.5",
      width: "7",
      height: "3",
      rx: "1",
      ...stroke,
      key: "2",
    },
  ],
  ["path", { d: "M11 14H13", ...stroke, key: "3" }],
  [
    "path",
    {
      d: "M10.75 18.5C10.75 17.8096 11.3096 17.25 12 17.25C12.6904 17.25 13.25 17.8096 13.25 18.5",
      ...stroke,
      key: "4",
    },
  ],
  ["path", { d: "M2 9.5H5M19 9.5H22", ...stroke, key: "5" }],
] as unknown as IconSvgElement;

/** Satellite tracking: backpack transmitter with solar panel, harness loops and antenna. */
export const SatelliteTagIcon = [
  [
    "rect",
    {
      x: "6",
      y: "11",
      width: "12",
      height: "8",
      rx: "2.5",
      ...stroke,
      key: "0",
    },
  ],
  [
    "rect",
    {
      x: "8.75",
      y: "13.25",
      width: "6.5",
      height: "3.5",
      rx: "0.75",
      ...stroke,
      key: "1",
    },
  ],
  ["path", { d: "M10.92 13.25V16.75M13.08 13.25V16.75", ...stroke, key: "2" }],
  [
    "path",
    {
      d: "M6 15H3M18 15H21",
      ...stroke,
      key: "3",
    },
  ],
  ["path", { d: "M15.5 11V6.75", ...stroke, key: "4" }],
  [
    "path",
    {
      d: "M13.5 4.75C14.6 3.85 16.4 3.85 17.5 4.75M11.75 2.9C13.85 1.2 17.15 1.2 19.25 2.9",
      ...stroke,
      key: "5",
    },
  ],
] as unknown as IconSvgElement;
