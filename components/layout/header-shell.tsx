"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Fixed site header that sits transparent over the page's hero photo and turns
 * solid white once the visitor scrolls. Children style themselves with the
 * `group-data-[solid=true]/header:` and `group-data-[solid=false]/header:` variants.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-solid={solid}
      className="group/header fixed inset-x-0 top-0 z-40 w-full"
    >
      {children}
    </header>
  );
}
