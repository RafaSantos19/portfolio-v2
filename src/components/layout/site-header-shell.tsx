"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import styles from "./site-header.module.css";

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

  return <header className={`${styles.header} ${compact ? styles.compact : ""}`}>
    <div className={styles.inner}>{children}</div>
  </header>;
}
