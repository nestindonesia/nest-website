import type { IconSvgElement } from "@hugeicons/react";

import { programs } from "@/lib/content";

export type Program = (typeof programs.items)[number];

export type Subprogram = {
  slug: string;
  name: string;
  description: string;
  species: readonly string[];
  example?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  /** Overrides the category icon for this sub-program. */
  icon?: IconSvgElement;
};

export const subprogramIcon = (program: Program, sub: Subprogram) =>
  sub.icon ?? program.icon;

export function getSubprograms(program: Program): Subprogram[] {
  return "subprograms" in program ? (program.subprograms as Subprogram[]) : [];
}

export function getProgram(slug: string) {
  return programs.items.find((p) => p.slug === slug);
}

export function getSubprogram(categorySlug: string, subSlug: string) {
  const program = getProgram(categorySlug);
  if (!program) return undefined;
  const subprogram = getSubprograms(program).find((s) => s.slug === subSlug);
  return subprogram ? { program, subprogram } : undefined;
}

export const programHref = (program: Program) => `/program/${program.slug}`;
export const subprogramHref = (program: Program, sub: Subprogram) =>
  `/program/${program.slug}/${sub.slug}`;
