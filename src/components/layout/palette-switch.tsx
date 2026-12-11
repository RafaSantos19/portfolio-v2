"use client";

import { useSyncExternalStore } from "react";
import { getDefaultPalette, getPalette, isPalette, setAppearance, subscribeAppearance } from "@/lib/appearance";

export function PaletteSwitch({ label, options }: {
  label: string;
  options: Record<"classic" | "editorial" | "unix", string>;
}) {
  const palette = useSyncExternalStore(subscribeAppearance, getPalette, getDefaultPalette);
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{label}</span>
      <select className="min-h-11 cursor-pointer appearance-none rounded-full border border-transparent bg-surface py-2 ps-2 pe-6 font-mono text-sm text-muted-foreground transition-colors hover:border-border" value={palette} onChange={(event) => {
        if (isPalette(event.target.value)) setAppearance("palette", event.target.value);
      }}>
        {Object.entries(options).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
      <span className="pointer-events-none absolute right-2 text-muted-foreground" aria-hidden="true">⌄</span>
    </label>
  );
}
