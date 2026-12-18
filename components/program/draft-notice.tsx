import type { ReactNode } from "react";

/** Placeholder note for content the NEST team has yet to supply. */
export function DraftNotice({
  category,
  children,
}: {
  category?: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-moss/40 bg-moss-50 p-6 text-sm leading-relaxed text-moss-700">
      {children ?? (
        <>
          Rincian sub-program, spesies fokus, dan lokasi untuk kategori{" "}
          {category} sedang disiapkan oleh tim NEST.
        </>
      )}
    </div>
  );
}
