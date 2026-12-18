import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import { cn } from "@/lib/utils";

export type { IconSvgElement };

/** Hugeicons icon that inherits the current text colour. */
export function Icon({
  icon,
  className,
  strokeWidth = 1.75,
}: {
  icon: IconSvgElement;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <HugeiconsIcon
      icon={icon}
      strokeWidth={strokeWidth}
      color="currentColor"
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
    />
  );
}

const badgeTones = {
  terracotta: "bg-terracotta text-white",
  "terracotta-soft": "bg-terracotta-50 text-terracotta-600",
  moss: "bg-moss text-white",
  "moss-soft": "bg-moss-50 text-moss-700",
  glass: "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur",
} as const;

/** Icon inside a round badge, used on cards and lists. */
export function IconBadge({
  icon,
  tone = "terracotta-soft",
  size = "md",
  className,
}: {
  icon: IconSvgElement;
  tone?: keyof typeof badgeTones;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "size-9 [&_svg]:size-4",
    md: "size-12 [&_svg]:size-6",
    lg: "size-14 [&_svg]:size-7",
  };
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        badgeTones[tone],
        sizes[size],
        className,
      )}
    >
      <Icon icon={icon} />
    </span>
  );
}
