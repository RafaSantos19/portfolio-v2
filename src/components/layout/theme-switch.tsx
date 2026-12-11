"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { ThemeTogglerButton, ThemeTogglerButtonIcon } from "@/components/animate-ui/buttons/theme-toggler";
import { getDefaultTheme, getTheme, setAppearance, subscribeAppearance } from "@/lib/appearance";
import { cn } from "@/lib/utils";

export function ThemeSwitch({ label, darkLabel, lightLabel, compact = false }: { label: string; darkLabel: string; lightLabel: string; compact?: boolean }) {
  const theme = useSyncExternalStore(subscribeAppearance, getTheme, getDefaultTheme);
  return (
    <ThemeTogglerButton
      theme={theme}
      resolvedTheme={theme}
      setTheme={(next) => { if (next !== "system") setAppearance("theme", next); }}
      modes={["light", "dark"]}
      variant={null}
      size={null}
      className={cn("min-h-11 min-w-11 rounded-full border border-transparent bg-transparent px-2 font-mono text-sm text-muted-foreground hover:border-primary hover:bg-accent hover:text-foreground", compact && "w-11")}
      type="button"
      aria-label={label} aria-pressed={theme === "light"}>
      <ThemeTogglerButtonIcon light={<Sun size={18} />} dark={<Moon size={18} />} />
      <span className={compact ? "hidden" : "hidden dark:inline"}>{darkLabel}</span><span className={compact ? "hidden" : "inline dark:hidden"}>{lightLabel}</span>
    </ThemeTogglerButton>
  );
}
