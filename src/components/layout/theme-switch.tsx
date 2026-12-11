"use client";

import { useSyncExternalStore } from "react";
import { getDefaultTheme, getTheme, setAppearance, subscribeAppearance } from "@/lib/appearance";
import { Button } from "@/components/ui/button";

export function ThemeSwitch({ label, darkLabel, lightLabel, compact = false }: { label: string; darkLabel: string; lightLabel: string; compact?: boolean }) {
  const theme = useSyncExternalStore(subscribeAppearance, getTheme, getDefaultTheme);
  return (
    <Button variant="ghost" className="min-h-11 min-w-11 rounded-full border border-transparent bg-transparent px-2 font-mono text-sm text-muted-foreground hover:border-primary hover:bg-accent hover:text-foreground" type="button" onClick={() => setAppearance("theme", theme === "dark" ? "light" : "dark")}
      aria-label={label} aria-pressed={theme === "light"}>
      <span aria-hidden="true">◐</span>
      <span className={compact ? "hidden" : "hidden dark:inline"}>{darkLabel}</span><span className={compact ? "hidden" : "inline dark:hidden"}>{lightLabel}</span>
    </Button>
  );
}
