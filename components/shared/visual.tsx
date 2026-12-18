import Image from "next/image";
import type { CSSProperties } from "react";
import { Leaf01Icon } from "@hugeicons/core-free-icons";

import { Icon, type IconSvgElement } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

/** NEST's own field photos live in /public/photos; anything else is stock. */
export function isOwnPhoto(src?: string): src is string {
  return !!src && src.startsWith("/photos/");
}

const tones = {
  brand: "bg-linear-to-br from-moss-600 via-moss-800 to-midnight text-white",
  light: "bg-linear-to-br from-moss-100 via-moss-50 to-ivory text-moss-700",
  dark: "bg-linear-to-br from-midnight via-midnight-900 to-moss-800 text-white/40",
} as const;

/* Soft light from the top-left plus a faint dot grid, for texture */
const glow = {
  brand:
    "bg-[radial-gradient(circle_at_18%_12%,rgb(255_255_255/0.18),transparent_50%),radial-gradient(circle_at_88%_95%,rgb(199_109_75/0.45),transparent_55%)]",
  light:
    "bg-[radial-gradient(circle_at_20%_15%,rgb(255_255_255/0.9),transparent_55%),radial-gradient(circle_at_85%_90%,rgb(199_109_75/0.12),transparent_50%)]",
  dark: "bg-[radial-gradient(circle_at_20%_15%,rgb(255_255_255/0.08),transparent_55%),radial-gradient(circle_at_85%_90%,rgb(199_109_75/0.25),transparent_50%)]",
} as const;

/**
 * Fills its (relative, sized) parent with an image. Stock photography is
 * temporarily replaced by an icon panel until NEST supplies its own photos;
 * only files in /public/photos are shown as photos.
 */
export function Visual({
  src,
  alt,
  icon = Leaf01Icon,
  tone = "brand",
  sizes = "100vw",
  preload,
  style,
  className,
}: {
  src?: string;
  alt: string;
  icon?: IconSvgElement;
  tone?: keyof typeof tones;
  sizes?: string;
  preload?: boolean;
  style?: CSSProperties;
  className?: string;
}) {
  if (isOwnPhoto(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes={sizes}
        style={style}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 flex items-center justify-center overflow-hidden",
        tones[tone],
      )}
    >
      <div className={cn("absolute inset-0", glow[tone])} />
      {/* Contour lines, like a topographic map of the field site */}
      <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_85%_105%,transparent_0,transparent_26px,currentColor_27px,transparent_28px)] opacity-[0.07]" />
      <div className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[18px_18px] opacity-[0.06]" />
      {/* Large faint icon in the corner plus a centred one, for a little depth */}
      <Icon
        icon={icon}
        strokeWidth={1}
        className="absolute -right-[8%] -bottom-[12%] size-[60%] max-h-[120%] opacity-15"
      />
      {/* Centred icon sits in a frosted disc */}
      <span className="relative flex aspect-square h-[46%] max-h-44 min-h-20 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur-sm shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_20px_40px_-20px_rgb(0_0_0/0.5)]">
        <Icon
          icon={icon}
          strokeWidth={1.25}
          className="size-[52%] opacity-95"
        />
      </span>
    </div>
  );
}
