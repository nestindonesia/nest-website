import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Official NEST Indonesia logo files live in /public/brand.
 * "light" reuses the midnight artwork turned white, for dark backgrounds.
 */
type LogoColor = "terracotta" | "midnight" | "moss" | "light";

const wordmarkSrc: Record<LogoColor, string> = {
  terracotta: "/brand/nest-logo-terracotta.webp",
  midnight: "/brand/nest-logo-midnight.webp",
  moss: "/brand/nest-logo-moss.webp",
  light: "/brand/nest-logo-midnight.webp",
};

const markSrc: Record<LogoColor, string> = {
  terracotta: "/brand/nest-mark-terracotta.webp",
  midnight: "/brand/nest-mark-midnight.webp",
  moss: "/brand/nest-mark-moss.webp",
  light: "/brand/nest-mark-midnight.webp",
};

type LogoProps = {
  className?: string;
  color?: LogoColor;
  /** Preload when the logo is above the fold (header). */
  preload?: boolean;
  /** Inside the site header: white while the header is transparent over a photo. */
  adaptive?: boolean;
};

/** Full "NEST / INDONESIA" wordmark, linking back to the top of the page. */
export function Logo({
  className,
  color = "terracotta",
  preload,
  adaptive,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="NEST Indonesia — beranda"
      className="inline-flex shrink-0"
    >
      <Image
        src={wordmarkSrc[color]}
        alt="NEST Indonesia"
        width={2000}
        height={779}
        preload={preload}
        className={cn(
          "h-10 w-auto",
          color === "light" && "brightness-0 invert",
          adaptive && "group-data-[solid=false]/header:hidden",
          className,
        )}
      />
      {adaptive && (
        <Image
          src={wordmarkSrc.light}
          alt=""
          aria-hidden
          width={2000}
          height={779}
          className={cn(
            "hidden h-10 w-auto brightness-0 invert group-data-[solid=false]/header:block",
            className,
          )}
        />
      )}
    </Link>
  );
}

/** The "N" mark with the heron silhouette. Decorative by default. */
export function LogoMark({
  className,
  color = "terracotta",
  alt = "",
}: {
  className?: string;
  color?: LogoColor;
  alt?: string;
}) {
  return (
    <Image
      src={markSrc[color]}
      alt={alt}
      width={2000}
      height={1810}
      className={cn(
        "h-10 w-auto shrink-0 self-start",
        color === "light" && "brightness-0 invert",
        className,
      )}
    />
  );
}
