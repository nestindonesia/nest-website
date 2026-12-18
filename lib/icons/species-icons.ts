import type { IconSvgElement } from "@hugeicons/react";

import { HornbillIcon, StorkIcon } from "@/lib/icons/bird-icons";

/*
 * One icon per focus species, in the Hugeicons stroke style (24×24 grid,
 * 1.5 stroke, round caps). Each one picks out the trait people use to tell
 * the species apart: bill shape, crest, casque, train or face.
 */

const stroke = {
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

type El = [string, Record<string, string>];
const icon = (...els: El[]) =>
  els.map(([tag, attrs], i) => [
    tag,
    { ...attrs, ...stroke, key: String(i) },
  ]) as unknown as IconSvgElement;
const path = (d: string): El => ["path", { d }];
const circle = (cx: number, cy: number, r: number): El => [
  "circle",
  { cx: String(cx), cy: String(cy), r: String(r) },
];

/** Nordmann's Greenshank: slim long-legged wader with a slightly upturned bill. */
export const GreenshankIcon = icon(
  path(
    "M3.5 11.5C5 9.3 8 8.8 10.8 9.5C12 9.8 12.6 10.7 12.2 11.6C11.6 13 9.5 13.5 7.4 13.3C5.6 13.1 4.3 12.5 3.5 11.5Z",
  ),
  circle(13.6, 8.3, 1.2),
  path("M14.8 8.2C16.8 8 18.8 7.4 20.8 6.4"),
  path("M7.2 13.3L6.5 21M9.2 13.4L10 21"),
  path("M5.3 21H7.6M9 21H11.2"),
);

/** Far Eastern Curlew: wader with a very long down-curved bill. */
export const CurlewIcon = icon(
  path(
    "M3.5 13.5C5 11 8.5 10.4 11.5 11.2C12.8 11.5 13.5 12.5 13.1 13.5C12.5 15 10.3 15.6 8 15.4C6 15.2 4.5 14.6 3.5 13.5Z",
  ),
  circle(14.4, 10, 1.3),
  path("M15.7 10.3C18.5 10.7 20.5 12.6 21.5 15.6"),
  path("M8 15.5L7.5 20.5M10 15.4L10.5 20.5"),
  path("M6.3 20.5H8.5M9.5 20.5H11.7"),
);

/** Mentok rimba (white-winged duck): duck on the water with a flat bill. */
export const DuckIcon = icon(
  path(
    "M3.5 12.5C5 12.5 6.5 13 8 13.5H15.5C15.5 16.5 13 18.5 9.5 18.5C6 18.5 3.5 16 3.5 12.5Z",
  ),
  path("M15.3 9C15 10.5 15.5 12 15.5 13.5"),
  circle(17, 7.5, 2),
  path("M18.8 7.2H21.2C21.6 7.2 21.8 7.6 21.6 8C21.3 8.6 20.4 8.8 19 8.7"),
  path("M7 15.5H12"),
  path(
    "M3 21.5C4.5 20.7 6 20.7 7.5 21.5C9 22.3 10.5 22.3 12 21.5C13.5 20.7 15 20.7 16.5 21.5",
  ),
);

/** Elang jawa (Javan hawk-eagle): hooked bill and a long crest. */
export const EagleIcon = icon(
  path("M6 21V14C6 10 8.5 7.5 12 7.5C14.5 7.5 16.3 8.7 17.2 10.5"),
  path(
    "M17.2 10.5C18.6 10.5 19.6 11.5 19.6 13C19.6 14 19 14.8 18.2 15.2C18.4 14.5 18.2 13.8 17.5 13.5",
  ),
  path("M17.5 13.5C16 14 14.8 14.5 14 15.5C13 16.8 12.5 18.8 12.5 21"),
  circle(13.8, 10.8, 0.8),
  path("M9 8.3L5.5 4.5M10.8 7.7L9 3"),
);

/** Merak hijau (green peafowl): crest of plumes and a long eyed train. */
export const PeafowlIcon = icon(
  circle(16.5, 5.5, 1.2),
  path("M16 4.2L15.3 2.5M16.6 4.1L16.8 2.3M17.3 4.4L18.4 2.8"),
  path("M17.7 5.6L19.2 6"),
  path("M15.9 6.6C15.5 8.5 15.8 10 15 11.5C14.4 13.3 12.8 14.5 11 14.5"),
  path("M17.1 6.6C17.1 9 17.4 11 16.9 13C16.3 15.3 14 16.5 11.5 16.5"),
  path("M11 14.5C8 14.5 5 16 2.5 19.5C6 19 9 18.2 11.5 16.5"),
  circle(6.8, 17.2, 0.6),
  path("M13.5 16.3L13 21M15.2 15.8L15.7 21"),
);

/** Lutung jawa (Javan langur): crested monkey on a branch with a long tail. */
export const LangurIcon = icon(
  circle(14, 5.5, 2.3),
  path("M13 3.4L14 1.8L15 3.4"),
  path("M12.5 7.8C10 8.7 9 11.2 9 13.8C9 16.5 10.5 18.5 13 18.5H16.5"),
  path("M14.8 8C15.2 10.2 15.8 12.2 17.5 13.2"),
  path("M16.5 18.5C17.5 17.5 17.2 15.8 16 15"),
  path("M3 18.5H21"),
  path("M9.6 17.2C7.6 18.5 6.8 20.3 6.8 22.5"),
);

/** Kukang jawa (Javan slow loris): round face, big ringed eyes, pale stripe. */
export const SlowLorisIcon = icon(
  circle(12, 12.5, 8),
  circle(9, 11.5, 2.2),
  circle(15, 11.5, 2.2),
  circle(9, 11.5, 0.5),
  circle(15, 11.5, 0.5),
  path("M12 4.5V9.5"),
  path("M11.2 15.3C11.6 15.9 12.4 15.9 12.8 15.3"),
  path("M5.6 8C4.4 7 4.6 5.2 6.2 4.9M18.4 8C19.6 7 19.4 5.2 17.8 4.9"),
);

/** Berang-berang cakar kecil (Asian small-clawed otter): long low body on four short legs, small round head and whiskers. */
export const OtterIcon = icon(
  path(
    "M7.5 10.5H15C17 10.5 18 11.8 18 13.2C18 14.6 17 15.8 15 15.8H7.5C6 15.8 5 14.6 5 13.2C5 11.8 6 10.5 7.5 10.5Z",
  ),
  circle(19.3, 9.6, 2.1),
  path("M18 7.9C17.8 7.3 18.2 6.8 18.8 6.9"),
  circle(19.9, 9.2, 0.35),
  path("M21 10.6L22.7 10.9M20.8 11.3L22.3 12"),
  path("M5.2 12.4C3.8 12.7 2.6 13.8 2 15.6"),
  path("M7.5 15.8V18.5M10 15.8V18.5M13.5 15.8V18.5M16 15.8V18.5"),
);

/** Focus species → icon. Species not listed fall back to the sub-program icon. */
export const speciesIcons: Record<string, IconSvgElement> = {
  "Nordmann’s Greenshank": GreenshankIcon,
  "Far Eastern Curlew": CurlewIcon,
  "Bangau bluwok": StorkIcon,
  "Mentok rimba": DuckIcon,
  "Elang jawa": EagleIcon,
  "Julang emas": HornbillIcon,
  "Merak hijau": PeafowlIcon,
  "Lutung jawa": LangurIcon,
  "Kukang jawa": SlowLorisIcon,
  "Berang-berang cakar kecil (Asian small-clawed otter)": OtterIcon,
};
