"use client";

import { useState } from "react";
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

/** Copies text to the clipboard and briefly confirms it. */
export function CopyButton({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // The Clipboard API is unavailable on plain-http origins (e.g. opening
      // the dev server from a phone) or when blocked; fall back to execCommand.
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand("copy");
      area.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition",
        className,
      )}
    >
      <Icon icon={copied ? Tick02Icon : Copy01Icon} className="size-4" />
      {copied ? "Tersalin" : "Salin format"}
    </button>
  );
}
