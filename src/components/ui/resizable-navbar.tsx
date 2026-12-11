"use client";

import { motion, MotionConfig } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const compactAfter = 100;
const wideWidthRem = 71;
const compactWidthRem = 54;
const previewMotion = process.env.NODE_ENV !== "production";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function isPastThreshold() {
  return window.scrollY > compactAfter;
}

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ResizableNavbar({ children, className }: { children: ReactNode; className?: string }) {
  const compact = useSyncExternalStore(subscribeToScroll, isPastThreshold, () => false);
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, prefersReducedMotion, () => false);
  const headerRef = useRef<HTMLElement>(null);
  const [targetWidth, setTargetWidth] = useState<number>();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    function measure() {
      if (!header) return;
      const style = getComputedStyle(header);
      const available = header.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const mobile = window.innerWidth <= 960;
      const menuOpen = header.querySelector('[aria-controls="mobile-navigation"]')?.getAttribute("aria-expanded") === "true";

      // Animate the rendered width. Changing only max-width has no visible effect
      // while the available space is smaller than that limit.
      const width = mobile
        ? compact && window.innerWidth > 400 && !menuOpen ? available * 0.9 : available
        : Math.min(available, (compact ? compactWidthRem : wideWidthRem) * rem);
      setTargetWidth(width);
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(header);
    const toggle = header.querySelector('[aria-controls="mobile-navigation"]');
    const menuObserver = new MutationObserver(measure);
    if (toggle) menuObserver.observe(toggle, { attributes: true, attributeFilter: ["aria-expanded"] });
    window.addEventListener("resize", measure);
    measure();

    return () => {
      resizeObserver.disconnect();
      menuObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [compact]);

  return (
    <header ref={headerRef} data-preview-motion={previewMotion ? "true" : undefined} className={cn("site-header__header", compact && "site-header__compact", className)}>
      <MotionConfig reducedMotion={previewMotion ? "never" : "user"}>
        <motion.div
          className="site-header__inner"
          initial={false}
          animate={targetWidth === undefined ? undefined : { width: targetWidth }}
          transition={reducedMotion && !previewMotion ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 30, mass: 1.2 }}
        >
          {children}
        </motion.div>
      </MotionConfig>
    </header>
  );
}
