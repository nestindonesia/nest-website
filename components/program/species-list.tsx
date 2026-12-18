import type { IconSvgElement } from "@hugeicons/react";

import { IconBadge } from "@/components/shared/icon";
import { speciesIcons } from "@/lib/icons/species-icons";

export function SpeciesList({
  species,
  icon,
}: {
  species: readonly string[];
  icon: IconSvgElement;
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {species.map((name) => (
        <li
          key={name}
          className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm"
        >
          <IconBadge icon={speciesIcons[name] ?? icon} tone="moss-soft" />
          <span className="font-bold text-midnight">{name}</span>
        </li>
      ))}
    </ul>
  );
}
