"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./home-sections.module.css";

const motionQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function resetPosition(element: HTMLDivElement) {
  for (const name of ["--portrait-x", "--portrait-y", "--frame-x", "--frame-y", "--badge-x", "--badge-y"]) {
    element.style.setProperty(name, "0px");
  }
}

export function PortraitMotion({ children, caption }: { children: ReactNode; caption: string }) {
  const bounds = useRef<DOMRect | null>(null);
  const enabled = useRef(false);

  function enter(event: PointerEvent<HTMLDivElement>) {
    enabled.current = event.pointerType === "mouse" && window.matchMedia(motionQuery).matches;
    bounds.current = enabled.current ? event.currentTarget.getBoundingClientRect() : null;
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!enabled.current || !bounds.current) return;

    const element = event.currentTarget;
    const rect = bounds.current;
    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));

    element.style.setProperty("--portrait-x", `${(x * 8).toFixed(2)}px`);
    element.style.setProperty("--portrait-y", `${(y * 8).toFixed(2)}px`);
    element.style.setProperty("--frame-x", `${(-x * 12).toFixed(2)}px`);
    element.style.setProperty("--frame-y", `${(-y * 12).toFixed(2)}px`);
    element.style.setProperty("--badge-x", `${(x * 6).toFixed(2)}px`);
    element.style.setProperty("--badge-y", `${(y * 6).toFixed(2)}px`);
  }

  function leave(event: PointerEvent<HTMLDivElement>) {
    enabled.current = false;
    bounds.current = null;
    resetPosition(event.currentTarget);
  }

  return (
    <div className={styles.portrait} onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave}>
      {children}
      <p className={styles.caption}>{caption}</p>
    </div>
  );
}
