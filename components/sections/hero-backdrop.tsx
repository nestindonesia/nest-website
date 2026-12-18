"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { hero } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Hero photos: the first shows on load, the second fades in as the visitor
 * scrolls down through the hero. The photos stay put (the hero clips them)
 * while the headline scrolls over them. On large screens the photos sit on the right
 * and blend into the dark background so the headline never covers the animal.
 */
export function HeroBackdrop() {
  const nextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = nextRef.current;
    const section = layer?.closest("section");
    if (!layer || !section) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // Fully switched once the visitor has scrolled ~25% of the hero.
      const progress = Math.min(
        Math.max(window.scrollY / (section.offsetHeight * 0.25), 0),
        1,
      );
      layer.style.opacity = String(progress);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-20 bg-midnight-900">
      {hero.images.map((photo, i) => (
        <div
          key={photo.src}
          ref={i === 1 ? nextRef : undefined}
          style={i === 1 ? { opacity: 0 } : undefined}
          className="absolute inset-y-0 right-0 w-full lg:w-[62%]"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload={i === 0}
            sizes="(min-width: 1024px) 62vw, 100vw"
            className={cn("object-cover", photo.position)}
          />
          {/* Blend the photo's left edge into the dark background on large screens */}
          <div className="absolute inset-y-0 left-0 hidden w-2/5 bg-linear-to-r from-midnight-900 to-transparent lg:block" />
        </div>
      ))}
    </div>
  );
}
