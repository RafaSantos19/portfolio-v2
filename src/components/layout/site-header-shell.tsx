"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const compactAfter = 100;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function isPastThreshold() {
  return window.scrollY > compactAfter;
}

export function SiteHeaderShell({ children }: { children: ReactNode }) {
  const compact = useSyncExternalStore(subscribeToScroll, isPastThreshold, () => false);

  return <header className={`site-header__header ${compact ? "site-header__compact" : ""}`}>
    <div className="site-header__inner">{children}</div>
  </header>;
}
